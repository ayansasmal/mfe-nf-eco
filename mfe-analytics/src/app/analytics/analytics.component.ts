import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8 max-w-7xl">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p class="text-gray-600">View insights and metrics across your platform</p>
          </div>
          <div class="flex gap-3">
            <button class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <svg class="w-5 h-5 inline-block mr-2 -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Export Report
            </button>
            <button class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              <svg class="w-5 h-5 inline-block mr-2 -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              Refresh Data
            </button>
          </div>
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
              </svg>
            </div>
            <span class="text-green-600 text-sm font-medium">+12.5%</span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">1,234</h3>
          <p class="text-sm text-gray-600 mt-1">Total Users</p>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
            </div>
            <span class="text-green-600 text-sm font-medium">+8.2%</span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">567</h3>
          <p class="text-sm text-gray-600 mt-1">Active Sessions</p>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
              </svg>
            </div>
            <span class="text-red-600 text-sm font-medium">-3.1%</span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">89</h3>
          <p class="text-sm text-gray-600 mt-1">Pending Tasks</p>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
              </svg>
            </div>
            <span class="text-green-600 text-sm font-medium">+24.7%</span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">$45.2K</h3>
          <p class="text-sm text-gray-600 mt-1">Revenue</p>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <!-- Bar Chart (Dummy) -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-6">Monthly Activity</h3>
          <div class="flex items-end justify-between h-64 gap-2">
            <div class="flex-1 flex flex-col items-center">
              <div class="w-full bg-primary-500 rounded-t-lg" style="height: 60%"></div>
              <span class="text-xs text-gray-600 mt-2">Jan</span>
            </div>
            <div class="flex-1 flex flex-col items-center">
              <div class="w-full bg-primary-500 rounded-t-lg" style="height: 75%"></div>
              <span class="text-xs text-gray-600 mt-2">Feb</span>
            </div>
            <div class="flex-1 flex flex-col items-center">
              <div class="w-full bg-primary-500 rounded-t-lg" style="height: 85%"></div>
              <span class="text-xs text-gray-600 mt-2">Mar</span>
            </div>
            <div class="flex-1 flex flex-col items-center">
              <div class="w-full bg-primary-500 rounded-t-lg" style="height: 70%"></div>
              <span class="text-xs text-gray-600 mt-2">Apr</span>
            </div>
            <div class="flex-1 flex flex-col items-center">
              <div class="w-full bg-primary-500 rounded-t-lg" style="height: 90%"></div>
              <span class="text-xs text-gray-600 mt-2">May</span>
            </div>
            <div class="flex-1 flex flex-col items-center">
              <div class="w-full bg-primary-600 rounded-t-lg" style="height: 100%"></div>
              <span class="text-xs text-gray-600 mt-2 font-semibold">Jun</span>
            </div>
          </div>
        </div>

        <!-- Donut Chart (Dummy) -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-6">Traffic Sources</h3>
          <div class="flex items-center justify-center h-64">
            <div class="relative">
              <!-- Outer circle -->
              <div class="w-48 h-48 rounded-full bg-gradient-to-br from-primary-500 via-purple-500 to-pink-500 flex items-center justify-center">
                <!-- Inner circle (creates donut) -->
                <div class="w-32 h-32 rounded-full bg-white flex items-center justify-center">
                  <div class="text-center">
                    <div class="text-3xl font-bold text-gray-900">100%</div>
                    <div class="text-sm text-gray-600">Total</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4 mt-6">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-primary-500"></div>
              <span class="text-sm text-gray-600">Direct: 45%</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-purple-500"></div>
              <span class="text-sm text-gray-600">Search: 30%</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-pink-500"></div>
              <span class="text-sm text-gray-600">Social: 15%</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span class="text-sm text-gray-600">Other: 10%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Line Chart (Dummy) -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h3 class="text-lg font-semibold text-gray-900 mb-6">User Growth Trend</h3>
        <div class="relative h-48">
          <!-- Grid lines -->
          <div class="absolute inset-0 flex flex-col justify-between">
            @for (line of [0,1,2,3,4]; track line) {
              <div class="border-t border-gray-200"></div>
            }
          </div>
          <!-- Line chart path (SVG path simulation with divs) -->
          <svg class="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke="#3b82f6"
              stroke-width="0.5"
              points="0,40 20,35 40,25 60,30 80,15 100,10"
            />
            <polyline
              fill="url(#gradient)"
              stroke="none"
              points="0,40 20,35 40,25 60,30 80,15 100,10 100,50 0,50"
              opacity="0.2"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div class="flex justify-between mt-4 text-xs text-gray-600">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </div>

      <!-- Recent Activity Table -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 class="text-lg font-semibold text-gray-900">Recent Activity</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm text-gray-900">User Login</td>
                <td class="px-6 py-4 text-sm text-gray-600">john.doe@example.com</td>
                <td class="px-6 py-4"><span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Success</span></td>
                <td class="px-6 py-4 text-sm text-gray-600">2 minutes ago</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm text-gray-900">Task Completed</td>
                <td class="px-6 py-4 text-sm text-gray-600">jane.smith@example.com</td>
                <td class="px-6 py-4"><span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">Success</span></td>
                <td class="px-6 py-4 text-sm text-gray-600">15 minutes ago</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm text-gray-900">Workflow Started</td>
                <td class="px-6 py-4 text-sm text-gray-600">mike.johnson@example.com</td>
                <td class="px-6 py-4"><span class="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">In Progress</span></td>
                <td class="px-6 py-4 text-sm text-gray-600">1 hour ago</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 text-sm text-gray-900">API Request Failed</td>
                <td class="px-6 py-4 text-sm text-gray-600">system@example.com</td>
                <td class="px-6 py-4"><span class="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">Failed</span></td>
                <td class="px-6 py-4 text-sm text-gray-600">2 hours ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- MFE Info -->
      <div class="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
        <div class="flex items-start">
          <svg class="w-5 h-5 text-green-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
          <div>
            <p class="text-sm font-medium text-green-900">Analytics Dashboard MFE</p>
            <p class="text-sm text-green-700 mt-1">This is a standalone micro-frontend for analytics and reporting. Running on <strong>http://localhost:4203</strong></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class AnalyticsComponent {}
