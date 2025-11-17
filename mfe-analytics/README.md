# Analytics Dashboard MFE

> Micro-frontend for analytics and metrics using Angular 19 + Native Federation

## Overview

The Analytics Dashboard MFE provides a comprehensive analytics interface with charts, metrics, and activity tracking. Demonstrates Native Federation with dummy data visualization for POC purposes.

## Technology Stack

- **Angular**: 19.2.0
- **Native Federation**: 20.1.6 (Remote MFE)
- **Tailwind CSS**: 3.4.17
- **TypeScript**: 5.7.2
- **Port**: 4203

## Installation

```bash
npm install
```

## Running

```bash
# Start on port 4203
npm start
```

The MFE will be available at **http://localhost:4203**

## Features (Dummy POC)

- ✅ 4 key metric cards with trends
- ✅ Bar chart (monthly activity)
- ✅ Donut chart (traffic sources)
- ✅ Line chart (user growth trend)
- ✅ Recent activity table
- ✅ Export Report button (no functionality)
- ✅ Refresh Data button (no functionality)
- ✅ Fully responsive Tailwind CSS layout

## Native Federation Configuration

```javascript
// federation.config.js
exposes: {
  './Module': './src/app/analytics/analytics.routes.ts',
}
```

## Integration with Shell

Manifest service configuration:

```json
{
  "name": "analytics-dashboard",
  "url": "http://localhost:4203",
  "route": "analytics",
  "displayName": "Analytics",
  "exposedModule": "./Module"
}
```

Access via shell: **http://localhost:4200/analytics**

## Dummy Content

**Key Metrics:**
- Total Users: 1,234 (+12.5%)
- Active Sessions: 567 (+8.2%)
- Pending Tasks: 89 (-3.1%)
- Revenue: $45.2K (+24.7%)

**Charts:**
- Monthly activity bar chart (Jan-Jun)
- Traffic sources donut chart (Direct 45%, Search 30%, Social 15%, Other 10%)
- User growth line chart

**Recent Activity:**
- 4 example activity entries with status badges
- Table with user, event, status, and timestamp

## License

POC for internal use
