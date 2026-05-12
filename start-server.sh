#!/bin/bash
# BGita - Simple Server Starter Script

echo "🕉️  Starting BGita - Daily Gita Reflection Server 🕉️"
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "✓ Python 3 found. Starting server on port 8000..."
    echo "→ Open browser: http://localhost:8000"
    echo "→ Press Ctrl+C to stop server"
    echo ""
    python3 -m http.server 8000 --directory .
elif command -v python &> /dev/null; then
    echo "✓ Python 2 found. Starting server on port 8000..."
    echo "→ Open browser: http://localhost:8000"
    echo "→ Press Ctrl+C to stop server"
    echo ""
    python -m SimpleHTTPServer 8000
elif command -v node &> /dev/null; then
    echo "✓ Node.js found. Starting server with npx http-server..."
    echo "→ Open the provided URL in your browser"
    echo "→ Press Ctrl+C to stop server"
    echo ""
    npx http-server
else
    echo "✗ No suitable server found."
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    echo ""
    echo "Or manually open index.html in your browser"
    exit 1
fi
