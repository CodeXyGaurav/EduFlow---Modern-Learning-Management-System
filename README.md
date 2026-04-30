# 🎓 EduFlow — Learning Management System

A full-stack Learning Management System built with **Spring Boot** and **React**. Students can browse and enroll in courses, track progress, and manage their learning journey. Teachers and admins manage course content and users.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.1, Spring Security, JPA / Hibernate |
| Database | MySQL 8.0+ |
| Frontend | React 18, React Router 6, Axios |
| Auth | JWT (JSON Web Tokens) |
| Build | Maven (backend), npm (frontend) |

---

## Project Structure

```
EduFlow/
├── backend/                              # Spring Boot application
│   ├── src/main/java/com/lms/
│   │   ├── config/                       # DataLoader — seeds demo data
│   │   ├── controller/                   # REST API controllers
│   │   │   ├── AuthController.java       # /api/auth/signin, /signup
│   │   │   ├── CourseController.java     # /api/courses
│   │   │   └── EnrollmentController.java # /api/enrollments
│   │   ├── model/                        # JPA entities (User, Course, Enrollment)
│   │   ├── repository/                   # Spring Data JPA repositories
│   │   ├── security/                     # JWT filter, utils, Spring Security config
│   │   └── service/                      # UserDetailsService, UserPrincipal
│   ├── src/main/resources/
│   │   └── application.properties        # Config (env-variable driven)
│   ├── .env.example                      # Environment variable template
│   └── pom.xml
│
├── frontend/                             # React application
│   ├── src/
│   │   ├── api/                          # Axios API calls (auth, course, enrollment)
│   │   ├── components/                   # Navbar, CourseCard, ProtectedRoute
│   │   ├── context/                      # AuthContext — JWT + user state
│   │   ├── pages/                        # Login, Register, Dashboard, Catalog, Detail
│   │   ├── App.js                        # Routes
│   │   └── index.js
│   └── package.json                      # proxy → http://localhost:8080
│
├── setup-and-run.bat                     # Windows quick-start script
├── setup-and-run.sh                      # Mac/Linux quick-start script
├── test-setup.bat                        # Windows prerequisite checker
├── .gitattributes                        # Fixes GitHub language detection
├── .gitignore
└── README.md
```

---

## Prerequisites

| Tool | Version | Download |
|---|---|---|
| Java | 17+ | [adoptium.net](https://adoptium.net/) |
| Maven | 3.6+ | [maven.apache.org](https://maven.apache.org/download.cgi) |
| Node.js | 16+ | [nodejs.org](https://nodejs.org/) |
| MySQL | 8.0+ | [dev.mysql.com](https://dev.mysql.com/downloads/) |

---

## Quick Start

### Option 1 — Automated (Windows)

```bat
# Check prerequisites first
test-setup.bat

# Then start everything
setup-and-run.bat
```

### Option 2 — Automated (Mac / Linux)

```bash
chmod +x setup-and-run.sh
./setup-and-run.sh
```

### Option 3 — Manual

**1. Create the database**

```sql
mysql -u root -p
CREATE DATABASE lms;
EXIT;
```

**2. Start the backend**

```bash
cd backend
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`
Wait for: `Started LmsBackendApplication`

**3. Start the frontend** (new terminal)

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## Demo Accounts

Pre-loaded automatically on first run.

| Role | Email | Password |
|---|---|---|
| 👨‍🎓 Student | student@lms.com | student123 |
| 👨‍🏫 Teacher | teacher@lms.com | teacher123 |
| 👨‍💼 Admin | admin@lms.com | admin123 |

---

## API Reference

### Auth
```
POST /api/auth/signin     Login → returns JWT token
POST /api/auth/signup     Register new account
```

### Courses
```
GET    /api/courses                  List all courses
GET    /api/courses/{id}             Get course by ID
POST   /api/courses                  Create course (auth required)
PUT    /api/courses/{id}             Update course (auth required)
DELETE /api/courses/{id}             Delete course (auth required)
```

### Enrollments
```
POST   /api/enrollments/enroll/{courseId}   Enroll in a course
GET    /api/enrollments/my-enrollments      Get my enrollments
PUT    /api/enrollments/{id}/progress       Update progress (0–100)
DELETE /api/enrollments/{id}               Unenroll
```

---

## Configuration

Backend config is in `backend/src/main/resources/application.properties`.
All sensitive values are driven by environment variables with safe local defaults.

Copy `backend/.env.example` to `backend/.env` for production overrides.

| Variable | Default | Notes |
|---|---|---|
| `DB_URL` | `jdbc:mysql://localhost:3306/lms` | Database connection URL |
| `DB_USERNAME` | `root` | Database username |
| `DB_PASSWORD` | `root` | **Change in production** |
| `JWT_SECRET` | (weak default) | **Must be changed in production** |
| `JWT_EXPIRATION` | `86400000` | Token lifetime in ms (24h) |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | Frontend URL |

---

## Features

- JWT authentication with role-based access (Student / Teacher / Admin)
- Course catalog with search and filter
- Enrollment system with progress tracking
- Responsive UI with animated components
- Pre-loaded demo data on first run
- Environment-variable-driven config for easy deployment

---

## License

For educational purposes.
