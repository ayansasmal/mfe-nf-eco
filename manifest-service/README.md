# Manifest Service

> Central registry service for micro-frontend configurations using Fastify

## Overview

The Manifest Service is a simple REST API that provides centralized configuration for all micro-frontends (MFEs). It serves as the source of truth for:
- Which MFEs are available
- Where each MFE is hosted (URL)
- What routes each MFE handles
- Display names for navigation

## Technology Stack

- **Fastify**: 5.2.0 (High-performance Node.js web framework)
- **TypeScript**: 5.7.2
- **Node.js**: 22.20.0 LTS
- **@fastify/cors**: 10.0.1 (CORS support)

## Prerequisites

```bash
Node.js: v22.20.0 or higher
npm: v10.0.0 or higher
```

## Installation

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build
```

## Running the Service

### Development Mode (with hot reload)
```bash
npm run dev
```

### Production Mode
```bash
# Build first
npm run build

# Start
npm start
```

The service will start on **http://localhost:3000**

## API Endpoints

### Health Check
```
GET /health
```

**Response**:
```json
{
  "status": "ok",
  "timestamp": "2025-01-18T10:30:00.000Z"
}
```

---

### Get All MFEs
```
GET /api/mfes
```

**Response**:
```json
{
  "count": 3,
  "mfes": [
    {
      "name": "task-management",
      "displayName": "Tasks",
      "route": "tasks",
      "url": "http://localhost:4201"
    },
    {
      "name": "workflow-builder",
      "displayName": "Workflows",
      "route": "workflows",
      "url": "http://localhost:4202"
    },
    {
      "name": "analytics-dashboard",
      "displayName": "Analytics",
      "route": "analytics",
      "url": "http://localhost:4203"
    }
  ]
}
```

---

### Get Manifest for Environment
```
GET /api/manifest/:env
```

**Parameters**:
- `env`: Environment name (e.g., `develop`, `staging`, `prod`)

**Example**:
```
GET /api/manifest/develop
```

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

**Error Response (404)**:
```json
{
  "error": "Manifest not found",
  "message": "No manifest configured for environment: staging",
  "availableEnvironments": ["develop"]
}
```

---

### Get Single MFE Configuration
```
GET /api/mfe/:name
```

**Parameters**:
- `name`: MFE name (e.g., `task-management`)

**Example**:
```
GET /api/mfe/task-management
```

**Response**:
```json
{
  "name": "task-management",
  "url": "http://localhost:4201",
  "route": "tasks",
  "displayName": "Tasks",
  "exposedModule": "./Module"
}
```

**Error Response (404)**:
```json
{
  "error": "MFE not found",
  "message": "No MFE found with name: unknown-mfe",
  "availableMFEs": ["task-management", "workflow-builder", "analytics-dashboard"]
}
```

## Project Structure

```
manifest-service/
├── src/
│   └── index.ts              # Main Fastify server
├── manifests/
│   └── develop.json          # Development environment manifest
├── dist/                     # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

### Environment Variables

```bash
# Port (default: 3000)
PORT=3000

# Host (default: 0.0.0.0)
HOST=0.0.0.0
```

### Adding a New MFE

To add a new MFE to the manifest:

1. **Edit** `manifests/develop.json`
2. **Add** the new MFE configuration:
```json
{
  "mfes": [
    // ... existing MFEs
    {
      "name": "new-mfe",
      "url": "http://localhost:4204",
      "route": "new-feature",
      "displayName": "New Feature",
      "exposedModule": "./Module"
    }
  ]
}
```
3. **Restart** the manifest service
4. **Shell will auto-discover** the new MFE on next load

### Creating a New Environment

To add a new environment (e.g., `staging`):

1. **Create** `manifests/staging.json`
2. **Copy** the structure from `develop.json`
3. **Update URLs** to point to staging servers:
```json
{
  "mfes": [
    {
      "name": "task-management",
      "url": "https://staging-cdn.example.com/task-management",
      "route": "tasks",
      "displayName": "Tasks",
      "exposedModule": "./Module"
    }
  ]
}
```
4. **Access** via `/api/manifest/staging`

## Manifest File Schema

```typescript
interface MFEConfig {
  name: string;              // Unique identifier for the MFE
  url: string;               // Base URL where MFE is hosted
  route: string;             // Route path in shell (e.g., "tasks")
  displayName: string;       // Display name for navigation
  exposedModule?: string;    // Module name exposed by MFE (default: "./Module")
}

interface ManifestResponse {
  mfes: MFEConfig[];
}
```

## Development

### Hot Reload

```bash
npm run dev
```

Uses `tsx watch` for TypeScript hot reload. Any changes to `src/` will automatically restart the server.

### Building

```bash
npm run build
```

Compiles TypeScript to JavaScript in `dist/` directory.

### Cleaning

```bash
npm run clean
```

Removes the `dist/` directory.

## CORS Configuration

CORS is enabled for **all origins** in development:

```typescript
fastify.register(cors, {
  origin: '*', // Allow all origins
  credentials: true,
});
```

**For production**, restrict to specific origins:
```typescript
fastify.register(cors, {
  origin: [
    'https://app.example.com',
    'https://cdn.example.com'
  ],
  credentials: true,
});
```

## Error Handling

The service includes comprehensive error handling:

### Manifest Not Found
**Request**: `GET /api/manifest/unknown-env`
**Response (404)**:
```json
{
  "error": "Manifest not found",
  "message": "No manifest configured for environment: unknown-env",
  "availableEnvironments": ["develop"]
}
```

### MFE Not Found
**Request**: `GET /api/mfe/unknown-mfe`
**Response (404)**:
```json
{
  "error": "MFE not found",
  "message": "No MFE found with name: unknown-mfe",
  "availableMFEs": ["task-management", "workflow-builder", "analytics-dashboard"]
}
```

### Server Errors
**Response (500)**:
```json
{
  "error": "Failed to load manifest",
  "message": "Unexpected token in JSON at position 10"
}
```

## Logging

Fastify includes built-in logging with `pino-pretty` for development:

```
[10:30:00 Z] INFO: Fetching manifest for environment: develop
[10:30:00 Z] INFO: Manifest loaded successfully for develop:
    mfeCount: 3
    mfes: ["task-management", "workflow-builder", "analytics-dashboard"]
```

## Testing the Service

### Using curl

```bash
# Health check
curl http://localhost:3000/health

# Get all MFEs
curl http://localhost:3000/api/mfes

# Get manifest
curl http://localhost:3000/api/manifest/develop

# Get single MFE
curl http://localhost:3000/api/mfe/task-management
```

### Using Browser

Open in browser:
- http://localhost:3000/health
- http://localhost:3000/api/mfes
- http://localhost:3000/api/manifest/develop

## Production Deployment

### Build and Deploy

```bash
# Build
npm run build

# Deploy dist/ folder to server
# Start with PM2, Docker, or systemd
```

### Using PM2

```bash
# Install PM2
npm install -g pm2

# Start
pm2 start dist/index.js --name manifest-service

# Monitor
pm2 status
pm2 logs manifest-service
```

### Using Docker

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY dist/ ./dist/
COPY manifests/ ./manifests/

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

```bash
# Build image
docker build -t manifest-service .

# Run container
docker run -p 3000:3000 manifest-service
```

## Troubleshooting

### Port Already in Use

**Error**: `EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### CORS Errors in Browser

**Error**: `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solution**: CORS is already enabled. Ensure service is running and accessible.

### Manifest Not Loading

**Error**: `ENOENT: no such file or directory, open '.../manifests/develop.json'`

**Solution**: Ensure you've built the project and manifests folder exists:
```bash
npm run build
# manifests/ folder should be copied to dist/../manifests/
```

## Performance

- **Requests/sec**: ~70,000 (Fastify is very fast)
- **Response time**: < 10ms for manifest endpoints (file-based)
- **Memory**: ~50 MB
- **CPU**: Minimal (mostly I/O bound)

## Future Enhancements

For production use, consider:
- **Database**: Store manifests in DynamoDB or PostgreSQL
- **Caching**: Add Redis for frequently accessed manifests
- **Authentication**: Add API key or JWT validation
- **Versioning**: Support MFE versioning (v1, v2, etc.)
- **Hot Reload**: Watch manifest files and update without restart
- **Metrics**: Add Prometheus metrics
- **Health Checks**: Advanced health checks for MFE availability

## License

POC for internal use

## Support

For issues or questions:
- Check logs: `pm2 logs manifest-service` or `npm run dev`
- Verify manifest JSON syntax
- Ensure port 3000 is available
- Check CORS configuration for production
