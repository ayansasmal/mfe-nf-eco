# MFE Shell Application

> Host application for Micro-Frontend POC using Angular 19 + Native Federation

## Overview

The Shell Application is the host/container application that dynamically loads and orchestrates multiple micro-frontends (MFEs). It provides:
- Navigation between MFEs
- Dynamic MFE loading at runtime
- Error handling and fallbacks
- Centralized layout and styling

## Technology Stack

- **Angular**: 19.2.0
- **Native Federation**: 20.1.6 (@angular-architects/native-federation)
- **Tailwind CSS**: 3.4.17
- **TypeScript**: 5.7.2
- **Build Tool**: esbuild (default in Angular 19)

## Prerequisites

```bash
Node.js: v22.20.0 or higher
npm: v10.0.0 or higher
```

## Installation

```bash
# Install dependencies
npm install
```

## Running Locally

### Start Shell Only
```bash
npm start
# Or
npm run serve:dev
```

The shell will start on **http://localhost:4200**

### Full System Startup

For the complete POC, you need to start all services:

**Terminal 1: Manifest Service**
```bash
cd ../manifest-service
npm install
npm start
# → http://localhost:3000
```

**Terminal 2: Shell (this app)**
```bash
npm install
npm start
# → http://localhost:4200
```

**Terminal 3-5: MFEs**
```bash
# Task Management
cd ../mfe-task-management
npm install
npm start  # → http://localhost:4201

# Workflow Builder
cd ../mfe-workflow
npm install
npm start  # → http://localhost:4202

# Analytics Dashboard
cd ../mfe-analytics
npm install
npm start  # → http://localhost:4203
```

## Project Structure

```
mfe-shell/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── home/                 # Home page component
│   │   ├── services/
│   │   │   └── mfe-loader.service.ts # MFE dynamic loader
│   │   ├── app.component.ts          # Root component with header/nav
│   │   └── app.routes.ts             # Route configuration
│   ├── assets/
│   │   └── federation.manifest.json  # Native Federation manifest
│   ├── styles.scss                   # Global styles + Tailwind
│   ├── main.ts                       # Federation initialization
│   ├── bootstrap.ts                  # Angular bootstrap
│   └── index.html
├── federation.config.js              # Native Federation config
├── tailwind.config.js                # Tailwind CSS config
├── angular.json                      # Angular CLI config
├── tsconfig.json                     # TypeScript config
└── package.json

```

## How It Works

### 1. Federation Initialization

**src/main.ts**:
```typescript
import { initFederation } from '@angular-architects/native-federation';

// Initialize Native Federation before bootstrapping Angular
initFederation('/assets/federation.manifest.json')
  .then(() => import('./bootstrap'))
  .catch((err) => console.error(err));
```

The `federation.manifest.json` file maps MFE names to their remote entry URLs:
```json
{
  "task-management": "http://localhost:4201/remoteEntry.json",
  "workflow-builder": "http://localhost:4202/remoteEntry.json",
  "analytics-dashboard": "http://localhost:4203/remoteEntry.json"
}
```

### 2. Dynamic MFE Loading

**MfeLoaderService** (`src/app/services/mfe-loader.service.ts`):

1. Fetches manifest from manifest service (`http://localhost:3000/api/manifest/develop`)
2. Receives list of MFEs with URLs and routes
3. Dynamically registers routes for each MFE
4. Uses Native Federation's `loadRemoteModule()` to lazy-load MFEs

```typescript
const mfeRoute = {
  path: config.route,
  loadChildren: () =>
    loadRemoteModule({
      remoteName: config.name,
      remoteEntry: `${config.url}/remoteEntry.json`,
      exposedModule: './Module',
    }),
};
```

### 3. Navigation

The shell provides navigation in the header:
- **Home**: Static home page (localhost)
- **Tasks**: Loads task-management MFE
- **Workflows**: Loads workflow-builder MFE
- **Analytics**: Loads analytics-dashboard MFE

When you click a link, the shell:
1. Navigates to the route
2. Loads the remote MFE module dynamically
3. Renders the MFE content in the `<router-outlet>`

## Configuration

### federation.config.js

```javascript
const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'shell',
  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
    }),
  },
});
```

**Key settings**:
- `name: 'shell'`: Identifies this app
- `shared`: Shares Angular packages with MFEs (singleton to avoid duplicates)
- No `exposes`: Shell doesn't expose any modules (only hosts)

### Tailwind CSS

Configured in `tailwind.config.js`:
```javascript
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        primary: { /* Blue color palette */ },
      },
    },
  },
};
```

Imported in `src/styles.scss`:
```scss
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## API Integration

### Manifest Service

The shell fetches MFE configuration from the manifest service:

**Endpoint**: `GET http://localhost:3000/api/manifest/develop`

**Response**:
```json
{
  "mfes": [
    {
      "name": "task-management",
      "url": "http://localhost:4201",
      "route": "tasks",
      "displayName": "Tasks",
      "exposedModule": "./Module"
    },
    {
      "name": "workflow-builder",
      "url": "http://localhost:4202",
      "route": "workflows",
      "displayName": "Workflows",
      "exposedModule": "./Module"
    },
    {
      "name": "analytics-dashboard",
      "url": "http://localhost:4203",
      "route": "analytics",
      "displayName": "Analytics",
      "exposedModule": "./Module"
    }
  ]
}
```

## Error Handling

The shell includes comprehensive error handling:

### 1. Manifest Service Unavailable
If manifest service is not running:
```
Cannot connect to manifest service. Is it running on http://localhost:3000?
```

**Solution**: Start manifest service on port 3000

### 2. MFE Loading Failure
If an MFE fails to load:
- Error is logged to console
- MFE route still registered (won't break other MFEs)
- User sees error boundary when navigating to failed MFE

### 3. Network Issues
- Loading spinner shown while fetching manifest
- Retry button available if initial load fails

## Development

### Add a New MFE

1. **Create the MFE app** (separate repo/directory)
2. **Configure Native Federation** in the MFE
3. **Update Manifest Service** to include the new MFE
4. **Restart Shell** - it will auto-discover the new MFE

No changes needed in shell code! 🎉

### Hot Reload

Both shell and MFEs support hot reload:
```bash
# Make changes to shell
# → Auto-reloads

# Make changes to MFE
# → Auto-reloads
# → Refresh browser to see MFE changes
```

## Building for Production

```bash
# Development build
npm run build

# Production build
ng build --configuration production

# Output: dist/mfe-shell/
```

Deploy the `dist/mfe-shell/` folder to your CDN/hosting.

## Troubleshooting

### MFE Not Loading

**Symptom**: Clicking MFE nav link shows error or blank page

**Solutions**:
1. Check MFE is running: `http://localhost:4201/remoteEntry.json` should return JSON
2. Check browser console for errors
3. Verify manifest service has correct URL for MFE
4. Check CORS headers are enabled

### CORS Errors

**Symptom**: Browser blocks MFE requests

**Solution**: Manifest service must enable CORS:
```javascript
fastify.register(require('@fastify/cors'), {
  origin: '*', // For development
});
```

### Shared Dependency Conflicts

**Symptom**: "Shared module has different version" error

**Solution**: Ensure all MFEs use the same Angular version:
```bash
# Check versions
npm list @angular/core

# Update if needed
npm update @angular/core @angular/common @angular/router
```

### Build Errors

**Symptom**: Build fails with federation errors

**Solutions**:
1. Clear cache: `rm -rf node_modules/.cache`
2. Reinstall: `rm -rf node_modules && npm install`
3. Check `federation.config.js` syntax

## Testing

```bash
# Unit tests
npm test

# E2E tests (if configured)
npm run e2e
```

## Performance

### Bundle Size
- Initial bundle: ~200 KB (shell only)
- Each MFE: Loaded on-demand (lazy loaded)
- Shared dependencies: Loaded once, shared across MFEs

### Load Times (localhost)
- Shell initial load: < 1s
- MFE lazy load: < 500ms
- Navigation between MFEs: < 200ms (already loaded)

## Learn More

- [Native Federation Documentation](https://www.npmjs.com/package/@angular-architects/native-federation)
- [Angular Documentation](https://angular.io)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [POC Plan](../POC-PLAN.md)

## License

POC for internal use

## Support

For issues or questions:
- Check [POC-PLAN.md](../POC-PLAN.md) troubleshooting section
- Review browser console errors
- Ensure all services are running
