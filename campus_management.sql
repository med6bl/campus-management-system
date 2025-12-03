-- Campus Management Platform Database
-- Run this in MySQL to create the complete database

DROP DATABASE IF EXISTS campus_management;
CREATE DATABASE campus_management;
USE campus_management;

-- Universities Table
CREATE TABLE universities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Students Table
CREATE TABLE students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    university_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (university_id) REFERENCES universities(id) ON DELETE SET NULL
);

-- Courses Table
CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    instructor VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    schedule VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enrollments Table
CREATE TABLE enrollments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (student_id, course_id)
);

-- Sample Data
INSERT INTO universities (name, location) VALUES
('Harvard University', 'Cambridge, MA'),
('MIT', 'Cambridge, MA'),
('Stanford University', 'Stanford, CA');

INSERT INTO students (first_name, last_name, email, university_id) VALUES
('John', 'Doe', 'john.doe@example.com', 1),
('Jane', 'Smith', 'jane.smith@example.com', 1),
('Bob', 'Johnson', 'bob.johnson@example.com', 2);

INSERT INTO courses (name, instructor, category, schedule) VALUES
('Introduction to Computer Science', 'Dr. Smith', 'Computer Science', 'Mon/Wed 10:00-11:30'),
('Data Structures', 'Dr. Johnson', 'Computer Science', 'Tue/Thu 14:00-15:30'),
('Calculus I', 'Dr. Williams', 'Mathematics', 'Mon/Wed/Fri 09:00-10:00');

INSERT INTO enrollments (student_id, course_id) VALUES
(1, 1),
(1, 2),
(2, 1),
(3, 3);
