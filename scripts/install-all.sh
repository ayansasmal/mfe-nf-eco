#!/bin/bash

# Install All Projects Script
# Runs npm install in all project directories

set -e

echo "📦 Installing dependencies for all projects..."
echo ""

projects=("manifest-service" "mfe-shell" "mfe-task-management" "mfe-workflow" "mfe-analytics")

for project in "${projects[@]}"; do
    if [ -d "$project" ]; then
        echo "Installing $project..."
        cd "$project"
        npm install
        cd ..
        echo "✅ $project dependencies installed"
    else
        echo "⚠️  $project directory not found"
    fi
    echo ""
done

echo "🎉 All dependencies installed successfully!"
echo ""
echo "Next steps:"
echo "  - Run 'npm start' to start all services"
echo "  - Or run './scripts/start-all.sh' to start with better logging"
