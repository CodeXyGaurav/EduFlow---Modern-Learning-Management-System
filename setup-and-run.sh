#!/bin/bash

echo "========================================"
echo "Java Full Stack LMS Setup and Run Script"
echo "========================================"

echo ""
echo "Step 1: Setting up MySQL Database..."
echo "Please ensure MySQL is running and execute:"
echo "CREATE DATABASE lms;"
echo ""
read -p "Press Enter after creating the database..."

echo ""
echo "Step 2: Starting Backend (Spring Boot)..."
echo "Opening new terminal for backend..."

# For macOS/Linux - open new terminal tabs
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    osascript -e 'tell application "Terminal" to do script "cd '$(pwd)'/lms-backend && echo \"Starting Spring Boot Backend...\" && mvn spring-boot:run"'
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    gnome-terminal -- bash -c "cd $(pwd)/lms-backend && echo 'Starting Spring Boot Backend...' && mvn spring-boot:run; exec bash"
fi

echo ""
echo "Waiting 30 seconds for backend to start..."
sleep 30

echo ""
echo "Step 3: Starting Frontend (React)..."
echo "Opening new terminal for frontend..."

if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    osascript -e 'tell application "Terminal" to do script "cd '$(pwd)'/lms-frontend && echo \"Installing dependencies...\" && npm install && echo \"Starting React Frontend...\" && npm start"'
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    gnome-terminal -- bash -c "cd $(pwd)/lms-frontend && echo 'Installing dependencies...' && npm install && echo 'Starting React Frontend...' && npm start; exec bash"
fi

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Backend: http://localhost:8080"
echo "Frontend: http://localhost:3000"
echo ""
echo "Demo Accounts:"
echo "Student: student@lms.com / student123"
echo "Teacher: teacher@lms.com / teacher123"
echo "Admin: admin@lms.com / admin123"
echo ""
echo "Press any key to exit..."
read -n 1