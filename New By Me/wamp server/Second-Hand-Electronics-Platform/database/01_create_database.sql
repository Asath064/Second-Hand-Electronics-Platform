CREATE DATABASE IF NOT EXISTS second_hand_electronics_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE second_hand_electronics_db;

CREATE TABLE IF NOT EXISTS products (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    category VARCHAR(80) NOT NULL,
    brand VARCHAR(80),
    product_condition VARCHAR(40) NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    description VARCHAR(1000),
    seller_name VARCHAR(120) NOT NULL,
    location VARCHAR(160),
    image_url VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
