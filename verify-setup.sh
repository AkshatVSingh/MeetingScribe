#!/bin/bash

echo "🔍 MeetingScribe Setup Verification"
echo "===================================="
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found - Please install from https://nodejs.org"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "✅ npm installed: $NPM_VERSION"
else
    echo "❌ npm not found"
    exit 1
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🧪 Testing build..."
npm run build > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    rm -rf dist
else
    echo "❌ Build failed - Check for errors above"
    exit 1
fi

echo ""
echo "═══════════════════════════════════════════════"
echo "  ✅ ALL CHECKS PASSED!"
echo "═══════════════════════════════════════════════"
echo ""
echo "Ready to start:"
echo "  npm run dev"
echo ""
echo "Your app will open at http://localhost:5173"
echo ""
