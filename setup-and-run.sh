#!/bin/bash

echo "========================================"
echo "  EduFlow LMS - Setup and Run Script"
echo "========================================"

# Get the directory where this script lives
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "Step 1: Database Setup"
echo "----------------------------------------"
echo "Make sure MySQL is running, then create the database:"
echo ""
echo "  mysql -u root -p"
echo "  CREATE DATABASE lms;"
echo "  EXIT;"
echo ""
read -p "Press Enter once the database is ready..."

echo ""
echo "Step 2: Starting Backend (Spring Boot)..."
echo "----------------------------------------"

if [[ "$OSTYPE" == "darwin"* ]]; then
    osascript -e "tell application \"Terminal\" to do script \"cd '$SCRIPT_DIR/backend' && echo '[Backend] Starting Spring Boot...' && mvn spring-boot:run\""
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    gnome-terminal -- bash -c "cd '$SCRIPT_DIR/backend' && echo '[Backend] Starting Spring Boot...' && mvn spring-boot:run; exec bash"
else
    echo "Please open a new terminal and run:"
    echo "  cd backend && mvn spring-boot:run"
fi

echo ""
echo "Waiting 30 seconds for backend to start..."
sleep 30

echo ""
echo "Step 3: Starting Frontend (React)..."
echo "----------------------------------------"

if [[ "$OSTYPE" == "darwin"* ]]; then
    osascript -e "tell application \"Terminal\" to do script \"cd '$SCRIPT_DIR/frontend' && echo '[Frontend] Installing dependencies...' && npm install && echo '[Frontend] Starting React app...' && npm start\""
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    gnome-terminal -- bash -c "cd '$SCRIPT_DIR/frontend' && echo '[Frontend] Installing dependencies...' && npm install && echo '[Frontend] Starting React app...' && npm start; exec bash"
else
    echo "Please open a new terminal and run:"
    echo "  cd frontend && npm install && npm start"
fi

echo ""
echo "========================================"
echo "  EduFlow LMS is starting up!"
echo "========================================"
echo ""
echo "  Backend  : http://localhost:8080"
echo "  Frontend : http://localhost:3000"
echo ""
echo "  Demo Accounts:"
echo "  Student  : student@lms.com  / student123"
echo "  Teacher  : teacher@lms.com  / teacher123"
echo "  Admin    : admin@lms.com    / admin123"
echo ""
echo "Wait for 'Started LmsBackendApplication' before using the app."
echo ""
read -n 1 -p "Press any key to exit..."
echo ""
