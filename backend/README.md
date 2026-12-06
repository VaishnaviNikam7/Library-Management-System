# Library Management System - Backend

Spring Boot REST API for Library Management System.

## 🚀 Quick Start

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## 📋 Configuration

Update `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/library_management
spring.datasource.username=root
spring.datasource.password=your_password

# JWT Configuration
jwt.secret=your-secret-key
jwt.expiration=86400000
```

## 🔑 Default Admin

- Username: `admin`
- Password: `admin123`

## 📚 API Documentation

See main README.md for complete API endpoints.

## 🛠️ Built With

- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- MySQL Driver
- JWT (JSON Web Token)
- Lombok
- Maven
