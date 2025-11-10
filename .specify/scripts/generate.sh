#!/bin/bash
# Spec-Kit Generation Script
# This script generates specifications using the configured generators

set -e

echo "🔄 Generating specifications with Spec-Kit..."

# Load configuration
CONFIG_FILE=".specify/config.yaml"

if [ ! -f "$CONFIG_FILE" ]; then
    echo "❌ Configuration file not found: $CONFIG_FILE"
    exit 1
fi

# Generate OpenSpec (Backend)
echo "📡 Generating OpenSpec (Backend)..."
npm run openspec:generate

# Generate Spec-Kit (Frontend)
echo "⚛️  Generating Spec-Kit (Frontend)..."
npm run speckit:generate

# Generate unified SDD
echo "📄 Generating unified SDD..."
npm run sdd:generate

# Validate specifications
echo "✅ Validating specifications..."
npm run sdd:validate

echo "✅ All specifications generated successfully!"

