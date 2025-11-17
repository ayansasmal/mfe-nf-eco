# Task Management MFE

> Micro-frontend for task management using Angular 19 + Native Federation

## Overview

The Task Management MFE provides a standalone task management interface that can be dynamically loaded into the shell application. It demonstrates:
- Native Federation remote configuration
- Tailwind CSS styling
- Dummy task data for POC
- Standalone Angular components

## Technology Stack

- **Angular**: 19.2.0
- **Native Federation**: 20.1.6 (Remote MFE)
- **Tailwind CSS**: 3.4.17
- **TypeScript**: 5.7.2
- **Port**: 4201

## Installation

```bash
npm install
```

## Running

```bash
# Start on port 4201
npm start
```

The MFE will be available at **http://localhost:4201**

## Features (Dummy POC)

- ✅ Task list with 5 dummy tasks
- ✅ Status badges (pending, in-progress, completed)
- ✅ Priority indicators (low, medium, high)
- ✅ Statistics cards
- ✅ Add Task button (no functionality)
- ✅ Edit/Delete buttons (no functionality)
- ✅ Responsive Tailwind CSS layout

## Native Federation Configuration

This MFE exposes its routes via Native Federation:

```javascript
// federation.config.js
exposes: {
  './Module': './src/app/task/task.routes.ts',
}
```

The shell can load this MFE dynamically at runtime.

## Integration with Shell

The manifest service registers this MFE:

```json
{
  "name": "task-management",
  "url": "http://localhost:4201",
  "route": "tasks",
  "displayName": "Tasks",
  "exposedModule": "./Module"
}
```

Access via shell: **http://localhost:4200/tasks**

## Testing Standalone

You can run and test this MFE independently:

```bash
npm start
# Open http://localhost:4201
```

## Building

```bash
npm run build
# Output: dist/mfe-task-management/
```

## Project Structure

```
mfe-task-management/
├── src/
│   ├── app/
│   │   ├── task/
│   │   │   ├── task.component.ts    # Main task component
│   │   │   └── task.routes.ts       # Exposed routes
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── styles.scss                  # Tailwind imports
│   ├── main.ts                      # Federation init
│   ├── bootstrap.ts                 # Angular bootstrap
│   └── index.html
├── federation.config.js             # Native Federation (remote)
├── tailwind.config.js
├── angular.json
└── package.json
```

## Dummy Data

The component includes 5 hardcoded tasks:
1. Implement user authentication (in-progress, high)
2. Design database schema (completed, high)
3. Write API documentation (pending, medium)
4. Set up CI/CD pipeline (in-progress, high)
5. Implement dark mode (pending, low)

## Next Steps (For Real Implementation)

- Replace dummy data with API calls
- Add task creation form
- Implement edit functionality
- Add delete confirmation
- Add filters and search
- Implement pagination
- Add task assignment workflow

## License

POC for internal use
