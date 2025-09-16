@echo off
echo ========================================
echo Java Full Stack LMS Setup and Run Script
echo ========================================

echo.
echo Step 1: Setting up MySQL Database...
echo Please ensure MySQL is running and execute:
echo CREATE DATABASE lms;
echo.
pause

echo.
echo Step 2: Starting Backend (Spring Boot)...
echo Opening new terminal for backend...
start cmd /k "cd lms-backend && echo Starting Spring Boot Backend... && mvn spring-boot:run"

echo.
echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak

echo.
echo Step 3: Starting Frontend (React)...
echo Opening new terminal for frontend...
start cmd /k "cd lms-frontend && echo Installing dependencies... && npm install && echo Starting React Frontend... && npm start"

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Demo Accounts:
echo Student: student@lms.com / student123
echo Teacher: teacher@lms.com / teacher123
echo Admin: admin@lms.com / admin123
echo.
echo Press any key to exit...
pause