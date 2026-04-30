@echo off
echo ========================================
echo   EduFlow LMS - Setup and Run Script
echo ========================================

echo.
echo Step 1: Database Setup
echo ----------------------------------------
echo Make sure MySQL is running, then create the database:
echo.
echo   mysql -u root -p
echo   CREATE DATABASE lms;
echo   EXIT;
echo.
pause

echo.
echo Step 2: Starting Backend (Spring Boot)...
echo ----------------------------------------
start cmd /k "cd /d "%~dp0backend" && echo [Backend] Starting Spring Boot... && mvn spring-boot:run"

echo.
echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak

echo.
echo Step 3: Starting Frontend (React)...
echo ----------------------------------------
start cmd /k "cd /d "%~dp0frontend" && echo [Frontend] Installing dependencies... && npm install && echo [Frontend] Starting React app... && npm start"

echo.
echo ========================================
echo   EduFlow LMS is starting up!
echo ========================================
echo.
echo   Backend  : http://localhost:8080
echo   Frontend : http://localhost:3000
echo.
echo   Demo Accounts:
echo   Student  : student@lms.com  / student123
echo   Teacher  : teacher@lms.com  / teacher123
echo   Admin    : admin@lms.com    / admin123
echo.
echo Both terminals will open automatically.
echo Wait for "Started LmsBackendApplication" before using the app.
echo.
pause
