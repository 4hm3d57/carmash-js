CREATE DATABASE IF NOT EXISTS carmashdb;

USE carmashdb;

CREATE TABLE cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    car_name VARCHAR(50) NOT NULL, 
    image_url TEXT NOT NULL,
    wins INT NOT NULL DEFAULT 0,
    elo_rating INT NOT NULL DEFAULT 1400,
    losses INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    winner_id INT NOT NULL,
    loser_id INT NOT NULL,
    winner_elo_before INT NOT NULL,
    loser_elo_before INT NOT NULL,
    winner_elo_after INT NOT NULL,
    loser_elo_after INT NOT NULL, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (winner_id) REFERENCES cars(id) ON DELETE CASCADE,
    FOREIGN KEY (loser_id) REFERENCES cars(id) ON DELETE CASCADE
);
