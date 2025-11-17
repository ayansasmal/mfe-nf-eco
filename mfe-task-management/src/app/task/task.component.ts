import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8 max-w-7xl">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Task Management</h1>
            <p class="text-gray-600">Manage and track your tasks efficiently</p>
          </div>
          <button class="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm">
            <svg class="w-5 h-5 inline-block mr-2 -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
            </svg>
            Add Task
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 font-medium">Total Tasks</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ tasks.length }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 font-medium">In Progress</p>
              <p class="text-2xl font-bold text-orange-600 mt-1">{{ getTasksByStatus('in-progress').length }}</p>
            </div>
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 font-medium">Completed</p>
              <p class="text-2xl font-bold text-green-600 mt-1">{{ getTasksByStatus('completed').length }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 font-medium">Pending</p>
              <p class="text-2xl font-bold text-gray-600 mt-1">{{ getTasksByStatus('pending').length }}</p>
            </div>
            <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Task List -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 class="text-lg font-semibold text-gray-900">All Tasks</h2>
        </div>
        <div class="divide-y divide-gray-200">
          @for (task of tasks; track task.id) {
            <div class="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <div class="flex items-center gap-3 mb-2">
                    <h3 class="text-lg font-medium text-gray-900">{{ task.title }}</h3>
                    <span
                      class="px-2 py-1 text-xs font-medium rounded-full"
                      [class]="getStatusClass(task.status)"
                    >
                      {{ task.status }}
                    </span>
                    <span
                      class="px-2 py-1 text-xs font-medium rounded-full"
                      [class]="getPriorityClass(task.priority)"
                    >
                      {{ task.priority }}
                    </span>
                  </div>
                  <p class="text-gray-600 mb-2">{{ task.description }}</p>
                  <div class="flex items-center text-sm text-gray-500">
                    <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
                    </svg>
                    <span>{{ task.assignee }}</span>
                  </div>
                </div>
                <div class="flex gap-2">
                  <button class="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                    </svg>
                  </button>
                  <button class="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- MFE Info -->
      <div class="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div class="flex items-start">
          <svg class="w-5 h-5 text-blue-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
          <div>
            <p class="text-sm font-medium text-blue-900">Task Management MFE</p>
            <p class="text-sm text-blue-700 mt-1">This is a standalone micro-frontend loaded dynamically via Native Federation. Running on <strong>http://localhost:4201</strong></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class TaskComponent {
  tasks: Task[] = [
    {
      id: 1,
      title: 'Implement user authentication',
      description: 'Add OAuth 2.0 authentication flow with JWT tokens and refresh token rotation',
      status: 'in-progress',
      priority: 'high',
      assignee: 'John Doe',
    },
    {
      id: 2,
      title: 'Design database schema',
      description: 'Create ERD and define tables for user management, tasks, and audit logs',
      status: 'completed',
      priority: 'high',
      assignee: 'Jane Smith',
    },
    {
      id: 3,
      title: 'Write API documentation',
      description: 'Document all REST endpoints using OpenAPI 3.0 specification',
      status: 'pending',
      priority: 'medium',
      assignee: 'Mike Johnson',
    },
    {
      id: 4,
      title: 'Set up CI/CD pipeline',
      description: 'Configure automated testing, building, and deployment using GitHub Actions',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Sarah Williams',
    },
    {
      id: 5,
      title: 'Implement dark mode',
      description: 'Add theme toggle and dark mode styles across all components',
      status: 'pending',
      priority: 'low',
      assignee: 'Tom Brown',
    },
  ];

  getTasksByStatus(status: Task['status']): Task[] {
    return this.tasks.filter((task) => task.status === status);
  }

  getStatusClass(status: Task['status']): string {
    const classes = {
      pending: 'bg-gray-100 text-gray-700',
      'in-progress': 'bg-orange-100 text-orange-700',
      completed: 'bg-green-100 text-green-700',
    };
    return classes[status];
  }

  getPriorityClass(priority: Task['priority']): string {
    const classes = {
      low: 'bg-blue-100 text-blue-700',
      medium: 'bg-yellow-100 text-yellow-700',
      high: 'bg-red-100 text-red-700',
    };
    return classes[priority];
  }
}
