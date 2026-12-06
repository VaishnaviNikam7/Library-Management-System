# Library Management System

A full-stack web application developed to manage library operations such as book inventory, student records, book issuing, returns and fine calculation.

I developed this project as part of my learning in full-stack application development. It helped me understand how frontend, backend and database technologies work together to build a functional web application.

## Technologies Used

**Frontend**
- Angular 17
- TypeScript
- HTML5
- CSS3

**Backend**
- Java 17
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

**Database**
- MySQL 8.0

## Application Screenshots

### Admin Panel

**Admin Dashboard**

![Admin Dashboard](./Screenshots/Admin%20dashboard.jpeg)

**Manage Library**

![Manage Library](./Screenshots/manage%20library%20section.PNG)

**Add New Books**

![Add New Books](./Screenshots/add%20new%20books.jpeg)

### User Panel

**User Login Page**

![User Login](./Screenshots/User%20login%20page.jpeg)

**User Dashboard**

![User Dashboard](./Screenshots/user%20dashboard.jpeg)

**My Books**

![My Books](./Screenshots/my%20books%20section.jpeg)

**Search Books**

![Search Books](./Screenshots/search%20books%20section.jpeg)

**User Overview (used by Admin)**

![User Overview](./Screenshots/user%20overviews%20section.jpeg)


## Features

### Admin
- Secure login
- Add, update and delete books
- Manage book categories
- Register and manage students
- Issue and accept returned books
- Automatic fine calculation for overdue books (₹5 per day)
- View library reports and dashboard statistics

### Student
- Secure login
- Browse available books
- Search books by title and author
- View currently issued books
- Check due dates and pending fines

## Project Structure

```text
library-management-system/
│
├── backend/
│   └── src/
│       └── main/
│           ├── java/com/library/
│           │   ├── controller/
│           │   ├── model/
│           │   ├── repository/
│           │   ├── service/
│           │   ├── security/
│           │   └── dto/
│           └── resources/
│
├── frontend/
│   └── src/
│       └── app/
│           ├── components/
│           ├── models/
│           ├── services/
│           ├── guards/
│           └── interceptors/
│
└── database/
    └── schema.sql
```

## Getting Started

### Prerequisites

Make sure the following are installed:

- Java 17 or higher
- Node.js 18 or higher
- MySQL 8.0
- Maven 3.6 or higher
- Angular CLI 17

### 1. Clone the Repository

```bash
git clone <repository-url>
cd library-management-system
```

### 2. Database Setup

Create the database using the provided SQL schema.

```bash
mysql -u root -p < database/schema.sql
```

Update the MySQL username and password in:

`backend/src/main/resources/application.properties`

### 3. Run the Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The frontend runs at:

`http://localhost:4200`

## Authentication

The application uses JWT-based authentication and role-based access control to provide separate access for administrators and students.

Passwords are encrypted using BCrypt.

## What I Learned

While working on this project, I gained practical experience with:

- Building REST APIs using Spring Boot.
- Developing frontend components using Angular and TypeScript.
- Connecting a frontend application with a Java backend.
- Managing relational databases using MySQL.
- Implementing authentication and role-based authorization.
- Organizing a full-stack application into separate modules.

## Author

**Vaishnavi Nikam**

This project was developed for educational purposes.
