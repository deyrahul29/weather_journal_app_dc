CREATE DATABASE IF NOT EXISTS weather_journal;

USE weather_journal;

CREATE TABLE entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    city VARCHAR(100),
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
