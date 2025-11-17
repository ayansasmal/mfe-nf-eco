# Workflow Builder MFE

> Micro-frontend for workflow automation using Angular 19 + Native Federation

## Overview

The Workflow Builder MFE provides a workflow automation interface with a visual workflow canvas and template library. Demonstrates Native Federation with dummy workflow data for POC purposes.

## Technology Stack

- **Angular**: 19.2.0
- **Native Federation**: 20.1.6 (Remote MFE)
- **Tailwind CSS**: 3.4.17
- **TypeScript**: 5.7.2
- **Port**: 4202

## Installation

```bash
npm install
```

## Running

```bash
# Start on port 4202
npm start
```

The MFE will be available at **http://localhost:4202**

## Features (Dummy POC)

- ✅ Visual workflow canvas with dummy flowchart
- ✅ 3 example workflows (active/draft status)
- ✅ 3 workflow templates
- ✅ Create Workflow button (no functionality)
- ✅ Status badges and workflow cards
- ✅ Responsive Tailwind CSS layout

## Native Federation Configuration

```javascript
// federation.config.js
exposes: {
  './Module': './src/app/workflow/workflow.routes.ts',
}
```

## Integration with Shell

Manifest service configuration:

```json
{
  "name": "workflow-builder",
  "url": "http://localhost:4202",
  "route": "workflows",
  "displayName": "Workflows",
  "exposedModule": "./Module"
}
```

Access via shell: **http://localhost:4200/workflows**

## Dummy Content

**Workflows:**
1. User Onboarding Flow (active, 5 steps)
2. Invoice Processing (active, 8 steps)
3. Customer Support Triage (draft, 3 steps)

**Templates:**
1. Data Sync Workflow
2. Approval Pipeline
3. Reporting Automation

**Visual Canvas:**
- Start → Process Data → Decision → End
- Dummy flowchart visualization

## License

POC for internal use
