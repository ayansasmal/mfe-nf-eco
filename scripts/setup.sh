#!/bin/bash

# Setup Script
# Complete setup: clean, install, and optionally build all projects

set -e

echo "🔧 Setting up MFE POC Ecosystem..."
echo ""

# Run clean
echo "Step 1: Cleaning all projects..."
./scripts/clean-all.sh
echo ""

# Run install
echo "Step 2: Installing dependencies..."
./scripts/install-all.sh
echo ""

# Ask if user wants to build
read -p "Do you want to build all projects now? (y/N) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Step 3: Building all projects..."
    ./scripts/build-all.sh
    echo ""
fi

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  - Run 'npm start' or './scripts/start-all.sh' to start all services"
echo "  - Open http://localhost:4200 in your browser"
echo ""
