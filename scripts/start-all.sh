#!/bin/bash

# Start All Services Script
# Starts all services in the background with proper logging

set -e

echo "🚀 Starting all services..."
echo ""
echo "This will start:"
echo "  - Manifest Service (port 3000)"
echo "  - Shell Application (port 4200)"
echo "  - Task Management MFE (port 4201)"
echo "  - Workflow Builder MFE (port 4202)"
echo "  - Analytics Dashboard MFE (port 4203)"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Create logs directory if it doesn't exist
mkdir -p logs

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping all services..."
    kill $(jobs -p) 2>/dev/null || true
    echo "✅ All services stopped"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start manifest service
echo "Starting manifest service..."
cd manifest-service
npm run dev > ../logs/manifest.log 2>&1 &
MANIFEST_PID=$!
cd ..
echo "✅ Manifest service started (PID: $MANIFEST_PID)"

# Wait a bit for manifest service to start
sleep 2

# Start shell
echo "Starting shell application..."
cd mfe-shell
npm run serve:dev > ../logs/shell.log 2>&1 &
SHELL_PID=$!
cd ..
echo "✅ Shell application started (PID: $SHELL_PID)"

# Start task management MFE
echo "Starting task management MFE..."
cd mfe-task-management
npm run serve:dev > ../logs/task.log 2>&1 &
TASK_PID=$!
cd ..
echo "✅ Task management MFE started (PID: $TASK_PID)"

# Start workflow builder MFE
echo "Starting workflow builder MFE..."
cd mfe-workflow
npm run serve:dev > ../logs/workflow.log 2>&1 &
WORKFLOW_PID=$!
cd ..
echo "✅ Workflow builder MFE started (PID: $WORKFLOW_PID)"

# Start analytics dashboard MFE
echo "Starting analytics dashboard MFE..."
cd mfe-analytics
npm run serve:dev > ../logs/analytics.log 2>&1 &
ANALYTICS_PID=$!
cd ..
echo "✅ Analytics dashboard MFE started (PID: $ANALYTICS_PID)"

echo ""
echo "🎉 All services started!"
echo ""
echo "URLs:"
echo "  🌐 Shell:          http://localhost:4200"
echo "  📊 Manifest API:   http://localhost:3000/api/manifest/develop"
echo "  📋 Task MFE:       http://localhost:4201"
echo "  ⚡ Workflow MFE:   http://localhost:4202"
echo "  📈 Analytics MFE:  http://localhost:4203"
echo ""
echo "Logs are being written to:"
echo "  - logs/manifest.log"
echo "  - logs/shell.log"
echo "  - logs/task.log"
echo "  - logs/workflow.log"
echo "  - logs/analytics.log"
echo ""
echo "Waiting for services... (Press Ctrl+C to stop)"
echo ""

# Wait for all background processes
wait
