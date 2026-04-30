# EduFlow LMS — Complete Setup Guide

## Prerequisites

Install these before starting:

| Tool | Version | Download |
|---|---|---|
| Java | 17+ | https://adoptium.net/ |
| Maven | 3.6+ | https://maven.apache.org/download.cgi |
| Node.js | 16+ | https://nodejs.org/ |
| MySQL | 8.0+ | https://dev.mysql.com/downloads/ |

Verify everything is installed:

```bash
java -version
mvn --version
node --version
npm --version
mysql --version
```

On Windows you can also run `test-setup.bat` for an automated check.

---

## Step 1 — Start MySQL and Create the Database

**Windows**
```bat
net start mysql
```

**Mac (Homebrew)**
```bash
brew services start mysql
```

**Linux**
```bash
sudo systemctl start mysql
```

Then create the database:

```bash
mysql -u root -p
```

```sql
CREATE DATABASE lms;
EXIT;
```

---

## Step 2 — Start the Backend

```bash
cd backend
mvn spring-boot:run
```

The first run downloads Maven dependencies — this takes a minute or two.

**Success indicator:**
```
Started LmsBackendApplication in X.XXX seconds
```

Backend is now running at: `http://localhost:8080`

On first start, demo users and courses are created automatically:

| Role | Email | Password |
|---|---|---|
| Student | student@lms.com | student123 |
| Teacher | teacher@lms.com | teacher123 |
| Admin | admin@lms.com | admin123 |

---

## Step 3 — Start the Frontend

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
npm start
```

`npm install` only needs to run once (or after dependency changes).

**Success indicator:** Browser opens automatically at `http://localhost:3000`

---

## Configuration

Backend configuration lives in `backend/src/main/resources/application.properties`.

For local development the defaults work out of the box. If your MySQL password is not `root`, set the `DB_PASSWORD` environment variable or edit the file directly.

For production, copy `backend/.env.example` to `backend/.env` and fill in real values. The `.env` file is gitignored and will never be committed.

**Key settings:**

```properties
# Database
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/lms...}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:root}

# JWT — change the secret in production!
jwt.secret=${JWT_SECRET:mySecretKey123456789012345678901234567890}

# CORS — set to your frontend URL in production
cors.allowed-origins=${CORS_ALLOWED_ORIGINS:http://localhost:3000}
```

---

## Troubleshooting

### Database connection fails

```
Communications link failure
```

MySQL is not running. Start it using the commands in Step 1.

Check your credentials match what's in `application.properties` (or your `.env`).

---

### Port already in use

**Backend (8080)**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>
```

**Frontend (3000)**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

---

### Maven build fails

```bash
cd backend
mvn clean install
```

If dependencies fail to download, clear the local cache:

```bash
mvn dependency:purge-local-repository
mvn clean install
```

---

### npm install fails

```bash
cd frontend
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

### CORS errors in browser console

The frontend proxy (`"proxy": "http://localhost:8080"` in `frontend/package.json`) handles this automatically in development. If you see CORS errors, make sure:

1. The backend is running on port 8080
2. You are accessing the frontend via `http://localhost:3000` (not a different port)

---

## Building for Production

**Backend — build a JAR**

```bash
cd backend
mvn clean package
java -jar target/lms-backend-0.0.1-SNAPSHOT.jar
```

**Frontend — build static files**

```bash
cd frontend
npm run build
```

Output goes to `frontend/build/`. Serve it with any static file server or deploy to a CDN.

---

## Project Structure Reference

```
EduFlow/
├── backend/
│   ├── src/main/java/com/lms/
│   │   ├── config/          DataLoader.java
│   │   ├── controller/      AuthController, CourseController, EnrollmentController
│   │   ├── model/           User, Course, Enrollment
│   │   ├── repository/      JPA repositories
│   │   ├── security/        JWT filter, JwtUtils, WebSecurityConfig
│   │   └── service/         UserDetailsServiceImpl, UserPrincipal
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── .env.example
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── api/             auth.js, course.js, enrollment.js
    │   ├── components/      Navbar, CourseCard, ProtectedRoute
    │   ├── context/         AuthContext.js
    │   ├── pages/           Login, Register, Dashboard, CourseCatalog, CourseDetail
    │   ├── App.js
    │   └── index.js
    └── package.json
```
