@echo off
REM BGita - Simple Server Starter Script for Windows

echo.
echo 🕉️  Starting BGita - Daily Gita Reflection Server 🕉️
echo.

REM Check if Python 3 is available
where python3 >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ Python 3 found. Starting server on port 8000...
    echo → Open browser: http://localhost:8000
    echo → Press Ctrl+C to stop server
    echo.
    python3 -m http.server 8000 --directory .
    goto :end
)

REM Check if Python is available
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ Python found. Starting server on port 8000...
    echo → Open browser: http://localhost:8000
    echo → Press Ctrl+C to stop server
    echo.
    python -m http.server 8000 --directory .
    goto :end
)

REM Check if Node.js is available
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ Node.js found. Starting server with npx http-server...
    echo → Open the provided URL in your browser
    echo → Press Ctrl+C to stop server
    echo.
    npx http-server
    goto :end
)

REM If nothing found
echo ✗ No suitable server found.
echo.
echo Please install one of the following:
echo   - Python: https://www.python.org/downloads/
echo   - Node.js: https://nodejs.org/
echo.
echo Or manually open index.html in your browser
echo.
pause

:end
