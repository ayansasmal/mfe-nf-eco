#!/bin/bash

# Build All Projects Script
# Builds all projects for production

set -e

echo "🏗️  Building all projects..."
echo ""

# Build manifest service first
echo "Building manifest-service..."
cd manifest-service
npm run build
cd ..
echo "✅ manifest-service built"
echo ""

# Build shell
echo "Building mfe-shell..."
cd mfe-shell
npm run build
cd ..
echo "✅ mfe-shell built"
echo ""

# Build all MFEs
projects=("mfe-task-management" "mfe-workflow" "mfe-analytics")

for project in "${projects[@]}"; do
    if [ -d "$project" ]; then
        echo "Building $project..."
        cd "$project"
        npm run build
        cd ..
        echo "✅ $project built"
    else
        echo "⚠️  $project directory not found"
    fi
    echo ""
done

echo "🎉 All projects built successfully!"
echo ""
echo "Build outputs:"
echo "  - manifest-service/dist/"
echo "  - mfe-shell/dist/"
echo "  - mfe-task-management/dist/"
echo "  - mfe-workflow/dist/"
echo "  - mfe-analytics/dist/"
