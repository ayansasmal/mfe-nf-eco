import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Workflow {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'draft' | 'archived';
  steps: number;
  lastModified: string;
}

@Component({
  selector: 'app-workflow',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8 max-w-7xl">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Workflow Builder</h1>
            <p class="text-gray-600">Create and manage complex workflows</p>
          </div>
          <button class="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm">
            <svg class="w-5 h-5 inline-block mr-2 -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
            </svg>
            Create Workflow
          </button>
        </div>
      </div>

      <!-- Workflow Canvas (Dummy) -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        <div class="text-center mb-6">
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Workflow Canvas</h2>
          <p class="text-gray-600">Drag and drop workflow steps to build your automation</p>
        </div>

        <!-- Dummy Flowchart -->
        <div class="flex items-center justify-center gap-4 py-8">
          <!-- Start Node -->
          <div class="flex flex-col items-center">
            <div class="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
              <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
              </svg>
            </div>
            <span class="mt-2 text-sm font-medium text-gray-700">Start</span>
          </div>

          <!-- Arrow -->
          <svg class="w-12 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>

          <!-- Process Node -->
          <div class="flex flex-col items-center">
            <div class="w-32 h-24 bg-primary-500 rounded-lg flex items-center justify-center shadow-lg">
              <div class="text-center text-white">
                <svg class="w-8 h-8 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"/>
                </svg>
                <span class="text-xs font-medium">Process Data</span>
              </div>
            </div>
            <span class="mt-2 text-sm font-medium text-gray-700">Step 1</span>
          </div>

          <!-- Arrow -->
          <svg class="w-12 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>

          <!-- Decision Node -->
          <div class="flex flex-col items-center">
            <div class="w-32 h-32 bg-yellow-500 transform rotate-45 flex items-center justify-center shadow-lg">
              <div class="-rotate-45 text-center text-white">
                <svg class="w-8 h-8 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"/>
                </svg>
                <span class="text-xs font-medium">Condition</span>
              </div>
            </div>
            <span class="mt-4 text-sm font-medium text-gray-700">Decision</span>
          </div>

          <!-- Arrow -->
          <svg class="w-12 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>

          <!-- End Node -->
          <div class="flex flex-col items-center">
            <div class="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
              <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clip-rule="evenodd"/>
              </svg>
            </div>
            <span class="mt-2 text-sm font-medium text-gray-700">End</span>
          </div>
        </div>
      </div>

      <!-- Workflows List -->
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <!-- Active Workflows -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">My Workflows</h3>
          <div class="space-y-3">
            @for (workflow of workflows; track workflow.id) {
              <div class="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-sm transition-all cursor-pointer">
                <div class="flex items-start justify-between mb-2">
                  <div class="flex-1">
                    <h4 class="font-medium text-gray-900">{{ workflow.name }}</h4>
                    <p class="text-sm text-gray-600 mt-1">{{ workflow.description }}</p>
                  </div>
                  <span
                    class="px-2 py-1 text-xs font-medium rounded-full"
                    [class]="getStatusClass(workflow.status)"
                  >
                    {{ workflow.status }}
                  </span>
                </div>
                <div class="flex items-center justify-between text-sm text-gray-500 mt-3">
                  <span>{{ workflow.steps }} steps</span>
                  <span>Modified {{ workflow.lastModified }}</span>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Available Templates -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Workflow Templates</h3>
          <div class="space-y-3">
            @for (template of templates; track template.id) {
              <div class="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-sm transition-all cursor-pointer">
                <div class="flex items-start gap-3">
                  <div class="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z"/>
                      <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900">{{ template.name }}</h4>
                    <p class="text-sm text-gray-600 mt-1">{{ template.description }}</p>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- MFE Info -->
      <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div class="flex items-start">
          <svg class="w-5 h-5 text-purple-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
          <div>
            <p class="text-sm font-medium text-purple-900">Workflow Builder MFE</p>
            <p class="text-sm text-purple-700 mt-1">This is a standalone micro-frontend for workflow automation. Running on <strong>http://localhost:4202</strong></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class WorkflowComponent {
  workflows: Workflow[] = [
    {
      id: 1,
      name: 'User Onboarding Flow',
      description: 'Automated user registration and welcome email sequence',
      status: 'active',
      steps: 5,
      lastModified: '2 days ago',
    },
    {
      id: 2,
      name: 'Invoice Processing',
      description: 'Extract data from invoices and update accounting system',
      status: 'active',
      steps: 8,
      lastModified: '5 days ago',
    },
    {
      id: 3,
      name: 'Customer Support Triage',
      description: 'Categorize and route support tickets to appropriate teams',
      status: 'draft',
      steps: 3,
      lastModified: '1 week ago',
    },
  ];

  templates = [
    {
      id: 1,
      name: 'Data Sync Workflow',
      description: 'Synchronize data between multiple systems',
    },
    {
      id: 2,
      name: 'Approval Pipeline',
      description: 'Multi-stage approval process with notifications',
    },
    {
      id: 3,
      name: 'Reporting Automation',
      description: 'Generate and distribute scheduled reports',
    },
  ];

  getStatusClass(status: Workflow['status']): string {
    const classes = {
      active: 'bg-green-100 text-green-700',
      draft: 'bg-gray-100 text-gray-700',
      archived: 'bg-red-100 text-red-700',
    };
    return classes[status];
  }
}
