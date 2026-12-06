CREATE DATABASE IF NOT EXISTS placement_db;
USE placement_db;

CREATE TABLE IF NOT EXISTS student (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  department VARCHAR(255),
  cgpa DOUBLE,
  phone VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS company (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  job_role VARCHAR(255),
  location VARCHAR(255),
  package_lpa DOUBLE,
  min_cgpa DOUBLE
);

CREATE TABLE IF NOT EXISTS placement (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  student_id BIGINT,
  company_id BIGINT,
  status VARCHAR(255)
);

INSERT INTO student (name, email, department, cgpa, phone) VALUES
('Ravi Kumar', 'ravi@mail.com', 'CSE', 8.5, '9876543210'),
('Anita Sharma', 'anita@mail.com', 'IT', 9.1, '9876543211'),
('Suresh Reddy', 'suresh@mail.com', 'ECE', 7.2, '9876543212'),
('Priya Singh', 'priya@mail.com', 'CSE', 8.0, '9876543213');

INSERT INTO company (name, job_role, location, package_lpa, min_cgpa) VALUES
('TCS', 'Software Engineer', 'Hyderabad', 4.5, 6.0),
('Infosys', 'System Engineer', 'Bangalore', 5.0, 6.5),
('Google', 'Developer', 'Bangalore', 25.0, 8.5);

INSERT INTO placement (student_id, company_id, status) VALUES
(1, 1, 'Selected'),
(2, 3, 'Interview'),
(3, 1, 'Applied');