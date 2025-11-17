#!/bin/bash

# Clean All Projects Script
# Removes node_modules, package-lock.json, and dist folders from all projects

set -e

echo "🧹 Cleaning all projects..."
echo ""

projects=("mfe-shell" "manifest-service" "mfe-task-management" "mfe-workflow" "mfe-analytics")

for project in "${projects[@]}"; do
    if [ -d "$project" ]; then
        echo "Cleaning $project..."
        cd "$project"
        rm -rf node_modules package-lock.json dist .angular
        cd ..
        echo "✅ $project cleaned"
    else
        echo "⚠️  $project directory not found"
    fi
    echo ""
done

echo "🎉 All projects cleaned successfully!"
