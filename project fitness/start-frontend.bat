@echo off
echo ========================================
echo   Starting Frontend Server...
echo ========================================
echo.

cd frontend

if not exist "node_modules" (
    echo Installing dependencies (first time only)...
    echo This may take a few minutes...
    echo.
    call npm install
    echo.
    echo Dependencies installed!
    echo.
)

echo Starting Vite dev server...
echo.
echo ========================================
echo   Server will be at: http://localhost:3000
echo   Backend is at: http://localhost:8080
echo ========================================
echo.
echo Press Ctrl+C to stop the server
echo.
call npm run dev

