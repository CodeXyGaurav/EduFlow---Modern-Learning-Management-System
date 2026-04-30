# 🎓 EduFlow - Learning Management System

A full-stack Learning Management System built with **Spring Boot** (backend) and **React** (frontend).

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.1, Spring Security, JPA/Hibernate |
| Database | MySQL 8.0+ |
| Frontend | React 18, React Router 6, Axios |
| Auth | JWT (JSON Web Tokens) |

## Project Structure

```
EduFlow/
├── backend/                          # Spring Boot application
│   ├── src/main/java/com/lms/
│   │   ├── config/                   # DataLoader (seed data)
│   │   ├── controller/               # REST controllers
│   │   ├── model/                    # JPA entities
│   │   ├── repository/               # Spring Data repositories
│   │   ├── security/                 # JWT + Spring Security config
│   │   └── service/                  # UserDetails implementation
│   ├── src/main/resources/
│   │   └── application.properties    # App config (env-var driven)
│   ├── .env.example                  # Environment variable template
│   └── pom.xml
│
├── frontend/                         # React application
│   ├── src/
│   │   ├── api/                      # Axios API calls
│   │   ├── components/               # Navbar, CourseCard, ProtectedRoute
│   │   ├── context/                  # AuthContext (JWT + user state)
│   │   ├── pages/                    # Login, Register, Dashboard, Catalog, Detail
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── .gitattributes                    # Fixes GitHub language detection
├── .gitignore
└── README.md
```

## Prerequisites

- Java 17+
- Node.js 16+
- MySQL 8.0+
- Maven 3.6+

## Local Setup

### 1. Database

```sql
CREATE DATABASE lms;
```

### 2. Backend

```bash
cd backend
mvn spring-boot:run
```

Runs on: http://localhost:8080

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

Runs on: http://localhost:3000

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Student | student@lms.com | student123 |
| Teacher | teacher@lms.com | teacher123 |
| Admin | admin@lms.com | admin123 |

## API Endpoints

```
POST /api/auth/signin                    Login
POST /api/auth/signup                    Register

GET  /api/courses                        List all courses
GET  /api/courses/{id}                   Get course
POST /api/courses                        Create course
PUT  /api/courses/{id}                   Update course
DELETE /api/courses/{id}                 Delete course

POST /api/enrollments/enroll/{courseId}  Enroll
GET  /api/enrollments/my-enrollments     My enrollments
PUT  /api/enrollments/{id}/progress      Update progress
DELETE /api/enrollments/{id}             Unenroll
```

## Environment Variables (Backend)

Copy `backend/.env.example` to `backend/.env` and fill in values for production.
Never commit `.env` — it is gitignored.

| Variable | Default | Description |
|---|---|---|
| DB_URL | mysql://localhost:3306/lms | Database URL |
| DB_USERNAME | root | DB username |
| DB_PASSWORD | root | DB password |
| JWT_SECRET | (weak default) | **Change in production** |
| CORS_ALLOWED_ORIGINS | http://localhost:3000 | Frontend URL |
