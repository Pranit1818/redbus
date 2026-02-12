@echo off
REM Bus Travel Application - Quick Setup Script for Windows
REM This script helps you setup both backend and frontend quickly

echo ========================================
echo Bus Travel Application - Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found
node --version
echo.

REM Setup Backend
echo ========================================
echo Setting up Backend...
echo ========================================
cd bus-travel-backend

if not exist ".env" (
    echo [WARNING] .env file not found!
    echo Please create .env file based on .env.example
)

echo Installing backend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Backend installation failed!
    pause
    exit /b 1
)

echo [OK] Backend dependencies installed!
cd ..
echo.

REM Setup Frontend
echo ========================================
echo Setting up Frontend...
echo ========================================
cd bus-travel-frontend

echo Installing frontend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Frontend installation failed!
    pause
    exit /b 1
)

echo [OK] Frontend dependencies installed!
cd ..
echo.

REM Final Instructions
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Update bus-travel-backend\.env with your MongoDB URI
echo 2. Open Command Prompt 1: cd bus-travel-backend ^&^& npm run dev
echo 3. Open Command Prompt 2: cd bus-travel-frontend ^&^& npm run dev
echo 4. Open browser: http://localhost:3000
echo.
echo Happy Coding!
echo.
pause
