-- Matomo's database and its user (design D1 of add-audience-measurement). The matomo system
-- user logs in through MariaDB's Unix socket: no password anywhere.
CREATE DATABASE IF NOT EXISTS matomo CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
CREATE USER IF NOT EXISTS 'matomo'@'localhost' IDENTIFIED VIA unix_socket;
GRANT ALL PRIVILEGES ON matomo.* TO 'matomo'@'localhost';
