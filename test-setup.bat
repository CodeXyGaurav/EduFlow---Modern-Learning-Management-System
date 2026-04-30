@echo off
echo ========================================
echo   EduFlow LMS - System Check
echo ========================================
echo.
echo Checking prerequisites...

echo.
echo [1/5] Checking Java (requires 17+)...
java -version 2>nul
if %errorlevel% neq 0 (
    echo  FAIL - Java not found. Install from: https://adoptium.net/
    set FAIL=1
) else (
    echo  PASS - Java is installed
)

echo.
echo [2/5] Checking Node.js (requires 16+)...
node --version 2>nul
if %errorlevel% neq 0 (
    echo  FAIL - Node.js not found. Install from: https://nodejs.org/
    set FAIL=1
) else (
    echo  PASS - Node.js is installed
)

echo.
echo [3/5] Checking Maven (requires 3.6+)...
mvn --version 2>nul
if %errorlevel% neq 0 (
    echo  FAIL - Maven not found. Install from: https://maven.apache.org/
    set FAIL=1
) else (
    echo  PASS - Maven is installed
)

echo.
echo [4/5] Checking MySQL...
mysql --version 2>nul
if %errorlevel% neq 0 (
    echo  WARN - MySQL not found in PATH (may still be installed as a service)
) else (
    echo  PASS - MySQL is available
)

echo.
echo [5/5] Checking port availability...
netstat -an | findstr ":8080 " > nul
if %errorlevel% equ 0 (
    echo  WARN - Port 8080 is already in use (backend port)
) else (
    echo  PASS - Port 8080 is available
)

netstat -an | findstr ":3000 " > nul
if %errorlevel% equ 0 (
    echo  WARN - Port 3000 is already in use (frontend port)
) else (
    echo  PASS - Port 3000 is available
)

echo.
echo ========================================
echo   System Check Complete
echo ========================================
echo.
if defined FAIL (
    echo  Some checks FAILED. Install missing prerequisites before continuing.
) else (
    echo  All checks passed! You can now run: setup-and-run.bat
)
echo.
echo  Backend runs from : backend\
echo  Frontend runs from: frontend\
echo.
pause
