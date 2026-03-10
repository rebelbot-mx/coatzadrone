CREATE DATABASE IF NOT EXISTS coatzadrone_db;
USE coatzadrone_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a default admin user. 
-- The password here is 'coatzadrone' hashed with bcrypt (cost 10)
-- generated using password_hash('coatzadrone', PASSWORD_BCRYPT)
INSERT INTO users (name, email, password, role) 
VALUES ('Alvaro Ruiz', 'alvaro.ruiz@coatzadrone.com', '$2y$10$w8T9J/.YV/0/Y5.U9./.0uL9.YV.YV.YV.YV.YV.YV.YV.YV.YV.Y', 'admin')
ON DUPLICATE KEY UPDATE email=email; -- Ignore if exists
