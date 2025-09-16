# 🎓 EduFlow - Modern Learning Management System

A beautiful, full-stack Learning Management System built with **Spring Boot** backend and **React** frontend, featuring modern UI design and comprehensive learning tools.

![EduFlow Banner](https://via.placeholder.com/800x200/667eea/ffffff?text=EduFlow+LMS)

## ✨ Features

### 🚀 Backend (Spring Boot + MySQL + JWT)

- **🔐 JWT Authentication & Authorization** - Secure login system
- **👥 User Management** - Student, Teacher, Admin roles
- **📚 Course Management** - Full CRUD operations
- **📈 Enrollment System** - Progress tracking and analytics
- **🗄️ MySQL Database** - Reliable data persistence
- **🔗 RESTful APIs** - Clean, documented endpoints
- **🛡️ Spring Security** - Enterprise-grade security
- **🎯 Sample Data** - Pre-loaded demo content

### 💻 Frontend (React + Modern UI)

- **🎨 Modern Design** - Beautiful gradient UI with animations
- **📱 Responsive Layout** - Works on all devices
- **🔒 Protected Routes** - Secure navigation
- **📊 Interactive Dashboard** - Real-time progress tracking
- **🔍 Course Catalog** - Search and filter functionality
- **⚡ Fast Performance** - Optimized React components
- **🎯 User Experience** - Intuitive and engaging interface

## 🛠️ Tech Stack

| Component          | Technology                                      |
| ------------------ | ----------------------------------------------- |
| **Backend**        | Spring Boot 3.1, Spring Security, JPA/Hibernate |
| **Database**       | MySQL 8.0+                                      |
| **Frontend**       | React 18, React Router 6, Axios                 |
| **Authentication** | JWT (JSON Web Tokens)                           |
| **Styling**        | Modern CSS with CSS Variables                   |
| **Build Tools**    | Maven, npm                                      |

## 📋 Prerequisites

- ☕ **Java 17+** - [Download here](https://adoptium.net/)
- 🟢 **Node.js 16+** - [Download here](https://nodejs.org/)
- 🐬 **MySQL 8.0+** - [Download here](https://dev.mysql.com/downloads/)
- 📦 **Maven 3.6+** - [Download here](https://maven.apache.org/download.cgi)

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

**Windows:**

```bash
# Run the automated setup script
setup-and-run.bat
```

**Mac/Linux:**

```bash
# Make script executable and run
chmod +x setup-and-run.sh
./setup-and-run.sh
```

### Option 2: Manual Setup

#### 1️⃣ Database Setup

```sql
-- Create database (run in MySQL)
CREATE DATABASE lms;
```

#### 2️⃣ Backend Setup

```bash
cd lms-backend
mvn clean install
mvn spring-boot:run
```

✅ Backend runs on: http://localhost:8080

#### 3️⃣ Frontend Setup

```bash
cd lms-frontend
npm install
npm start
```

✅ Frontend runs on: http://localhost:3000

## 🎯 Demo Accounts

The system comes with pre-loaded demo accounts for testing:

| Role           | Email           | Password   | Features                             |
| -------------- | --------------- | ---------- | ------------------------------------ |
| 👨‍🎓 **Student** | student@lms.com | student123 | Course enrollment, progress tracking |
| 👨‍🏫 **Teacher** | teacher@lms.com | teacher123 | Course creation, student management  |
| 👨‍💼 **Admin**   | admin@lms.com   | admin123   | Full system access                   |

## API Endpoints

### Authentication

- POST `/api/auth/signin` - User login
- POST `/api/auth/signup` - User registration

### Courses

- GET `/api/courses` - Get all courses
- GET `/api/courses/{id}` - Get course by ID
- POST `/api/courses` - Create new course
- PUT `/api/courses/{id}` - Update course
- DELETE `/api/courses/{id}` - Delete course

### Enrollments

- POST `/api/enrollments/enroll/{courseId}` - Enroll in course
- GET `/api/enrollments/my-enrollments` - Get user's enrollments
- PUT `/api/enrollments/{id}/progress` - Update progress
- DELETE `/api/enrollments/{id}` - Unenroll from course

## Project Structure

### Backend Structure

```
lms-backend/
├── src/main/java/com/lms/
│   ├── controller/          # REST Controllers
│   ├── model/              # JPA Entities
│   ├── repository/         # JPA Repositories
│   ├── service/            # Business Logic
│   ├── security/           # Security Configuration
│   └── config/             # Configuration Classes
├── src/main/resources/
│   └── application.properties
└── pom.xml
```

### Frontend Structure

```
lms-frontend/
├── src/
│   ├── api/                # API service functions
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── context/            # React Context
│   └── App.js
├── public/
└── package.json
```

## Configuration

### Backend Configuration (application.properties)

- Database: MySQL on localhost:3306
- JWT Secret: Configurable
- CORS: Enabled for localhost:3000

### Frontend Configuration

- Proxy: Configured for localhost:8080
- API Base URL: http://localhost:8080

## Development

### Adding New Features

1. Backend: Add controller, service, and repository classes
2. Frontend: Add API functions, components, and pages
3. Update routing as needed

### Database Changes

- JPA will auto-update schema based on entity changes
- For production, use proper migration tools

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure MySQL is running and credentials are correct
2. **CORS Issues**: Check CORS configuration in WebSecurityConfig
3. **JWT Issues**: Verify JWT secret and token expiration
4. **Port Conflicts**: Ensure ports 8080 and 3000 are available

### Logs

- Backend logs: Check console output from Spring Boot
- Frontend logs: Check browser developer console

## License

This project is for educational purposes.

## 🌐 A

pplication URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/swagger-ui.html (if enabled)

## 📱 Screenshots

### 🔐 Login Page

- Modern gradient design with glass morphism
- Quick demo account access buttons
- Responsive form validation

### 📊 Dashboard

- Personalized welcome message
- Progress analytics and statistics
- Interactive course cards with progress bars

### 📚 Course Catalog

- Beautiful course cards with hover effects
- Search and filter functionality
- Real-time enrollment status

### 📈 Course Details

- Comprehensive course information
- Progress tracking for enrolled students
- Modern sidebar with course metadata

## 🔗 API Endpoints

### Authentication

```http
POST /api/auth/signin     # User login
POST /api/auth/signup     # User registration
```

### Courses

```http
GET    /api/courses           # Get all courses
GET    /api/courses/{id}      # Get course by ID
POST   /api/courses           # Create new course (Teacher/Admin)
PUT    /api/courses/{id}      # Update course (Teacher/Admin)
DELETE /api/courses/{id}      # Delete course (Admin)
```

### Enrollments

```http
POST   /api/enrollments/enroll/{courseId}     # Enroll in course
GET    /api/enrollments/my-enrollments        # Get user's enrollments
PUT    /api/enrollments/{id}/progress         # Update progress
DELETE /api/enrollments/{id}                  # Unenroll from course
```

## 📁 Project Structure

```
📦 EduFlow LMS
├── 🗂️ lms-backend/
│   ├── 📁 src/main/java/com/lms/
│   │   ├── 🎮 controller/     # REST Controllers
│   │   ├── 📊 model/          # JPA Entities
│   │   ├── 🗄️ repository/     # Data Access Layer
│   │   ├── ⚙️ service/        # Business Logic
│   │   ├── 🔒 security/       # Security Configuration
│   │   └── ⚙️ config/         # Application Configuration
│   ├── 📁 src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── 🗂️ lms-frontend/
│   ├── 📁 src/
│   │   ├── 🔌 api/            # API Service Functions
│   │   ├── 🧩 components/     # Reusable Components
│   │   ├── 📄 pages/          # Page Components
│   │   ├── 🎯 context/        # React Context
│   │   ├── 🎨 index.css       # Global Styles
│   │   └── App.js
│   ├── 📁 public/
│   └── package.json
├── 📜 README.md
├── 🚀 setup-and-run.bat       # Windows Setup Script
└── 🚀 setup-and-run.sh        # Mac/Linux Setup Script
```

## ⚙️ Configuration

### Backend Configuration

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/lms
spring.datasource.username=root
spring.datasource.password=root

# JWT Configuration
jwt.secret=mySecretKey123456789012345678901234567890
jwt.expiration=86400000

# CORS Configuration (allows frontend access)
spring.web.cors.allowed-origins=http://localhost:3000
```

### Frontend Configuration

```json
{
  "proxy": "http://localhost:8080",
  "dependencies": {
    "react": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.0"
  }
}
```

## 🎨 UI/UX Features

- **🌈 Modern Gradient Design** - Beautiful color schemes
- **✨ Smooth Animations** - Fade-in effects and transitions
- **📱 Responsive Layout** - Mobile-first design approach
- **🎯 Interactive Elements** - Hover effects and micro-interactions
- **🔍 Search & Filter** - Real-time course filtering
- **📊 Progress Visualization** - Animated progress bars
- **🎨 Glass Morphism** - Modern frosted glass effects
- **🌙 Consistent Theming** - CSS variables for easy customization

## 🚀 Development

### Adding New Features

1. **Backend**: Create controller → service → repository
2. **Frontend**: Add API function → create component → add route
3. **Database**: Update entities (JPA auto-updates schema)

### Running in Development Mode

```bash
# Backend (with hot reload)
cd lms-backend
mvn spring-boot:run

# Frontend (with hot reload)
cd lms-frontend
npm start
```

## 🐛 Troubleshooting

### Common Issues

| Issue                          | Solution                                               |
| ------------------------------ | ------------------------------------------------------ |
| **Database Connection Failed** | ✅ Ensure MySQL is running and credentials are correct |
| **CORS Errors**                | ✅ Check CORS configuration in WebSecurityConfig       |
| **JWT Token Issues**           | ✅ Verify JWT secret and token expiration settings     |
| **Port Already in Use**        | ✅ Ensure ports 8080 and 3000 are available            |
| **Build Failures**             | ✅ Check Java/Node versions and dependencies           |

### Debug Commands

```bash
# Check if ports are in use
netstat -an | findstr :8080
netstat -an | findstr :3000

# Check Java version
java -version

# Check Node version
node --version
npm --version
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Spring Boot Team** - For the amazing framework
- **React Team** - For the powerful frontend library
- **MySQL** - For reliable database management
- **JWT.io** - For authentication standards

---

<div align="center">

**🎓 Built with ❤️ for Education**

[⭐ Star this repo](https://github.com/yourusername/eduflow-lms) | [🐛 Report Bug](https://github.com/yourusername/eduflow-lms/issues) | [💡 Request Feature](https://github.com/yourusername/eduflow-lms/issues)

</div>
