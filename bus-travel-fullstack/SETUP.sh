#!/bin/bash

# Bus Travel Application - Quick Setup Script
# This script helps you setup both backend and frontend quickly

echo "🚌 Bus Travel Application - Setup Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js found: $(node --version)${NC}"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd bus-travel-backend

if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Please create one based on .env.example${NC}"
fi

echo "Installing backend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Backend dependencies installed!${NC}"
else
    echo -e "${RED}❌ Backend installation failed!${NC}"
    exit 1
fi

cd ..
echo ""

# Setup Frontend
echo "🎨 Setting up Frontend..."
cd bus-travel-frontend

echo "Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Frontend dependencies installed!${NC}"
else
    echo -e "${RED}❌ Frontend installation failed!${NC}"
    exit 1
fi

cd ..
echo ""

# Final Instructions
echo "=========================================="
echo -e "${GREEN}🎉 Setup Complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Update bus-travel-backend/.env with your MongoDB URI"
echo "2. Open Terminal 1: cd bus-travel-backend && npm run dev"
echo "3. Open Terminal 2: cd bus-travel-frontend && npm run dev"
echo "4. Open browser: http://localhost:3000"
echo ""
echo -e "${GREEN}Happy Coding! 🚀${NC}"
