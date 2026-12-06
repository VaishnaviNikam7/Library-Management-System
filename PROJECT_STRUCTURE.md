# 📁 Library Management System - Project Structure

## 📊 Overview

```
library-management-system/
│
├── 📁 backend/                          # Spring Boot Backend
│   ├── 📁 src/
│   │   ├── 📁 main/
│   │   │   ├── 📁 java/com/library/
│   │   │   │   ├── 📁 controller/      # REST API Controllers
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── BookController.java
│   │   │   │   │   ├── UserController.java
│   │   │   │   │   ├── IssuedBookController.java
│   │   │   │   │   └── DashboardController.java
│   │   │   │   │
│   │   │   │   ├── 📁 model/           # Entity Models (JPA)
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── Book.java
│   │   │   │   │   └── IssuedBook.java
│   │   │   │   │
│   │   │   │   ├── 📁 repository/      # Data Access Layer
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── BookRepository.java
│   │   │   │   │   └── IssuedBookRepository.java
│   │   │   │   │
│   │   │   │   ├── 📁 service/         # Business Logic
│   │   │   │   │   ├── AuthService.java
│   │   │   │   │   ├── BookService.java
│   │   │   │   │   ├── UserService.java
│   │   │   │   │   └── IssuedBookService.java
│   │   │   │   │
│   │   │   │   ├── 📁 security/        # Security Configuration
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   ├── JwtUtil.java
│   │   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   │   └── UserDetailsServiceImpl.java
│   │   │   │   │
│   │   │   │   ├── 📁 dto/             # Data Transfer Objects
│   │   │   │   │   ├── LoginRequest.java
│   │   │   │   │   ├── LoginResponse.java
│   │   │   │   │   ├── RegisterRequest.java
│   │   │   │   │   ├── IssueBookRequest.java
│   │   │   │   │   ├── ReturnBookRequest.java
│   │   │   │   │   └── ApiResponse.java
│   │   │   │   │
│   │   │   │   └── LibraryManagementApplication.java
│   │   │   │
│   │   │   └── 📁 resources/
│   │   │       └── application.properties
│   │   │
│   │   └── pom.xml                     # Maven Dependencies
│   │
│   └── README.md
│
├── 📁 frontend/                         # Angular Frontend
│   ├── 📁 src/
│   │   ├── 📁 app/
│   │   │   ├── 📁 components/          # UI Components
│   │   │   │   ├── 📁 login/
│   │   │   │   │   ├── login.component.ts
│   │   │   │   │   ├── login.component.html
│   │   │   │   │   └── login.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 register/
│   │   │   │   │   ├── register.component.ts
│   │   │   │   │   ├── register.component.html
│   │   │   │   │   └── register.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 navbar/
│   │   │   │   │   ├── navbar.component.ts
│   │   │   │   │   ├── navbar.component.html
│   │   │   │   │   └── navbar.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 dashboard/
│   │   │   │   │   ├── dashboard.component.ts
│   │   │   │   │   ├── dashboard.component.html
│   │   │   │   │   └── dashboard.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 books/
│   │   │   │   │   ├── 📁 book-list/
│   │   │   │   │   │   ├── book-list.component.ts
│   │   │   │   │   │   ├── book-list.component.html
│   │   │   │   │   │   └── book-list.component.css
│   │   │   │   │   │
│   │   │   │   │   └── 📁 book-form/
│   │   │   │   │       ├── book-form.component.ts
│   │   │   │   │       ├── book-form.component.html
│   │   │   │   │       └── book-form.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 members/
│   │   │   │   │   └── 📁 member-list/
│   │   │   │   │       ├── member-list.component.ts
│   │   │   │   │       ├── member-list.component.html
│   │   │   │   │       └── member-list.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 issued-books/
│   │   │   │   │   ├── 📁 issue-book/
│   │   │   │   │   │   ├── issue-book.component.ts
│   │   │   │   │   │   ├── issue-book.component.html
│   │   │   │   │   │   └── issue-book.component.css
│   │   │   │   │   │
│   │   │   │   │   └── 📁 issued-books-list/
│   │   │   │   │       ├── issued-books-list.component.ts
│   │   │   │   │       ├── issued-books-list.component.html
│   │   │   │   │       └── issued-books-list.component.css
│   │   │   │   │
│   │   │   │   ├── 📁 my-books/
│   │   │   │   │   ├── my-books.component.ts
│   │   │   │   │   ├── my-books.component.html
│   │   │   │   │   └── my-books.component.css
│   │   │   │   │
│   │   │   │   └── 📁 reports/
│   │   │   │       ├── reports.component.ts
│   │   │   │       ├── reports.component.html
│   │   │   │       └── reports.component.css
│   │   │   │
│   │   │   ├── 📁 models/              # TypeScript Interfaces
│   │   │   │   ├── user.model.ts
│   │   │   │   ├── book.model.ts
│   │   │   │   ├── issued-book.model.ts
│   │   │   │   └── dashboard.model.ts
│   │   │   │
│   │   │   ├── 📁 services/            # API Services
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── book.service.ts
│   │   │   │   ├── user.service.ts
│   │   │   │   ├── issued-book.service.ts
│   │   │   │   └── dashboard.service.ts
│   │   │   │
│   │   │   ├── 📁 guards/              # Route Guards
│   │   │   │   ├── auth.guard.ts
│   │   │   │   ├── admin.guard.ts
│   │   │   │   └── student.guard.ts
│   │   │   │
│   │   │   ├── 📁 interceptors/        # HTTP Interceptors
│   │   │   │   └── auth.interceptor.ts
│   │   │   │
│   │   │   ├── app.component.ts
│   │   │   ├── app.routes.ts
│   │   │   └── app.config.ts
│   │   │
│   │   ├── 📁 environments/
│   │   │   ├── environment.ts
│   │   │   └── environment.prod.ts
│   │   │
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   │
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── 📁 database/                         # Database Scripts
│   └── schema.sql
│
├── README.md                            # Main Documentation
├── SETUP_GUIDE.md                       # Setup Instructions
├── PROJECT_STRUCTURE.md                 # This File
└── .gitignore                           # Git Ignore Rules
```

## 🎯 Key Components Explained

### Backend Structure

#### Controllers (REST APIs)
- Handle HTTP requests
- Route to appropriate services
- Return responses
- Handle validation

#### Models (Entities)
- Represent database tables
- Define relationships
- Include validation rules
- Auto-generate timestamps

#### Repositories
- Data access interfaces
- Custom query methods
- JPA implementations
- Database operations

#### Services
- Business logic
- Data processing
- Transaction management
- Error handling

#### Security
- JWT token generation/validation
- Password encryption
- CORS configuration
- Authentication filters

#### DTOs
- Request/Response objects
- Validation rules
- Data transformation
- API contracts

### Frontend Structure

#### Components
- UI elements
- User interactions
- Data display
- Form handling

#### Models
- TypeScript interfaces
- Type definitions
- API contracts
- Data structures

#### Services
- HTTP API calls
- State management
- Data transformation
- Error handling

#### Guards
- Route protection
- Role-based access
- Authentication check
- Redirect logic

#### Interceptors
- Add auth headers
- Handle errors
- Transform requests/responses
- Logging

## 🔄 Data Flow

```
User Action (Frontend)
    ↓
Component
    ↓
Service (API Call)
    ↓
HTTP Interceptor (Add JWT)
    ↓
Backend Controller
    ↓
Service (Business Logic)
    ↓
Repository (Database)
    ↓
Database (MySQL)
    ↓
(Response flows back up)
```

## 📝 File Naming Conventions

### Backend (Java)
- Classes: `PascalCase` (e.g., `BookController.java`)
- Packages: `lowercase` (e.g., `com.library.controller`)
- Constants: `UPPER_SNAKE_CASE`
- Variables: `camelCase`

### Frontend (TypeScript)
- Components: `kebab-case` (e.g., `book-list.component.ts`)
- Services: `kebab-case` (e.g., `book.service.ts`)
- Classes: `PascalCase`
- Variables: `camelCase`

## 🎨 Design Patterns Used

### Backend
- **MVC Pattern**: Separation of concerns
- **Repository Pattern**: Data access abstraction
- **DTO Pattern**: Data transfer
- **Singleton**: Services
- **Factory**: Entity creation

### Frontend
- **Component Pattern**: Reusable UI
- **Service Pattern**: Shared logic
- **Observer Pattern**: RxJS
- **Guard Pattern**: Route protection
- **Interceptor Pattern**: HTTP processing

## 📊 Database Schema

```
users
├── id (PK)
├── username
├── password (encrypted)
├── full_name
├── email
├── phone
├── role (ADMIN/STUDENT)
├── department
├── active
├── created_at
└── updated_at

books
├── id (PK)
├── title
├── author
├── isbn
├── category
├── total_quantity
├── available_quantity
├── description
├── publisher
├── publication_year
├── created_at
└── updated_at

issued_books
├── id (PK)
├── book_id (FK → books.id)
├── user_id (FK → users.id)
├── issue_date
├── due_date
├── return_date
├── status (ISSUED/RETURNED/OVERDUE)
├── fine
├── fine_per_day
├── remarks
├── created_at
└── updated_at
```

## 🔐 Security Layers

1. **Database**: Encrypted passwords, SQL injection protection
2. **Backend**: JWT authentication, role-based authorization
3. **Frontend**: Route guards, token management
4. **Communication**: CORS, HTTPS (production)

## 📦 Dependencies Overview

### Backend (Maven)
- Spring Boot Starter Web
- Spring Boot Starter Data JPA
- Spring Boot Starter Security
- MySQL Connector
- JWT Libraries
- Lombok

### Frontend (npm)
- Angular Core
- Angular Router
- Angular Forms
- RxJS
- TypeScript

---

**This structure ensures:**
- ✅ Clean separation of concerns
- ✅ Easy maintenance
- ✅ Scalability
- ✅ Code reusability
- ✅ Security
