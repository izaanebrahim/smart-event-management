-- ============================================
-- Smart Event Management System
-- Database Schema & Sample Data
-- ============================================

-- Create and use the database
CREATE DATABASE IF NOT EXISTS smart_event_manager;
USE smart_event_manager;

-- ============================================
-- TABLE: Users
-- Stores user details with role distinction
-- ============================================
CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    password VARCHAR(255) NOT NULL,
    role ENUM('Organizer', 'Participant') NOT NULL DEFAULT 'Participant',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: Venues
-- Stores venue information
-- ============================================
CREATE TABLE IF NOT EXISTS Venues (
    venue_id INT AUTO_INCREMENT PRIMARY KEY,
    venue_name VARCHAR(150) NOT NULL,
    location VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: Events
-- Each event linked to a venue and an organizer
-- ============================================
CREATE TABLE IF NOT EXISTS Events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    venue_id INT,
    organizer_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (venue_id) REFERENCES Venues(venue_id) ON DELETE SET NULL,
    FOREIGN KEY (organizer_id) REFERENCES Users(user_id) ON DELETE SET NULL
);

-- ============================================
-- TABLE: Registrations
-- Many-to-many link between Users and Events
-- ============================================
CREATE TABLE IF NOT EXISTS Registrations (
    registration_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (user_id, event_id)
);

-- ============================================
-- TABLE: Payments
-- Linked to a registration record
-- ============================================
CREATE TABLE IF NOT EXISTS Payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    registration_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method ENUM('Credit Card', 'Debit Card', 'UPI', 'Net Banking') NOT NULL,
    payment_status ENUM('Completed', 'Failed', 'Pending') NOT NULL DEFAULT 'Pending',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (registration_id) REFERENCES Registrations(registration_id) ON DELETE CASCADE
);

-- ============================================
-- TABLE: Feedback
-- Users can rate and comment on events
-- ============================================
CREATE TABLE IF NOT EXISTS Feedback (
    feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE,
    UNIQUE KEY unique_feedback (user_id, event_id)
);

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Sample Users (passwords are bcrypt hashes of "password123")
INSERT INTO Users (name, email, phone, password, role) VALUES
('Arjun Mehta', 'arjun@example.com', '9876543210', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Organizer'),
('Priya Sharma', 'priya@example.com', '9876543211', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Participant'),
('Rahul Verma', 'rahul@example.com', '9876543212', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Organizer'),
('Sneha Patel', 'sneha@example.com', '9876543213', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Participant');

-- Sample Venues
INSERT INTO Venues (venue_name, location, capacity) VALUES
('Grand Convention Center', 'Mumbai, Maharashtra', 500),
('Tech Park Auditorium', 'Bangalore, Karnataka', 300),
('City Hall', 'Delhi, NCR', 200),
('Riverside Amphitheatre', 'Pune, Maharashtra', 150);

-- Sample Events
INSERT INTO Events (title, description, event_date, venue_id, organizer_id) VALUES
('Tech Summit 2026', 'Annual technology conference featuring AI and Cloud Computing talks.', '2026-04-15', 1, 1),
('Startup Pitch Day', 'A platform for startups to pitch their ideas to investors.', '2026-05-10', 2, 1),
('Music Festival', 'A weekend of live music performances from top artists.', '2026-06-20', 4, 3),
('Data Science Workshop', 'Hands-on workshop covering ML and data visualization.', '2026-04-25', 3, 3);

-- Sample Registrations
INSERT INTO Registrations (user_id, event_id) VALUES
(2, 1),
(4, 1),
(2, 3),
(4, 4);

-- Sample Payments
INSERT INTO Payments (registration_id, amount, payment_method, payment_status) VALUES
(1, 1500.00, 'UPI', 'Completed'),
(2, 1500.00, 'Credit Card', 'Completed'),
(3, 2000.00, 'Debit Card', 'Completed'),
(4, 500.00, 'Net Banking', 'Failed');

-- Sample Feedback
INSERT INTO Feedback (user_id, event_id, rating, comments) VALUES
(2, 1, 5, 'Amazing event! Learned so much about AI.'),
(4, 1, 4, 'Great speakers, but the venue was a bit crowded.');

-- ============================================
-- USEFUL JOIN QUERIES (for reference)
-- ============================================

-- Get all events with venue and organizer details
-- SELECT e.*, v.venue_name, v.location, u.name AS organizer_name
-- FROM Events e
-- LEFT JOIN Venues v ON e.venue_id = v.venue_id
-- LEFT JOIN Users u ON e.organizer_id = u.user_id;

-- Get registrations with user and event info
-- SELECT r.*, u.name AS user_name, e.title AS event_title
-- FROM Registrations r
-- JOIN Users u ON r.user_id = u.user_id
-- JOIN Events e ON r.event_id = e.event_id;

-- Get total registrations per event
-- SELECT e.title, COUNT(r.registration_id) AS total_registrations
-- FROM Events e
-- LEFT JOIN Registrations r ON e.event_id = r.event_id
-- GROUP BY e.event_id;

-- Get average rating per event
-- SELECT e.title, AVG(f.rating) AS avg_rating, COUNT(f.feedback_id) AS total_reviews
-- FROM Events e
-- LEFT JOIN Feedback f ON e.event_id = f.event_id
-- GROUP BY e.event_id;
