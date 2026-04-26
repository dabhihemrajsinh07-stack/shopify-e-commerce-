-- Shopify Database Schema
-- Drop existing database and create new one

DROP DATABASE IF EXISTS shopify_db;
CREATE DATABASE shopify_db;
USE shopify_db;

-- Drop tables if they exist (to ensure clean setup)
DROP TABLE IF EXISTS tracking_history;
DROP TABLE IF EXISTS order_tracking;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS support_requests;
DROP TABLE IF EXISTS faqs;
DROP TABLE IF EXISTS newsletter_subscribers;
DROP TABLE IF EXISTS user_addresses;
DROP TABLE IF EXISTS user_sessions;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

-- Users table - enhanced with more fields
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar VARCHAR(255),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(20),
    country VARCHAR(100) DEFAULT 'India',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- User sessions table
CREATE TABLE user_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(255) UNIQUE NOT NULL,
    expires TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image VARCHAR(255),
    rating DECIMAL(2,1) DEFAULT 0,
    in_stock BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    discount INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Orders table - enhanced with payment tracking
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    shipping_cost DECIMAL(10,2) DEFAULT 0,
    discount_amount DECIMAL(10,2) DEFAULT 0,
    status ENUM('pending', 'processing', 'shipped', 'in-transit', 'delivered', 'cancelled') DEFAULT 'pending',
    payment_method VARCHAR(100) NOT NULL,
    payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
    shipping_address TEXT NOT NULL,
    billing_address TEXT,
    tracking_number VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_image VARCHAR(255),
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    discount DECIMAL(10,2) DEFAULT 0,
    total_price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Payments table - detailed payment tracking
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    user_id INT NOT NULL,
    payment_method VARCHAR(100) NOT NULL,
    payment_type ENUM('upi', 'paypal', 'creditcard', 'cod', 'other') NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    transaction_id VARCHAR(255),
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    payment_details JSON,
    paid_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- User addresses table - for saving multiple addresses
CREATE TABLE user_addresses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    address_type ENUM('home', 'work', 'other') DEFAULT 'home',
    full_name VARCHAR(255),
    phone VARCHAR(20),
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(20) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order tracking table
CREATE TABLE order_tracking (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    tracking_number VARCHAR(100) UNIQUE NOT NULL,
    status VARCHAR(50) NOT NULL,
    location VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Tracking history table
CREATE TABLE tracking_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    status VARCHAR(50) NOT NULL,
    location VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Support requests table
CREATE TABLE support_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'general',
    status ENUM('pending', 'in-progress', 'resolved', 'closed') DEFAULT 'pending',
    response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Newsletter subscribers table
CREATE TABLE newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('active', 'unsubscribed') DEFAULT 'active',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- FAQs table
CREATE TABLE faqs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question VARCHAR(255) NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'general',
    sort_order INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample users
INSERT INTO users (name, email, password, phone, address, city, state, pincode) VALUES
('John Doe', 'john@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543210', '123 Main St, Delhi', 'Delhi', 'Delhi', '110001'),
('Jane Smith', 'jane@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543211', '456 Park Ave, Mumbai', 'Mumbai', 'Maharashtra', '400001');

-- Insert sample products
INSERT INTO products (name, description, price, category, image, rating, in_stock, featured, discount) VALUES
('Wireless Headphones', 'Premium wireless headphones with noise cancellation and 30-hour battery life.', 5999, 'electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 4.5, TRUE, TRUE, 0),
('Smart Watch', 'Advanced fitness tracking, heart rate monitoring, and smartphone integration.', 22499, 'electronics', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 4.8, TRUE, TRUE, 10),
('Leather Backpack', 'Genuine leather backpack with laptop compartment and multiple pockets.', 9749, 'fashion', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 4.3, TRUE, FALSE, 0),
('Running Shoes', 'Lightweight running shoes with advanced cushioning technology.', 6749, 'sports', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 4.6, TRUE, TRUE, 15),
('Coffee Maker', 'Programmable coffee maker with thermal carafe and auto-shutoff.', 11249, 'home', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500', 4.4, FALSE, FALSE, 0),
('Yoga Mat', 'Non-slip yoga mat with extra cushioning for comfort.', 2249, 'sports', 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500', 4.7, TRUE, FALSE, 20),
('Desk Lamp', 'LED desk lamp with adjustable brightness and color temperature.', 3449, 'home', 'https://images.unsplash.com/photo-1534993238969-6ca9f2d49b15?w=500', 4.2, TRUE, FALSE, 0),
('Water Bottle', 'Insulated stainless steel water bottle keeps drinks cold for 24 hours.', 1874, 'sports', 'https://images.unsplash.com/photo-1602143407391-40552dea702e?w=500', 4.5, TRUE, FALSE, 0),
('Laptop Stand', 'Adjustable aluminum laptop stand for better ergonomics.', 2999, 'electronics', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500', 4.6, TRUE, FALSE, 0),
('Sunglasses', 'Polarized sunglasses with UV protection and stylish design.', 11999, 'fashion', 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500', 4.4, TRUE, TRUE, 25),
('Bluetooth Speaker', 'Portable bluetooth speaker with 360-degree sound and waterproof design.', 5249, 'electronics', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 4.7, TRUE, FALSE, 0),
('Gym Bag', 'Spacious gym bag with separate shoe compartment and wet pocket.', 4124, 'sports', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', 4.3, TRUE, FALSE, 0);

-- Insert sample FAQs
INSERT INTO faqs (question, answer, category, sort_order) VALUES
('How can I track my order?', 'You can track your order by visiting the "Track Order" section and entering your order number. You can also find tracking information in your order confirmation email.', 'general', 1),
('What is your return policy?', 'We offer a 30-day return policy for most items. Products must be unused and in original packaging. Please contact our customer service team to initiate a return.', 'returns', 2),
('How long does shipping take?', 'Standard shipping typically takes 5-7 business days, while express shipping takes 2-3 business days. International shipping may take 10-15 business days.', 'shipping', 3),
('What payment methods do you accept?', 'We accept UPI, PayPal, Credit/Debit Cards, and Cash on Delivery (COD).', 'payment', 4),
('How do I cancel my order?', 'Orders can be cancelled within 2 hours of placement. After this time, please contact our customer service team for assistance.', 'orders', 5),
('Do you offer international shipping?', 'Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.', 'shipping', 6);

-- Database setup completed
