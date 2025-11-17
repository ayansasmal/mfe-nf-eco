# Scripts Reference Card

Quick reference for all available management scripts.

## 🚀 Quick Commands

```bash
# Complete fresh start (one command)
npm run fresh-start

# Just start all services
npm start

# Clean everything
npm run clean
```

## 📦 NPM Scripts

All commands run from **root directory** (`mfe-mf-eco-system/`)

### Cleaning

| Command | Description |
|---------|-------------|
| `npm run clean` | Clean all projects |
| `npm run clean:shell` | Clean shell only |
| `npm run clean:manifest` | Clean manifest service only |
| `npm run clean:task` | Clean task MFE only |
| `npm run clean:workflow` | Clean workflow MFE only |
| `npm run clean:analytics` | Clean analytics MFE only |

**What gets cleaned**: `node_modules/`, `package-lock.json`, `dist/`, `.angular/`

### Installation

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install all project dependencies |
| `npm run install:shell` | Install shell dependencies |
| `npm run install:manifest` | Install manifest dependencies |
| `npm run install:task` | Install task MFE dependencies |
| `npm run install:workflow` | Install workflow MFE dependencies |
| `npm run install:analytics` | Install analytics MFE dependencies |

### Building

| Command | Description |
|---------|-------------|
| `npm run build` | Build all projects (production) |
| `npm run build:shell` | Build shell only |
| `npm run build:manifest` | Build manifest service only |
| `npm run build:task` | Build task MFE only |
| `npm run build:workflow` | Build workflow MFE only |
| `npm run build:analytics` | Build analytics MFE only |

**Output**: `dist/` folder in each project

### Running (Development)

| Command | Description |
|---------|-------------|
| `npm start` | Start all services concurrently ⭐ |
| `npm run dev` | Alias for `npm start` |
| `npm run start:manifest` | Start manifest service only |
| `npm run start:shell` | Start shell only |
| `npm run start:task` | Start task MFE only |
| `npm run start:workflow` | Start workflow MFE only |
| `npm run start:analytics` | Start analytics MFE only |

**Ports**:
- Manifest: 3000
- Shell: 4200
- Task: 4201
- Workflow: 4202
- Analytics: 4203

### Convenience

| Command | Description |
|---------|-------------|
| `npm run setup` | Clean + install all |
| `npm run fresh-start` | Clean + install + start all ⭐ |

## 🐚 Shell Scripts

All scripts run from **root directory** (`mfe-mf-eco-system/`)

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Clean** | `./scripts/clean-all.sh` | Remove node_modules, package-lock.json, dist |
| **Install** | `./scripts/install-all.sh` | Install dependencies for all projects |
| **Build** | `./scripts/build-all.sh` | Build all projects for production |
| **Start** | `./scripts/start-all.sh` | Start all services with logging ⭐ |
| **Setup** | `./scripts/setup.sh` | Interactive setup wizard |

### Script Features

**clean-all.sh**:
- Removes `node_modules/`
- Removes `package-lock.json`
- Removes `dist/`
- Removes `.angular/`

**install-all.sh**:
- Installs manifest service first
- Then installs shell
- Then all MFEs in parallel
- Shows progress for each

**build-all.sh**:
- Builds in correct order
- Shows build output for each
- Lists all output directories

**start-all.sh**:
- Starts all services in background
- Writes logs to `logs/` directory
- Shows all service URLs
- Press `Ctrl+C` to stop all
- **Log files**:
  - `logs/manifest.log`
  - `logs/shell.log`
  - `logs/task.log`
  - `logs/workflow.log`
  - `logs/analytics.log`

**setup.sh**:
- Interactive script
- Cleans all projects
- Installs dependencies
- Optionally builds
- Prompts for confirmation

## 🎯 Common Workflows

### First Time Setup

```bash
# Option 1: Using npm (recommended)
npm install              # Install concurrently
npm run fresh-start      # Clean, install, and start

# Option 2: Using shell scripts
./scripts/setup.sh       # Interactive setup
./scripts/start-all.sh   # Start all services
```

### Daily Development

```bash
# Start all services
npm start

# Or with logs
./scripts/start-all.sh
```

### After Pulling Changes

```bash
# Reinstall dependencies (if package.json changed)
npm run install:all

# Or clean and reinstall
npm run setup
```

### Before Committing

```bash
# Build to check for errors
npm run build

# Or test specific project
npm run build:shell
```

### Troubleshooting

```bash
# Clean everything and start fresh
npm run fresh-start

# Or step by step
npm run clean
npm run install:all
npm start
```

### Working on Single Project

```bash
# Only start what you need
npm run start:shell      # Shell only
npm run start:manifest   # Manifest only
npm run start:task       # Task MFE only
```

### Production Build

```bash
# Build all for production
npm run build

# Outputs to:
# - manifest-service/dist/
# - mfe-shell/dist/
# - mfe-task-management/dist/
# - mfe-workflow/dist/
# - mfe-analytics/dist/
```

## 🔍 Checking What's Running

```bash
# Check manifest service
curl http://localhost:3000/health

# Check manifest API
curl http://localhost:3000/api/manifest/develop

# Open shell in browser
open http://localhost:4200  # macOS
xdg-open http://localhost:4200  # Linux
start http://localhost:4200  # Windows
```

## 🛑 Stopping Services

### When using npm start
Press `Ctrl+C` once (concurrently handles cleanup)

### When using start-all.sh
Press `Ctrl+C` once (script handles cleanup)

### When running manually
Press `Ctrl+C` in each terminal window

### Force kill (if needed)

```bash
# Kill by port
lsof -ti:3000 | xargs kill -9  # Manifest
lsof -ti:4200 | xargs kill -9  # Shell
lsof -ti:4201 | xargs kill -9  # Task
lsof -ti:4202 | xargs kill -9  # Workflow
lsof -ti:4203 | xargs kill -9  # Analytics

# Or kill all node processes (DANGER!)
killall node
```

## 📊 Script Comparison

| Feature | npm scripts | shell scripts |
|---------|-------------|---------------|
| **Parallelization** | ✅ (concurrently) | ✅ (background jobs) |
| **Logging** | Console only | ✅ Separate log files |
| **Cross-platform** | ✅ (npm everywhere) | ❌ (Unix/Mac only) |
| **Output** | Interleaved | ✅ Separate files |
| **Ease of use** | ✅ Simple | Moderate |
| **Customization** | Limited | ✅ Easy to modify |

**Recommendation**: Use `npm start` for quick development, use `./scripts/start-all.sh` when you need to review logs separately.

## 💡 Tips

1. **First time?** Run `npm run fresh-start`
2. **Daily dev?** Just run `npm start`
3. **Need logs?** Use `./scripts/start-all.sh`
4. **Something broken?** Try `npm run clean && npm run install:all`
5. **Port conflicts?** See force kill commands above
6. **Single project?** Use individual `npm run start:*` commands

## 📝 Notes

- All npm scripts run from root directory
- All shell scripts run from root directory
- Shell scripts require Unix/Mac (bash)
- Logs directory created automatically by `start-all.sh`
- `node_modules` excluded from git (see `.gitignore`)

---

**Quick Help**: Run `npm run` to see all available scripts
