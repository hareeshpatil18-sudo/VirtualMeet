CREATE DATABASE virtualmeet_db;

USE virtualmeet_db;

SHOW DATABASES;


USE virtualmeet_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

USE virtualmeet_db;

SELECT id, full_name, email, created_at
FROM users;


USE virtualmeet_db;

SELECT id, full_name, email, created_at
FROM users;

USE virtualmeet_db;

SHOW TABLES;

DESCRIBE chat_messages;

DESCRIBE chat_messages;

USE virtualmeet_db;
SELECT * FROM meeting_attendance
ORDER BY joined_at DESC;

SELECT meeting_id, title, status, created_by
FROM meeting
WHERE meeting_id = 'B5F218E7D890';

SHOW TABLES;

UPDATE meetings
SET status = 'completed'
WHERE meeting_id = 'B5F218E7D890';

SELECT meeting_id, title, status
FROM meetings
WHERE meeting_id = 'B5F218E7D890';
