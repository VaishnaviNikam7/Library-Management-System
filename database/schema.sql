-- Library Management System Database Schema

CREATE DATABASE IF NOT EXISTS library_management;
USE library_management;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    role ENUM('ADMIN', 'STUDENT') NOT NULL,
    department VARCHAR(100),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Books Table
CREATE TABLE IF NOT EXISTS books (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(50) UNIQUE NOT NULL,
    category VARCHAR(100) NOT NULL,
    total_quantity INT NOT NULL DEFAULT 0,
    available_quantity INT NOT NULL DEFAULT 0,
    description TEXT,
    publisher VARCHAR(255),
    publication_year INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Issued Books Table
CREATE TABLE IF NOT EXISTS issued_books (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    book_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,
    status ENUM('ISSUED', 'RETURNED', 'OVERDUE') NOT NULL DEFAULT 'ISSUED',
    fine DECIMAL(10, 2) DEFAULT 0.00,
    fine_per_day DECIMAL(10, 2) DEFAULT 5.00,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert Default Admin User (password: admin123)
INSERT INTO users (username, password, full_name, email, role, active) 
VALUES ('admin', '$2a$10$xqGnZ8rqYhqVLKqPVXlTt.rqLQQXzGV.3hQxU8TKqGVqPXwKqFgqW', 'System Administrator', 'admin@library.com', 'ADMIN', TRUE);

-- Insert Sample Books
INSERT INTO books (title, author, isbn, category, total_quantity, available_quantity, description, publisher, publication_year) VALUES
('Clean Code', 'Robert C. Martin', '978-0132350884', 'Programming', 5, 5, 'A Handbook of Agile Software Craftsmanship', 'Prentice Hall', 2008),
('Design Patterns', 'Gang of Four', '978-0201633610', 'Programming', 3, 3, 'Elements of Reusable Object-Oriented Software', 'Addison-Wesley', 1994),
('Introduction to Algorithms', 'Thomas H. Cormen', '978-0262033848', 'Computer Science', 4, 4, 'Comprehensive book on algorithms', 'MIT Press', 2009),
('The Pragmatic Programmer', 'Andrew Hunt', '978-0135957059', 'Programming', 3, 3, 'Your Journey To Mastery', 'Addison-Wesley', 2019),
('Database System Concepts', 'Abraham Silberschatz', '978-0078022159', 'Database', 4, 4, 'Comprehensive database concepts', 'McGraw-Hill', 2019);
