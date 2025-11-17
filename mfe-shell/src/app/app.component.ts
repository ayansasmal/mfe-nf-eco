import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MfeLoaderService } from './services/mfe-loader.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <header class="bg-white shadow-sm border-b border-gray-200">
        <div class="container-custom">
          <div class="flex items-center justify-between h-16">
            <!-- Logo & Title -->
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-xl">MFE</span>
              </div>
              <h1 class="text-xl font-semibold text-gray-900">Micro-Frontend POC</h1>
            </div>

            <!-- Navigation -->
            <nav class="flex space-x-1">
              <a
                routerLink="/"
                routerLinkActive="bg-primary-50 text-primary-700"
                [routerLinkActiveOptions]="{exact: true}"
                class="px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              >
                Home
              </a>
              @for (mfe of loadedMFEs; track mfe.name) {
                <a
                  [routerLink]="'/' + mfe.route"
                  routerLinkActive="bg-primary-50 text-primary-700"
                  class="px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                  {{ mfe.displayName }}
                </a>
              }
            </nav>

            <!-- Status Indicator -->
            <div class="flex items-center space-x-2">
              <div class="flex items-center space-x-1">
                <div class="w-2 h-2 rounded-full" [class]="manifestLoaded ? 'bg-green-500' : 'bg-red-500'"></div>
                <span class="text-xs text-gray-500">
                  {{ manifestLoaded ? loadedMFEs.length + ' MFEs' : 'Disconnected' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="container-custom py-8">
        @if (loading) {
          <div class="flex items-center justify-center h-64">
            <div class="text-center">
              <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p class="mt-4 text-gray-600">Loading micro-frontends...</p>
            </div>
          </div>
        } @else if (error) {
          <div class="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 class="text-lg font-semibold text-red-900 mb-2">Error Loading Micro-Frontends</h2>
            <p class="text-red-700">{{ error }}</p>
            <button
              (click)="retryLoad()"
              class="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        } @else {
          <router-outlet></router-outlet>
        }
      </main>

      <!-- Footer -->
      <footer class="bg-white border-t border-gray-200 mt-auto">
        <div class="container-custom py-6">
          <div class="flex justify-between items-center text-sm text-gray-500">
            <p>Micro-Frontend Architecture POC • Angular 19 + Native Federation</p>
            <p>{{ loadedMFEs.length }} micro-frontends loaded</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  loadedMFEs: any[] = [];
  loading = true;
  error: string | null = null;
  manifestLoaded = false;

  constructor(private mfeLoader: MfeLoaderService) {}

  async ngOnInit() {
    try {
      await this.mfeLoader.initializeMFEs();
      this.loadedMFEs = this.mfeLoader.getLoadedMFEs();
      this.manifestLoaded = true;
      this.loading = false;
    } catch (err: any) {
      this.error = err?.message || 'Failed to load micro-frontends';
      this.loading = false;
      console.error('Failed to initialize MFEs:', err);
    }
  }

  async retryLoad() {
    this.loading = true;
    this.error = null;
    await this.ngOnInit();
  }
}
