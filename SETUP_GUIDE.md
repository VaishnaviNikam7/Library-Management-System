# 🚀 Library Management System - Complete Setup Guide

This guide will help you set up and run the Library Management System on your local machine.

## 📋 Prerequisites Checklist

Before starting, make sure you have installed:

- [ ] Java 17 or higher ([Download](https://www.oracle.com/java/technologies/downloads/))
- [ ] Node.js 18 or higher ([Download](https://nodejs.org/))
- [ ] MySQL 8.0 or higher ([Download](https://dev.mysql.com/downloads/))
- [ ] Maven 3.6 or higher (Usually comes with Java)
- [ ] Git (Optional, for cloning)

### Verify Installations

```bash
# Check Java version
java -version

# Check Node.js version
node --version

# Check npm version
npm --version

# Check MySQL version
mysql --version

# Check Maven version
mvn --version
```

## 🗄️ Step 1: Database Setup

### Option A: Using SQL Script (Recommended)

1. **Start MySQL Server**
   ```bash
   # On Windows (if MySQL is in PATH)
   net start MySQL80
   
   # On Linux/Mac
   sudo service mysql start
   ```

2. **Login to MySQL**
   ```bash
   mysql -u root -p
   ```
   Enter your MySQL root password when prompted.

3. **Run the Schema**
   ```bash
   # From MySQL prompt
   source D:/Innovation/library management system/database/schema.sql
   
   # Or run this command from terminal
   mysql -u root -p < "D:/Innovation/library management system/database/schema.sql"
   ```

### Option B: Manual Setup

```sql
-- Login to MySQL and run these commands:

CREATE DATABASE library_management;
USE library_management;

-- Tables will be created automatically by Spring Boot
-- But you can also run the schema.sql file
```

## 🔧 Step 2: Backend Setup (Spring Boot)

1. **Navigate to backend folder**
   ```bash
   cd "D:/Innovation/library management system/backend"
   ```

2. **Update Database Credentials**
   
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```

3. **Build the Project**
   ```bash
   mvn clean install
   ```
   
   This will:
   - Download all dependencies
   - Compile the code
   - Run tests
   - Create a JAR file

4. **Run the Application**
   ```bash
   mvn spring-boot:run
   ```
   
   **Success Indicators:**
   - You should see: `Started LibraryManagementApplication`
   - Backend is running on: `http://localhost:8080`
   - Database tables are created automatically

5. **Verify Backend is Running**
   
   Open browser and go to: `http://localhost:8080/api/books`
   
   You should see an empty array `[]` (authentication required for full access)

## 🎨 Step 3: Frontend Setup (Angular)

1. **Open a NEW terminal/command prompt**
   (Keep the backend running in the first terminal)

2. **Navigate to frontend folder**
   ```bash
   cd "D:/Innovation/library management system/frontend"
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```
   
   This will download all Angular dependencies (may take a few minutes)

4. **Start Development Server**
   ```bash
   npm start
   ```
   
   Or use:
   ```bash
   ng serve
   ```
   
   **Success Indicators:**
   - Compilation successful
   - Angular Live Development Server is running on: `http://localhost:4200`

5. **Open Application**
   
   Open browser and go to: `http://localhost:4200`
   
   You should see the login page!

## 🔐 Step 4: First Login

### Admin Login
1. Go to `http://localhost:4200`
2. Enter credentials:
   - **Username:** `admin`
   - **Password:** `admin123`
3. Click "Sign In"
4. You should see the Dashboard!

### Create Student Account
1. Click "Register here" on login page
2. Fill in the form:
   - Username: Choose a username
   - Password: Minimum 6 characters
   - Full Name: Your name
   - Email: Valid email
   - Role: Select "Student"
   - Department: Your department
3. Click "Register"
4. Login with new credentials

## 🎯 Step 5: Test the System

### As Admin:
1. **Add a Book**
   - Go to Books → Add New Book
   - Fill in book details
   - Save

2. **Register a Student** (if not already done)
   - Use the Register page

3. **Issue a Book**
   - Go to "Issue Book"
   - Select book and student
   - Set dates
   - Submit

4. **View Dashboard**
   - Check statistics
   - View quick actions

5. **View Reports**
   - Go to Reports
   - See issued and overdue books

### As Student:
1. **Browse Books**
   - View all available books
   - Search by title/author

2. **View My Books**
   - See your issued books
   - Check due dates and fines

## 🐛 Common Issues & Solutions

### Issue 1: Backend - Port 8080 Already in Use

**Error:** "Port 8080 is already in use"

**Solution:**
```properties
# Change port in application.properties
server.port=8081

# Also update Angular environment.ts
apiUrl: 'http://localhost:8081/api'
```

### Issue 2: Database Connection Failed

**Error:** "Unable to connect to database"

**Solutions:**
1. Check MySQL is running:
   ```bash
   # Windows
   net start MySQL80
   
   # Linux/Mac
   sudo service mysql start
   ```

2. Verify credentials in `application.properties`
3. Check database exists:
   ```sql
   SHOW DATABASES;
   ```

### Issue 3: Frontend - npm install fails

**Error:** Various npm errors

**Solutions:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete node_modules and reinstall:
   ```bash
   rm -rf node_modules
   rm package-lock.json
   npm install
   ```

3. Use different registry:
   ```bash
   npm install --registry=https://registry.npmjs.org/
   ```

### Issue 4: CORS Error

**Error:** "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:**
- Backend should be running on port 8080
- Frontend should be on port 4200
- Check `SecurityConfig.java` for CORS configuration

### Issue 5: JWT Token Issues

**Error:** "Invalid token" or "Token expired"

**Solutions:**
1. Clear browser localStorage
2. Logout and login again
3. Check token expiration in `application.properties`

## 📊 Verify Installation

### Backend Health Check:
```bash
# Should return 200 OK (after login)
curl http://localhost:8080/api/books
```

### Frontend Health Check:
- Open `http://localhost:4200`
- Login page should load
- No console errors in browser DevTools

### Database Health Check:
```sql
USE library_management;
SHOW TABLES;
-- Should show: books, users, issued_books
```

## 🎓 Next Steps

1. **Explore Features:**
   - Add multiple books
   - Create student accounts
   - Issue and return books
   - Generate reports

2. **Customize:**
   - Update fine per day rate
   - Add more book categories
   - Modify UI colors

3. **Learn:**
   - Check code comments
   - Explore API endpoints
   - Understand the architecture

## 📞 Need Help?

If you encounter issues:

1. Check error messages carefully
2. Review the troubleshooting section
3. Verify all prerequisites are installed
4. Ensure correct port numbers
5. Check MySQL is running

## 🎉 Success!

If you can:
- ✅ Login as admin
- ✅ See the dashboard
- ✅ Add a book
- ✅ Issue a book
- ✅ View reports

**Congratulations! Your Library Management System is fully operational!** 🚀📚

---

**Pro Tips:**
- Keep both terminals open (backend and frontend)
- Use browser DevTools (F12) to debug frontend issues
- Check backend logs for API errors
- Create sample data to test all features

**Happy Learning! 📖✨**
