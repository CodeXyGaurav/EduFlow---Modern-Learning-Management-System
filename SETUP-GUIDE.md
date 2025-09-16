# 🚀 EduFlow LMS - Complete Setup Guide

## 📋 Pre-Setup Checklist

Before starting, ensure you have the following installed:

### Required Software
- ☕ **Java 17+** - [Download OpenJDK](https://adoptium.net/)
- 🟢 **Node.js 16+** - [Download Node.js](https://nodejs.org/)
- 🐬 **MySQL 8.0+** - [Download MySQL](https://dev.mysql.com/downloads/)
- 📦 **Maven 3.6+** - [Download Maven](https://maven.apache.org/download.cgi)

### Quick System Check
Run this command to verify your system:
```bash
# Windows
test-setup.bat

# Mac/Linux  
./test-setup.sh
```

## 🎯 Step-by-Step Setup

### Step 1: Database Setup

1. **Start MySQL Server**
   ```bash
   # Windows (if MySQL is in PATH)
   net start mysql
   
   # Mac (using Homebrew)
   brew services start mysql
   
   # Linux (Ubuntu/Debian)
   sudo systemctl start mysql
   ```

2. **Create Database**
   ```sql
   -- Connect to MySQL as root
   mysql -u root -p
   
   -- Create the database
   CREATE DATABASE lms;
   
   -- Verify database creation
   SHOW DATABASES;
   
   -- Exit MySQL
   EXIT;
   ```

### Step 2: Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd lms-backend
   ```

2. **Install Dependencies & Run**
   ```bash
   # Clean and install dependencies
   mvn clean install
   
   # Start the Spring Boot application
   mvn spring-boot:run
   ```

3. **Verify Backend is Running**
   - Open browser: http://localhost:8080
   - You should see a "Whitelabel Error Page" (this is normal)
   - Check console for "Started LmsBackendApplication"

### Step 3: Frontend Setup

1. **Open New Terminal/Command Prompt**

2. **Navigate to Frontend Directory**
   ```bash
   cd lms-frontend
   ```

3. **Install Dependencies & Run**
   ```bash
   # Install npm dependencies
   npm install
   
   # Start the React development server
   npm start
   ```

4. **Verify Frontend is Running**
   - Browser should automatically open: http://localhost:3000
   - You should see the EduFlow login page

## 🎉 First Time Usage

### 1. Access the Application
- Open your browser to: http://localhost:3000
- You'll see the beautiful EduFlow login page

### 2. Login with Demo Account
Click on any demo account button or use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Student | student@lms.com | student123 |
| Teacher | teacher@lms.com | teacher123 |
| Admin | admin@lms.com | admin123 |

### 3. Explore Features
- **Dashboard**: View your learning progress
- **Courses**: Browse and enroll in courses
- **Profile**: Manage your account

## 🔧 Configuration Options

### Backend Configuration
Edit `lms-backend/src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/lms
spring.datasource.username=root
spring.datasource.password=your_password_here

# JWT Configuration
jwt.secret=your_secret_key_here
jwt.expiration=86400000

# Server Port (change if needed)
server.port=8080
```

### Frontend Configuration
Edit `lms-frontend/package.json`:

```json
{
  "proxy": "http://localhost:8080"
}
```

## 🐛 Troubleshooting

### Common Issues & Solutions

#### 1. Database Connection Issues
**Problem**: `Communications link failure`
**Solution**:
```bash
# Check if MySQL is running
# Windows
net start mysql

# Mac
brew services start mysql

# Linux
sudo systemctl start mysql
```

#### 2. Port Already in Use
**Problem**: `Port 8080 already in use`
**Solution**:
```bash
# Find process using port 8080
# Windows
netstat -ano | findstr :8080

# Mac/Linux
lsof -i :8080

# Kill the process (replace PID with actual process ID)
# Windows
taskkill /PID <PID> /F

# Mac/Linux
kill -9 <PID>
```

#### 3. Maven Build Failures
**Problem**: Maven dependencies not downloading
**Solution**:
```bash
# Clear Maven cache and rebuild
mvn clean
mvn dependency:purge-local-repository
mvn clean install
```

#### 4. npm Install Issues
**Problem**: npm packages not installing
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 5. CORS Errors
**Problem**: Frontend can't connect to backend
**Solution**: Verify CORS configuration in `WebSecurityConfig.java`

### Debug Commands

```bash
# Check Java version
java -version

# Check Node version
node --version

# Check Maven version
mvn --version

# Check MySQL status
# Windows
sc query mysql

# Mac
brew services list | grep mysql

# Linux
systemctl status mysql

# Test database connection
mysql -u root -p -e "SELECT 1;"
```

## 🚀 Production Deployment

### Backend Deployment
```bash
# Build JAR file
mvn clean package

# Run JAR file
java -jar target/lms-backend-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
```bash
# Build production files
npm run build

# Serve static files (using serve package)
npx serve -s build -l 3000
```

## 📞 Getting Help

If you encounter issues:

1. **Check the logs** in your terminal/command prompt
2. **Verify prerequisites** are installed correctly
3. **Check port availability** (8080 for backend, 3000 for frontend)
4. **Review configuration files** for typos
5. **Restart services** if needed

## 🎯 Next Steps

After successful setup:

1. **Explore the codebase** to understand the architecture
2. **Customize the UI** by modifying CSS variables
3. **Add new features** following the existing patterns
4. **Set up your own database** with real data
5. **Deploy to production** when ready

---

**Happy Learning with EduFlow! 🎓✨**