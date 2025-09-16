@echo off
echo ========================================
echo EduFlow LMS - System Check
echo ========================================

echo.
echo Checking prerequisites...

echo.
echo 1. Checking Java version...
java -version
if %errorlevel% neq 0 (
    echo ❌ Java not found! Please install Java 17 or higher.
    pause
    exit /b 1
) else (
    echo ✅ Java is installed
)

echo.
echo 2. Checking Node.js version...
node --version
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js 16 or higher.
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed
)

echo.
echo 3. Checking Maven...
mvn --version
if %errorlevel% neq 0 (
    echo ❌ Maven not found! Please install Maven 3.6 or higher.
    pause
    exit /b 1
) else (
    echo ✅ Maven is installed
)

echo.
echo 4. Checking MySQL connection...
mysql --version
if %errorlevel% neq 0 (
    echo ⚠️ MySQL command not found in PATH, but it might still be installed
) else (
    echo ✅ MySQL is available
)

echo.
echo 5. Checking if ports are available...
netstat -an | findstr :8080 > nul
if %errorlevel% equ 0 (
    echo ⚠️ Port 8080 is already in use
) else (
    echo ✅ Port 8080 is available
)

netstat -an | findstr :3000 > nul
if %errorlevel% equ 0 (
    echo ⚠️ Port 3000 is already in use
) else (
    echo ✅ Port 3000 is available
)

echo.
echo ========================================
echo System Check Complete!
echo ========================================
echo.
echo If all checks passed, you can run:
echo   setup-and-run.bat
echo.
echo If there are issues, please install the missing prerequisites.
echo.
pause