import { Injectable } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

/**
 * Interface for MFE configuration from manifest service
 */
export interface MFEConfig {
  name: string;
  url: string;
  route: string;
  displayName: string;
  exposedModule?: string;
}

/**
 * Interface for manifest response
 */
export interface ManifestResponse {
  mfes: MFEConfig[];
}

/**
 * Service responsible for dynamically loading and registering micro-frontends
 */
@Injectable({ providedIn: 'root' })
export class MfeLoaderService {
  private manifestUrl = 'http://localhost:3000/api/manifest/develop';
  private loadedMFEs: MFEConfig[] = [];
  private loadedModules = new Map<string, any>();

  constructor(private router: Router) {}

  /**
   * Initialize all MFEs by fetching manifest and registering routes
   */
  async initializeMFEs(): Promise<void> {
    try {
      console.log('[MFE Loader] Fetching manifest from:', this.manifestUrl);

      const manifest = await this.fetchManifest();

      console.log('[MFE Loader] Manifest loaded:', manifest);

      if (!manifest || !manifest.mfes || manifest.mfes.length === 0) {
        console.warn('[MFE Loader] No MFEs found in manifest');
        return;
      }

      // Register each MFE
      for (const mfe of manifest.mfes) {
        await this.registerMFE(mfe);
      }

      console.log('[MFE Loader] All MFEs registered successfully');
    } catch (error) {
      console.error('[MFE Loader] Failed to initialize MFEs:', error);
      throw new Error('Failed to load micro-frontend manifest. Please ensure the manifest service is running.');
    }
  }

  /**
   * Fetch manifest from manifest service
   */
  private async fetchManifest(): Promise<ManifestResponse> {
    try {
      const response = await fetch(this.manifestUrl);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const manifest = await response.json();
      return manifest;
    } catch (error: any) {
      console.error('[MFE Loader] Failed to fetch manifest:', error);

      // Check if manifest service is running
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        throw new Error('Cannot connect to manifest service. Is it running on http://localhost:3000?');
      }

      throw error;
    }
  }

  /**
   * Register a single MFE by adding its route to the router
   */
  private async registerMFE(config: MFEConfig): Promise<void> {
    try {
      console.log(`[MFE Loader] Registering MFE: ${config.name}`);

      // Get current routes
      const routes: Routes = this.router.config;

      // Create the lazy-loaded route for the MFE
      const mfeRoute = {
        path: config.route,
        loadChildren: () =>
          loadRemoteModule({
            remoteName: config.name,
            remoteEntry: `${config.url}/remoteEntry.json`,
            exposedModule: config.exposedModule || './Module',
          })
            .then((module) => {
              console.log(`[MFE Loader] ${config.name} loaded successfully`);
              this.loadedModules.set(config.name, module);
              return module;
            })
            .catch((error) => {
              console.error(`[MFE Loader] Failed to load ${config.name}:`, error);
              throw error;
            }),
      };

      // Add the MFE route before the wildcard route (always last)
      const wildcardIndex = routes.findIndex((r) => r.path === '**');
      if (wildcardIndex > -1) {
        routes.splice(wildcardIndex, 0, mfeRoute);
      } else {
        routes.push(mfeRoute);
      }

      // Update router configuration
      this.router.resetConfig(routes);

      // Track loaded MFE
      this.loadedMFEs.push(config);

      console.log(`[MFE Loader] ${config.name} registered on route: /${config.route}`);
    } catch (error) {
      console.error(`[MFE Loader] Failed to register MFE ${config.name}:`, error);
      // Don't throw - continue loading other MFEs
    }
  }

  /**
   * Get list of loaded MFEs
   */
  getLoadedMFEs(): MFEConfig[] {
    return [...this.loadedMFEs];
  }

  /**
   * Check if a specific MFE is loaded
   */
  isMFELoaded(name: string): boolean {
    return this.loadedMFEs.some((mfe) => mfe.name === name);
  }

  /**
   * Get configuration for a specific MFE
   */
  getMFEConfig(name: string): MFEConfig | undefined {
    return this.loadedMFEs.find((mfe) => mfe.name === name);
  }
}
