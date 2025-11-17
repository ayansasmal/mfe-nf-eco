# Micro-Frontend Architecture Implementation Guide

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Project Structure](#project-structure)
3. [Core Implementation](#core-implementation)
4. [MFE Development](#mfe-development)
5. [CI/CD with Bamboo](#cicd-with-bamboo)
6. [Testing & QA](#testing--qa)
7. [Developer Tools](#developer-tools)
8. [Migration Strategy](#migration-strategy)

## Architecture Overview

### System Components

```mermaid
graph TB
    A[Shell Application<br/>Angular + Module Federation] --> B[Manifest Service<br/>Node.js]
    B --> C[S3/CDN<br/>MFE Storage]
    B --> D[DynamoDB<br/>Build Registry]
    B --> E[Redis<br/>Cache Layer]

    F[Bamboo CI/CD] --> C
    F --> B

    G[Bitbucket<br/>Source Control] --> F

    H[Developer Portal] --> B
    I[QA Dashboard] --> B

    J[MFE 1: Task Management<br/>Angular] --> C
    K[MFE 2: Workflows<br/>Angular] --> C
    L[MFE 3: Analytics<br/>React/Angular] --> C
```

### Environment Strategy

- **Branches as Environments**: develop, staging, prod
- **Feature Branch Deployments**: Isolated deployments for testing
- **Override Mechanism**: URL parameters for testing specific MFE versions

## Project Structure

```bash
# Repository Structure
mfe-platform/
├── packages/
│   ├── shell/                    # Host application
│   ├── manifest-service/          # MFE registry service
│   ├── shared-ui/                # Angular design system
│   ├── mfe-sdk/                  # Shared utilities
│   └── dev-tools/                # CLI and testing tools
├── mfes/
│   ├── task-management/          # MFE 1
│   ├── workflow-builder/         # MFE 2
│   └── analytics-dashboard/      # MFE 3
├── infrastructure/
│   ├── terraform/                # AWS infrastructure
│   └── bamboo-specs/             # CI/CD configuration
└── scripts/                       # Build and deployment scripts
```

## Core Implementation

### 1. Shell Application Setup

```typescript
// shell/src/app/core/mfe-loader.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';

interface MFEConfig {
  name: string;
  remoteEntry: string;
  exposedModule: string;
  routePath: string;
  displayName: string;
  team: string;
}

@Injectable({ providedIn: 'root' })
export class MFELoaderService {
  private manifestUrl = this.getManifestUrl();
  private loadedMFEs = new Map<string, any>();

  constructor(private router: Router, private http: HttpClient) {}

  async initializeMFEs(): Promise<void> {
    try {
      // Load manifest with overrides
      const manifest = await this.loadManifest();

      // Register each MFE
      for (const mfe of manifest.mfes) {
        await this.registerMFE(mfe);
      }

      // Setup error boundaries
      this.setupErrorHandling();
    } catch (error) {
      console.error('Failed to initialize MFEs:', error);
      this.loadFallbackConfiguration();
    }
  }

  private async loadManifest(): Promise<any> {
    // Check for URL overrides first
    const urlOverride = this.parseUrlOverrides();
    if (urlOverride) {
      return this.mergeManifests(await this.fetchBaseManifest(), urlOverride);
    }

    // Check localStorage for dev overrides
    const localOverride = this.getLocalStorageOverrides();
    if (localOverride) {
      return this.mergeManifests(await this.fetchBaseManifest(), localOverride);
    }

    // Return base manifest for current branch
    return this.fetchBaseManifest();
  }

  private async fetchBaseManifest(): Promise<any> {
    const branch = this.getCurrentBranch(); // develop, staging, or prod
    const response = await this.http
      .get(`${this.manifestUrl}/api/manifest/${branch}`)
      .toPromise();
    return response;
  }

  private parseUrlOverrides(): any | null {
    const params = new URLSearchParams(window.location.search);
    const override = params.get('override') || params.get('manifest');

    if (override) {
      try {
        return JSON.parse(atob(override));
      } catch (e) {
        console.error('Invalid override parameter:', e);
      }
    }

    return null;
  }

  private async registerMFE(config: MFEConfig): Promise<void> {
    const routes = [...this.router.config];

    routes.push({
      path: config.routePath,
      loadChildren: () =>
        loadRemoteModule({
          type: 'module',
          remoteEntry: config.remoteEntry,
          exposedModule: config.exposedModule,
        }).then(m => m[config.exposedModule.split('/').pop()]),
    });

    this.router.resetConfig(routes);
    this.loadedMFEs.set(config.name, config);
  }

  private setupErrorHandling(): void {
    window.addEventListener('unhandledrejection', event => {
      if (event.reason?.message?.includes('Loading module')) {
        console.error('MFE loading error:', event.reason);
        this.handleMFELoadError(event.reason);
      }
    });
  }

  private handleMFELoadError(error: any): void {
    // Implement fallback logic
    const mfeName = this.extractMFENameFromError(error);
    console.error(`Failed to load MFE: ${mfeName}`);

    // Navigate to error page or load fallback
    this.router.navigate(['/mfe-error'], {
      queryParams: { mfe: mfeName, error: error.message },
    });
  }
}
```

```typescript
// shell/src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { MFELoaderService } from './core/mfe-loader.service';

@Component({
  selector: 'app-root',
  template: `
    <app-header></app-header>
    <nav class="mfe-navigation">
      <a
        *ngFor="let mfe of loadedMFEs"
        [routerLink]="mfe.routePath"
        [routerLinkActive]="'active'"
      >
        {{ mfe.displayName }}
      </a>
    </nav>
    <main class="mfe-container">
      <router-outlet></router-outlet>
    </main>
    <app-dev-toolbar *ngIf="isDevelopment"></app-dev-toolbar>
  `,
})
export class AppComponent implements OnInit {
  loadedMFEs: any[] = [];
  isDevelopment = !environment.production;

  constructor(private mfeLoader: MFELoaderService) {}

  async ngOnInit() {
    await this.mfeLoader.initializeMFEs();
    this.loadedMFEs = this.mfeLoader.getLoadedMFEs();
  }
}
```

```typescript
// shell/webpack.config.js
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const mf = require('@angular-architects/module-federation/webpack');
const path = require('path');

const sharedMappings = new mf.SharedMappings();
sharedMappings.register(path.join(__dirname, 'tsconfig.json'), [
  '@shared/ui',
  '@shared/services',
]);

module.exports = {
  output: {
    uniqueName: 'shell',
    publicPath: 'auto',
  },
  optimization: {
    runtimeChunk: false,
  },
  resolve: {
    alias: {
      ...sharedMappings.getAliases(),
    },
  },
  experiments: {
    outputModule: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      filename: 'remoteEntry.js',
      remotes: {
        // Remotes are loaded dynamically, not hardcoded here
      },
      shared: {
        '@angular/core': { singleton: true, strictVersion: true },
        '@angular/common': { singleton: true, strictVersion: true },
        '@angular/router': { singleton: true, strictVersion: true },
        ...sharedMappings.getDescriptors(),
      },
    }),
    sharedMappings.getPlugin(),
  ],
};
```

### 2. Manifest Service Implementation

```typescript
// manifest-service/src/app.ts
import express from 'express';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import Redis from 'ioredis';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3';

const app = express();
const dynamodb = new DynamoDBClient({ region: 'us-east-1' });
const redis = new Redis(process.env.REDIS_URL);
const s3 = new S3Client({ region: 'us-east-1' });

// Manifest endpoint for each environment
app.get('/api/manifest/:branch', async (req, res) => {
  const { branch } = req.params;
  const { override } = req.query;

  try {
    // Get base manifest for branch
    let manifest = await getBaseManifest(branch);

    // Apply any overrides
    if (override) {
      manifest = applyOverrides(manifest, JSON.parse(atob(override)));
    }

    res.json(manifest);
  } catch (error) {
    console.error('Error fetching manifest:', error);
    res.status(500).json({ error: 'Failed to fetch manifest' });
  }
});

// Register new MFE build
app.post('/api/register', async (req, res) => {
  const { mfe, branch, url, buildNumber, commit } = req.body;

  try {
    // Store in DynamoDB
    await storeBuildInfo({
      pk: `MFE#${mfe}`,
      sk: `BUILD#${branch}#${buildNumber}`,
      url,
      commit,
      timestamp: Date.now(),
      status: 'available',
      expiresAt: calculateExpiry(branch),
    });

    // Update Redis cache for latest
    await redis.hset(
      `mfe:latest:${branch}`,
      mfe,
      JSON.stringify({ url, buildNumber, commit })
    );

    // Update S3 manifest if this is a main branch
    if (['develop', 'staging', 'prod'].includes(branch)) {
      await updateBranchManifest(branch, mfe, url);
    }

    res.json({ success: true, message: 'MFE registered successfully' });
  } catch (error) {
    console.error('Error registering MFE:', error);
    res.status(500).json({ error: 'Failed to register MFE' });
  }
});

// Generate test environment URL
app.post('/api/test-environment', async (req, res) => {
  const { baseBranch, overrides, expiresIn = 86400 } = req.body;

  try {
    const testEnvId = generateTestEnvId();

    // Resolve MFE URLs for overrides
    const resolvedOverrides = await Promise.all(
      overrides.map(async ({ mfe, branch, pr, customUrl }) => {
        let url;

        if (branch) {
          url = await getMFEUrlForBranch(mfe, branch);
        } else if (pr) {
          url = await getMFEUrlFromPR(mfe, pr);
        } else {
          url = customUrl;
        }

        return { mfe, url };
      })
    );

    // Store test environment configuration
    await storeTestEnvironment({
      id: testEnvId,
      baseBranch,
      overrides: resolvedOverrides,
      createdAt: Date.now(),
      expiresAt: Date.now() + expiresIn * 1000,
    });

    // Generate shareable URL
    const manifest = Buffer.from(
      JSON.stringify({
        base: baseBranch,
        overrides: resolvedOverrides,
      })
    ).toString('base64');

    const testUrl = `https://app.internal.com/${baseBranch}/?test=${manifest}`;

    res.json({
      id: testEnvId,
      url: testUrl,
      expiresAt: new Date(Date.now() + expiresIn * 1000),
    });
  } catch (error) {
    console.error('Error creating test environment:', error);
    res.status(500).json({ error: 'Failed to create test environment' });
  }
});

async function getBaseManifest(branch: string) {
  // Try Redis cache first
  const cached = await redis.get(`manifest:${branch}`);
  if (cached) {
    return JSON.parse(cached);
  }

  // Fetch from S3
  const command = new GetObjectCommand({
    Bucket: 'mfe-manifests',
    Key: `${branch}/manifest.json`,
  });

  const response = await s3.send(command);
  const manifest = JSON.parse(await response.Body.transformToString());

  // Cache for 5 minutes
  await redis.setex(`manifest:${branch}`, 300, JSON.stringify(manifest));

  return manifest;
}

async function updateBranchManifest(branch: string, mfe: string, url: string) {
  const manifest = await getBaseManifest(branch);

  // Update or add MFE entry
  const mfeIndex = manifest.mfes.findIndex(m => m.name === mfe);
  const mfeConfig = {
    name: mfe,
    remoteEntry: `${url}/remoteEntry.js`,
    exposedModule: `./${mfe}Module`,
    routePath: mfe.toLowerCase().replace(/-/g, '/'),
    displayName: mfe
      .split('-')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    team: getMFETeam(mfe),
    lastUpdated: new Date().toISOString(),
  };

  if (mfeIndex >= 0) {
    manifest.mfes[mfeIndex] = mfeConfig;
  } else {
    manifest.mfes.push(mfeConfig);
  }

  // Save back to S3
  const command = new PutObjectCommand({
    Bucket: 'mfe-manifests',
    Key: `${branch}/manifest.json`,
    Body: JSON.stringify(manifest, null, 2),
    ContentType: 'application/json',
  });

  await s3.send(command);

  // Invalidate cache
  await redis.del(`manifest:${branch}`);
}

app.listen(3000, () => {
  console.log('Manifest service running on port 3000');
});
```

### 3. MFE Template

```typescript
// mfes/task-management/src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { SharedUIModule } from '@shared/ui';

@NgModule({
  declarations: [TaskManagementComponent],
  imports: [
    BrowserModule,
    SharedUIModule,
    RouterModule.forChild([
      {
        path: '',
        component: TaskManagementComponent,
        children: [
          { path: 'pending', component: PendingTasksComponent },
          { path: 'assigned', component: AssignedTasksComponent },
          { path: 'completed', component: CompletedTasksComponent },
        ],
      },
    ]),
  ],
  providers: [
    {
      provide: 'MFE_CONFIG',
      useFactory: () => (window as any).__MFE_CONFIG__ || {},
    },
  ],
})
export class TaskManagementModule {}
```

```javascript
// mfes/task-management/webpack.config.js
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const mf = require('@angular-architects/module-federation/webpack');

module.exports = {
  output: {
    uniqueName: 'taskManagement',
    publicPath: 'auto',
  },
  optimization: {
    runtimeChunk: false,
  },
  experiments: {
    outputModule: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'taskManagement',
      filename: 'remoteEntry.js',
      exposes: {
        './TaskManagementModule': './src/app/app.module.ts',
      },
      shared: {
        '@angular/core': { singleton: true, strictVersion: false },
        '@angular/common': { singleton: true, strictVersion: false },
        '@angular/router': { singleton: true, strictVersion: false },
        '@shared/ui': { singleton: true, strictVersion: false },
      },
    }),
  ],
};
```

```json
// mfes/task-management/mfe-config.json
{
  "name": "task-management",
  "displayName": "Task Management",
  "team": "platform-team",
  "repository": "https://bitbucket.internal.com/projects/MFE/repos/task-management",
  "exposedModules": ["./TaskManagementModule"],
  "routes": ["/tasks", "/tasks/*"],
  "permissions": ["read:tasks", "write:tasks"],
  "dependencies": {
    "@angular/core": "^15.0.0",
    "@shared/ui": "^1.0.0"
  }
}
```

## CI/CD with Bamboo

### Bamboo Specs for MFE

```yaml
# bamboo-specs/mfe-deployment.yaml
version: 2
plan:
  project-key: MFE
  key: TASK-MGMT
  name: Task Management MFE

variables:
  mfe.name: task-management
  cdn.bucket: mfe-cdn-internal

stages:
  - Build:
      manual: false
      final: false
      jobs:
        - Build MFE:
            key: BUILD
            tasks:
              - checkout:
                  force-clean-build: true
              - script:
                  interpreter: SHELL
                  scripts:
                    - |
                      echo "Building MFE: ${bamboo.mfe.name}"
                      npm ci
                      npm run lint
                      npm run test:ci
                      npm run build:mfe

                      # Create build metadata
                      cat > dist/build-info.json <<EOF
                      {
                        "mfe": "${bamboo.mfe.name}",
                        "branch": "${bamboo.planRepository.branchName}",
                        "build": "${bamboo.buildNumber}",
                        "commit": "${bamboo.planRepository.revision}",
                        "timestamp": "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
                      }
                      EOF
            artifacts:
              - name: mfe-dist
                location: dist
                pattern: '**/*'
                shared: true

  - Deploy:
      manual: false
      final: false
      jobs:
        - Deploy to Environment:
            key: DEPLOY
            tasks:
              - script:
                  interpreter: SHELL
                  scripts:
                    - |
                      #!/bin/bash
                      set -e

                      BRANCH="${bamboo.planRepository.branchName}"
                      MFE_NAME="${bamboo.mfe.name}"
                      BUILD_NUMBER="${bamboo.buildNumber}"

                      # Determine deployment path and TTL
                      if [[ "$BRANCH" =~ ^feature/.* ]]; then
                        DEPLOY_PATH="features/${BRANCH#feature/}"
                        S3_EXPIRES="7d"
                        CDN_PATH="https://cdn.internal.com/mfe/features/${MFE_NAME}/${BRANCH#feature/}"
                      elif [[ "$BRANCH" == "develop" ]]; then
                        DEPLOY_PATH="develop"
                        S3_EXPIRES="30d"
                        CDN_PATH="https://cdn.internal.com/mfe/develop/${MFE_NAME}"
                      elif [[ "$BRANCH" == "staging" ]]; then
                        DEPLOY_PATH="staging"
                        S3_EXPIRES="90d"
                        CDN_PATH="https://cdn.internal.com/mfe/staging/${MFE_NAME}"
                      elif [[ "$BRANCH" == "prod" ]]; then
                        DEPLOY_PATH="prod"
                        S3_EXPIRES="365d"
                        CDN_PATH="https://cdn.internal.com/mfe/prod/${MFE_NAME}"
                      else
                        echo "Unknown branch: $BRANCH"
                        exit 1
                      fi

                      # Deploy to S3
                      aws s3 sync dist/ "s3://${bamboo.cdn.bucket}/${MFE_NAME}/${DEPLOY_PATH}/" \
                        --delete \
                        --cache-control "public, max-age=31536000" \
                        --metadata "branch=${BRANCH},build=${BUILD_NUMBER}"

                      # Set lifecycle policy for feature branches
                      if [[ "$BRANCH" =~ ^feature/.* ]]; then
                        aws s3api put-object-tagging \
                          --bucket "${bamboo.cdn.bucket}" \
                          --key "${MFE_NAME}/${DEPLOY_PATH}/remoteEntry.js" \
                          --tagging "TagSet=[{Key=AutoDelete,Value=${S3_EXPIRES}}]"
                      fi

                      # Register with manifest service
                      curl -X POST https://manifest.internal.com/api/register \
                        -H "Content-Type: application/json" \
                        -H "X-API-Key: ${bamboo.manifest.api.key}" \
                        -d '{
                          "mfe": "'${MFE_NAME}'",
                          "branch": "'${BRANCH}'",
                          "url": "'${CDN_PATH}'",
                          "buildNumber": "'${BUILD_NUMBER}'",
                          "commit": "'${bamboo.planRepository.revision}'"
                        }'

                      echo "Deployment complete: ${CDN_PATH}"

  - Notify:
      manual: false
      final: true
      jobs:
        - Send Notifications:
            key: NOTIFY
            tasks:
              - script:
                  interpreter: SHELL
                  scripts:
                    - |
                      # Notify Bitbucket PR if this is a feature branch
                      if [[ "${bamboo.planRepository.branchName}" =~ ^feature/.* ]]; then
                        PR_ID=$(git log -1 --pretty=%B | grep -oP 'PR-\K\d+' || echo "")
                        
                        if [ -n "$PR_ID" ]; then
                          PREVIEW_URL=$(cat <<EOF | base64 -w 0
                      {
                        "base": "develop",
                        "overrides": [{
                          "mfe": "${bamboo.mfe.name}",
                          "branch": "${bamboo.planRepository.branchName}"
                        }]
                      }
                      EOF
                          )
                          
                          curl -X POST \
                            -H "Authorization: Bearer ${bamboo.bitbucket.token}" \
                            "https://bitbucket.internal.com/rest/api/1.0/projects/MFE/repos/${bamboo.mfe.name}/pull-requests/${PR_ID}/comments" \
                            -d "{
                              \"text\": \"✅ MFE Build Successful\\n\\nPreview: https://app.internal.com/develop/?override=${PREVIEW_URL}\"
                            }"
                        fi
                      fi

branches:
  create: for-pull-request
  delete:
    after-deleted-days: 7
    after-inactive-days: 14
  link-to-jira: true

triggers:
  - polling:
      period: 180
  - remote:
      name: Bitbucket Server
      repository: ${bamboo.mfe.name}

notifications:
  - events:
      - plan-completed
      - plan-failed
    recipients:
      - committers
      - watchers
```

### Shell Application Bamboo Specs

```yaml
# bamboo-specs/shell-deployment.yaml
version: 2
plan:
  project-key: MFE
  key: SHELL
  name: MFE Shell Application

stages:
  - Build Shell:
      jobs:
        - Build:
            tasks:
              - script:
                  scripts:
                    - |
                      npm ci
                      npm run build:shell

                      # Shell doesn't bundle MFEs, just the loader
                      echo "Shell build complete"
            artifacts:
              - name: shell-dist
                location: dist/shell
                pattern: '**/*'

  - Deploy Shell:
      jobs:
        - Deploy to Branch:
            tasks:
              - script:
                  scripts:
                    - |
                      BRANCH="${bamboo.planRepository.branchName}"

                      if [[ "$BRANCH" == "develop" ]]; then
                        S3_PATH="s3://mfe-shell/develop/"
                        CLOUDFRONT_ID="E1234567890DEV"
                      elif [[ "$BRANCH" == "staging" ]]; then
                        S3_PATH="s3://mfe-shell/staging/"
                        CLOUDFRONT_ID="E1234567890STG"
                      elif [[ "$BRANCH" == "prod" ]]; then
                        S3_PATH="s3://mfe-shell/prod/"
                        CLOUDFRONT_ID="E1234567890PRD"
                      fi

                      # Deploy shell
                      aws s3 sync dist/shell/ "${S3_PATH}" --delete

                      # Invalidate CloudFront
                      aws cloudfront create-invalidation \
                        --distribution-id "${CLOUDFRONT_ID}" \
                        --paths "/*"
```

## Testing & QA

### QA Dashboard Implementation

```typescript
// packages/dev-tools/qa-dashboard/src/app/test-environment.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray } from '@angular/forms';
import { ManifestService } from '../services/manifest.service';

@Component({
  selector: 'app-test-environment',
  template: `
    <div class="qa-dashboard">
      <h2>Create Test Environment</h2>

      <form [formGroup]="envForm" (ngSubmit)="createEnvironment()">
        <div class="form-group">
          <label>Environment Name</label>
          <input formControlName="name" placeholder="e.g., Sprint 23 Testing" />
        </div>

        <div class="form-group">
          <label>Base Branch</label>
          <select formControlName="baseBranch">
            <option value="develop">Develop</option>
            <option value="staging">Staging</option>
          </select>
        </div>

        <div class="mfe-overrides">
          <h3>MFE Overrides</h3>

          <div
            formArrayName="overrides"
            *ngFor="let override of overrides.controls; let i = index"
          >
            <div [formGroupName]="i" class="override-row">
              <select formControlName="mfe">
                <option value="">Select MFE...</option>
                <option *ngFor="let mfe of availableMFEs" [value]="mfe.name">
                  {{ mfe.displayName }}
                </option>
              </select>

              <select formControlName="sourceType">
                <option value="branch">Branch</option>
                <option value="pr">Pull Request</option>
                <option value="custom">Custom URL</option>
              </select>

              <input
                *ngIf="override.get('sourceType').value === 'branch'"
                formControlName="branch"
                placeholder="e.g., feature/new-ui"
              />

              <input
                *ngIf="override.get('sourceType').value === 'pr'"
                formControlName="prNumber"
                type="number"
                placeholder="PR number"
              />

              <input
                *ngIf="override.get('sourceType').value === 'custom'"
                formControlName="customUrl"
                placeholder="https://..."
              />

              <button type="button" (click)="removeOverride(i)">Remove</button>
            </div>
          </div>

          <button type="button" (click)="addOverride()">Add Override</button>
        </div>

        <div class="form-group">
          <label>Expires In</label>
          <select formControlName="expiresIn">
            <option value="3600">1 Hour</option>
            <option value="86400">1 Day</option>
            <option value="604800">1 Week</option>
          </select>
        </div>

        <button type="submit" [disabled]="!envForm.valid">
          Create Test Environment
        </button>
      </form>

      <div *ngIf="testEnvironment" class="test-environment-result">
        <h3>Test Environment Created!</h3>

        <div class="environment-details">
          <p><strong>Environment ID:</strong> {{ testEnvironment.id }}</p>
          <p>
            <strong>URL:</strong>
            <a [href]="testEnvironment.url" target="_blank">
              {{ testEnvironment.url }}
            </a>
          </p>
          <p>
            <strong>Expires:</strong> {{ testEnvironment.expiresAt | date }}
          </p>
        </div>

        <div class="qr-code">
          <img [src]="testEnvironment.qrCode" alt="QR Code" />
          <p>Scan to open on mobile</p>
        </div>

        <button (click)="copyUrl()">Copy URL</button>
        <button (click)="shareViaEmail()">Share via Email</button>
      </div>

      <div class="existing-environments">
        <h3>Active Test Environments</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Base</th>
              <th>Overrides</th>
              <th>Created</th>
              <th>Expires</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let env of activeEnvironments">
              <td>{{ env.name }}</td>
              <td>{{ env.baseBranch }}</td>
              <td>{{ env.overrides.length }} MFEs</td>
              <td>{{ env.createdAt | date : 'short' }}</td>
              <td>{{ env.expiresAt | date : 'short' }}</td>
              <td>
                <a [href]="env.url" target="_blank">Open</a>
                <button (click)="extendExpiry(env.id)">Extend</button>
                <button (click)="deleteEnvironment(env.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [
    `
      .qa-dashboard {
        padding: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .override-row {
        display: flex;
        gap: 10px;
        margin-bottom: 10px;
        align-items: center;
      }

      .test-environment-result {
        background: #f0f8ff;
        padding: 20px;
        border-radius: 8px;
        margin: 20px 0;
      }

      .qr-code {
        text-align: center;
        margin: 20px 0;
      }

      .qr-code img {
        width: 200px;
        height: 200px;
      }
    `,
  ],
})
export class TestEnvironmentComponent {
  envForm: FormGroup;
  availableMFEs: any[] = [];
  testEnvironment: any = null;
  activeEnvironments: any[] = [];

  constructor(
    private fb: FormBuilder,
    private manifestService: ManifestService
  ) {
    this.envForm = this.fb.group({
      name: [''],
      baseBranch: ['develop'],
      overrides: this.fb.array([]),
      expiresIn: [86400],
    });

    this.loadAvailableMFEs();
    this.loadActiveEnvironments();
  }

  get overrides() {
    return this.envForm.get('overrides') as FormArray;
  }

  addOverride() {
    const override = this.fb.group({
      mfe: [''],
      sourceType: ['branch'],
      branch: [''],
      prNumber: [''],
      customUrl: [''],
    });

    this.overrides.push(override);
  }

  removeOverride(index: number) {
    this.overrides.removeAt(index);
  }

  async createEnvironment() {
    const formValue = this.envForm.value;

    const overrides = formValue.overrides.map(o => {
      const base = { mfe: o.mfe };

      switch (o.sourceType) {
        case 'branch':
          return { ...base, branch: o.branch };
        case 'pr':
          return { ...base, pr: o.prNumber };
        case 'custom':
          return { ...base, customUrl: o.customUrl };
      }
    });

    try {
      this.testEnvironment = await this.manifestService.createTestEnvironment({
        name: formValue.name,
        baseBranch: formValue.baseBranch,
        overrides,
        expiresIn: formValue.expiresIn,
      });

      // Generate QR code
      this.testEnvironment.qrCode = await this.generateQRCode(
        this.testEnvironment.url
      );

      // Refresh active environments
      await this.loadActiveEnvironments();
    } catch (error) {
      console.error('Failed to create test environment:', error);
    }
  }

  copyUrl() {
    navigator.clipboard.writeText(this.testEnvironment.url);
    alert('URL copied to clipboard!');
  }

  shareViaEmail() {
    const subject = encodeURIComponent(
      'Test Environment: ' + this.testEnvironment.id
    );
    const body = encodeURIComponent(`
      Test Environment Created
      
      URL: ${this.testEnvironment.url}
      Expires: ${this.testEnvironment.expiresAt}
      
      Click the link above to access the test environment.
    `);

    window.open(`mailto:?subject=${subject}&body=${body}`);
  }
}
```

## Developer Tools

### CLI Tool for Local Development

```bash
#!/bin/bash
# packages/dev-tools/cli/mfe-dev

set -e

MANIFEST_SERVICE_URL=${MANIFEST_SERVICE_URL:-"https://manifest.internal.com"}
API_KEY=${MFE_API_KEY:-""}

function print_help() {
    cat << EOF
MFE Developer CLI

Usage: mfe-dev <command> [options]

Commands:
    override <mfe> <branch>     Override an MFE with a feature branch
    test [options]              Create a test environment
    list <mfe>                  List available versions of an MFE
    serve <mfe>                 Run MFE locally with shell
    validate                    Validate MFE configuration

Options:
    --base <branch>            Base branch (develop/staging)
    --override <mfe:branch>    Add MFE override
    --expires <duration>       Expiration time (1h, 1d, 1w)

Examples:
    mfe-dev override task-management feature/new-ui
    mfe-dev test --base develop --override task:feature/ui --override workflow:PR-123
    mfe-dev serve task-management

Environment Variables:
    MANIFEST_SERVICE_URL       Manifest service endpoint
    MFE_API_KEY               API key for manifest service
EOF
}

function generate_override_url() {
    local mfe=$1
    local branch=$2

    # Get the URL for the branch
    local url=$(curl -s -H "X-API-Key: $API_KEY" \
        "$MANIFEST_SERVICE_URL/api/mfe/$mfe/branch/$branch" | jq -r '.url')

    if [ "$url" == "null" ] || [ -z "$url" ]; then
        echo "Error: Could not find build for $mfe:$branch"
        exit 1
    fi

    # Generate override parameter
    local override=$(echo "{\"overrides\":[{\"mfe\":\"$mfe\",\"url\":\"$url\"}]}" | base64 -w 0)

    # Get current branch (develop/staging/prod)
    local current_branch=$(git symbolic-ref --short HEAD 2>/dev/null || echo "develop")
    local base_branch="develop"

    if [[ "$current_branch" == "staging" ]]; then
        base_branch="staging"
    elif [[ "$current_branch" == "prod" ]]; then
        base_branch="prod"
    fi

    local full_url="https://app.internal.com/$base_branch/?override=$override"

    echo "Override URL generated:"
    echo "$full_url"

    # Copy to clipboard if possible
    if command -v pbcopy &> /dev/null; then
        echo "$full_url" | pbcopy
        echo "✅ URL copied to clipboard"
    elif command -v xclip &> /dev/null; then
        echo "$full_url" | xclip -selection clipboard
        echo "✅ URL copied to clipboard"
    fi
}

function create_test_environment() {
    local base_branch="develop"
    local overrides=()
    local expires="86400"

    # Parse arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            --base)
                base_branch="$2"
                shift 2
                ;;
            --override)
                overrides+=("$2")
                shift 2
                ;;
            --expires)
                case $2 in
                    1h) expires="3600" ;;
                    1d) expires="86400" ;;
                    1w) expires="604800" ;;
                    *) expires="$2" ;;
                esac
                shift 2
                ;;
            *)
                shift
                ;;
        esac
    done

    # Build override JSON
    local override_json="["
    local first=true

    for override in "${overrides[@]}"; do
        IFS=':' read -r mfe branch <<< "$override"

        if [ "$first" = true ]; then
            first=false
        else
            override_json+=","
        fi

        override_json+="{\"mfe\":\"$mfe\",\"branch\":\"$branch\"}"
    done

    override_json+="]"

    # Create test environment
    local response=$(curl -s -X POST \
        -H "Content-Type: application/json" \
        -H "X-API-Key: $API_KEY" \
        "$MANIFEST_SERVICE_URL/api/test-environment" \
        -d "{
            \"baseBranch\": \"$base_branch\",
            \"overrides\": $override_json,
            \"expiresIn\": $expires
        }")

    local url=$(echo "$response" | jq -r '.url')
    local id=$(echo "$response" | jq -r '.id')
    local expires_at=$(echo "$response" | jq -r '.expiresAt')

    echo "Test Environment Created!"
    echo "ID: $id"
    echo "URL: $url"
    echo "Expires: $expires_at"

    # Copy to clipboard
    if command -v pbcopy &> /dev/null; then
        echo "$url" | pbcopy
        echo "✅ URL copied to clipboard"
    fi
}

function list_mfe_versions() {
    local mfe=$1

    echo "Available versions for $mfe:"
    echo ""

    curl -s -H "X-API-Key: $API_KEY" \
        "$MANIFEST_SERVICE_URL/api/mfe/$mfe/versions" | \
        jq -r '.versions[] | "\(.branch)\t\(.buildNumber)\t\(.timestamp)"' | \
        column -t -s $'\t'
}

function serve_mfe_locally() {
    local mfe=$1

    echo "Starting local development server for $mfe..."

    # Check if we're in the right directory
    if [ ! -f "mfe-config.json" ]; then
        echo "Error: Not in an MFE directory. Please run from MFE root."
        exit 1
    fi

    # Start the MFE dev server
    npm run serve:mfe &
    local mfe_pid=$!

    # Start the shell in dev mode with local override
    cd ../shell
    npm run serve:shell -- --env.override="$mfe:http://localhost:4201" &
    local shell_pid=$!

    echo "Development servers started:"
    echo "  MFE: http://localhost:4201"
    echo "  Shell: http://localhost:4200"
    echo ""
    echo "Press Ctrl+C to stop..."

    # Wait for interrupt
    trap "kill $mfe_pid $shell_pid 2>/dev/null" EXIT
    wait
}

function validate_mfe_config() {
    if [ ! -f "mfe-config.json" ]; then
        echo "Error: mfe-config.json not found"
        exit 1
    fi

    echo "Validating MFE configuration..."

    # Validate JSON syntax
    if ! jq empty mfe-config.json 2>/dev/null; then
        echo "❌ Invalid JSON syntax in mfe-config.json"
        exit 1
    fi

    # Check required fields
    local required_fields=("name" "team" "exposedModules" "routes")

    for field in "${required_fields[@]}"; do
        if ! jq -e ".$field" mfe-config.json > /dev/null 2>&1; then
            echo "❌ Missing required field: $field"
            exit 1
        fi
    done

    # Validate webpack config
    if [ ! -f "webpack.config.js" ]; then
        echo "❌ webpack.config.js not found"
        exit 1
    fi

    echo "✅ MFE configuration is valid"

    # Check dependencies
    echo ""
    echo "Checking dependencies..."
    npm ls @angular-architects/module-federation > /dev/null 2>&1 || \
        echo "⚠️  @angular-architects/module-federation not installed"
}

# Main command handler
case "$1" in
    override)
        generate_override_url "$2" "$3"
        ;;
    test)
        shift
        create_test_environment "$@"
        ;;
    list)
        list_mfe_versions "$2"
        ;;
    serve)
        serve_mfe_locally "$2"
        ;;
    validate)
        validate_mfe_config
        ;;
    help|--help|-h)
        print_help
        ;;
    *)
        echo "Unknown command: $1"
        echo "Run 'mfe-dev help' for usage information"
        exit 1
        ;;
esac
```

### Local Development Setup

```typescript
// packages/dev-tools/local-dev/dev-server.js
const express = require('express');
const proxy = require('http-proxy-middleware');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Local manifest override for development
app.get('/api/manifest/:branch', (req, res) => {
  const { branch } = req.params;
  const { localOverrides } = req.query;

  // Base manifest
  const manifest = {
    branch,
    timestamp: new Date().toISOString(),
    mfes: [],
  };

  // Add production MFEs
  const prodManifest = JSON.parse(
    fs.readFileSync(path.join(__dirname, `manifests/${branch}.json`))
  );

  manifest.mfes = prodManifest.mfes;

  // Apply local overrides
  if (localOverrides) {
    const overrides = JSON.parse(localOverrides);
    overrides.forEach(({ mfe, url }) => {
      const index = manifest.mfes.findIndex(m => m.name === mfe);
      if (index >= 0) {
        manifest.mfes[index].remoteEntry = url;
      } else {
        manifest.mfes.push({
          name: mfe,
          remoteEntry: url,
          exposedModule: `./${mfe}Module`,
          routePath: mfe.toLowerCase(),
          displayName: mfe,
          team: 'local-dev',
        });
      }
    });
  }

  res.json(manifest);
});

// Proxy to production manifest service
app.use(
  '/api',
  proxy({
    target: 'https://manifest.internal.com',
    changeOrigin: true,
    pathRewrite: {
      '^/api': '/api',
    },
  })
);

app.listen(PORT, () => {
  console.log(`Local manifest service running on http://localhost:${PORT}`);
  console.log('');
  console.log('To use with local MFEs:');
  console.log('  1. Start your MFE: npm run serve:mfe');
  console.log('  2. Start shell with override:');
  console.log(`     MANIFEST_URL=http://localhost:${PORT} npm run serve:shell`);
});
```

## Migration Strategy

### Phase 1: Infrastructure Setup (Week 1-2)

```bash
# 1. Setup repositories
git clone https://bitbucket.internal.com/projects/MFE/repos/mfe-platform
cd mfe-platform

# 2. Install dependencies
npm install
npm run bootstrap # Lerna bootstrap for monorepo

# 3. Setup AWS infrastructure
cd infrastructure/terraform
terraform init
terraform plan
terraform apply

# 4. Deploy manifest service
cd ../../packages/manifest-service
npm run build
npm run deploy:dev
```

### Phase 2: Shell Application (Week 3)

```bash
# 1. Create shell application
cd packages/shell
ng new shell --routing --style=scss
ng add @angular-architects/module-federation

# 2. Implement dynamic loading
# Copy the MFELoaderService implementation

# 3. Deploy shell
npm run build
npm run deploy:dev
```

### Phase 3: First MFE Migration (Week 4-5)

```bash
# 1. Extract existing feature
cd mfes
ng generate application task-management

# 2. Configure Module Federation
# Update webpack.config.js

# 3. Add MFE configuration
# Create mfe-config.json

# 4. Setup Bamboo build
# Import bamboo-specs/mfe-deployment.yaml

# 5. Test integration
mfe-dev serve task-management
```

### Phase 4: QA Tools & Documentation (Week 6)

```bash
# 1. Deploy QA dashboard
cd packages/dev-tools/qa-dashboard
npm run build
npm run deploy

# 2. Setup developer CLI
cd ../cli
npm link
mfe-dev --help

# 3. Create documentation
cd ../../docs
npm run build:docs
```

### Phase 5: Team Onboarding (Week 7-8)

- Training sessions for teams
- Documentation workshops
- Setup team repositories
- Define ownership model

## Best Practices

### 1. Version Management

```json
// manifest.json version strategy
{
  "mfes": [
    {
      "name": "task-management",
      "versions": {
        "develop": "https://cdn/develop/task-management/",
        "staging": "https://cdn/staging/task-management/",
        "prod": "https://cdn/prod/task-management/",
        "features": {
          "feature/new-ui": "https://cdn/features/task-management/new-ui/"
        }
      }
    }
  ]
}
```

### 2. Error Boundaries

```typescript
// Implement at MFE level
@Component({
  selector: 'app-error-boundary',
  template: `
    <div *ngIf="hasError" class="error-boundary">
      <h2>MFE Loading Error</h2>
      <p>{{ errorMessage }}</p>
      <button (click)="retry()">Retry</button>
    </div>
    <ng-content *ngIf="!hasError"></ng-content>
  `,
})
export class ErrorBoundaryComponent implements OnInit {
  hasError = false;
  errorMessage = '';

  ngOnInit() {
    window.addEventListener('unhandledrejection', event => {
      this.handleError(event.reason);
    });
  }

  handleError(error: any) {
    this.hasError = true;
    this.errorMessage = error?.message || 'Unknown error occurred';
    console.error('MFE Error:', error);
  }

  retry() {
    window.location.reload();
  }
}
```

### 3. Shared Dependencies

```javascript
// packages/shared-ui/webpack.config.js
module.exports = {
  output: {
    uniqueName: 'sharedUI',
    library: {
      type: 'umd',
      name: 'sharedUI',
    },
  },
  optimization: {
    runtimeChunk: false,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'sharedUI',
      filename: 'remoteEntry.js',
      exposes: {
        './Button': './src/components/Button',
        './Card': './src/components/Card',
        './Layout': './src/components/Layout',
        './Theme': './src/theme/index',
      },
      shared: {
        '@angular/core': { singleton: true },
        '@angular/common': { singleton: true },
      },
    }),
  ],
};
```

## Monitoring & Observability

```typescript
// packages/shared/monitoring/mfe-telemetry.service.ts
@Injectable({ providedIn: 'root' })
export class MFETelemetryService {
  private loadTimes = new Map<string, number>();

  trackMFELoad(mfeName: string, startTime: number) {
    const loadTime = Date.now() - startTime;
    this.loadTimes.set(mfeName, loadTime);

    // Send to analytics
    this.sendMetric('mfe.load.time', {
      mfe: mfeName,
      duration: loadTime,
      branch: this.getCurrentBranch(),
      timestamp: Date.now(),
    });
  }

  trackMFEError(mfeName: string, error: any) {
    this.sendMetric('mfe.error', {
      mfe: mfeName,
      error: error.message,
      stack: error.stack,
      branch: this.getCurrentBranch(),
      timestamp: Date.now(),
    });
  }

  private sendMetric(metric: string, data: any) {
    // Send to CloudWatch/DataDog/etc
    fetch('/api/metrics', {
      method: 'POST',
      body: JSON.stringify({ metric, data }),
    });
  }
}
```

## Troubleshooting

### Common Issues & Solutions

1. **MFE not loading**

```bash
# Check if MFE is registered
curl https://manifest.internal.com/api/mfe/task-management/status

# Verify CDN accessibility
curl -I https://cdn.internal.com/mfe/develop/task-management/remoteEntry.js

# Check browser console for CORS issues
```

2. **Version conflicts**

```typescript
// Force specific versions in shell
shared: {
  "@angular/core": {
    singleton: true,
    strictVersion: true,
    requiredVersion: "15.0.0"
  }
}
```

3. **Local development issues**

```bash
# Clear local cache
rm -rf node_modules/.cache
rm -rf dist

# Rebuild with verbose logging
npm run build:mfe -- --verbose

# Check port conflicts
lsof -i :4200
lsof -i :4201
```

---

This guide provides a complete reference for implementing your micro-frontend architecture. Use it section by section as you build out the platform with claude-code.
