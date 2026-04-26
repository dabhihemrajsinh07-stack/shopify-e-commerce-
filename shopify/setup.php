<?php
// Database Setup Script for Shopify Clone
// This script creates the database and all necessary tables

header('Content-Type: text/plain');

// Database configuration
$host = 'localhost';
$dbname = 'shopify_db';
$username = 'root';
$password = '';

try {
    // Connect to MySQL (without selecting database)
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "=== Shopify Clone Database Setup ===\n\n";
    
    // Create database if it doesn't exist
    $pdo->exec("CREATE DATABASE IF NOT EXISTS $dbname CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    echo "Database '$dbname' created or already exists.\n";
    
    // Select the database
    $pdo->exec("USE $dbname");
    echo "Database selected.\n\n";
    
    // Create tables
    $tables = [
        // Users table
        "CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            phone VARCHAR(20),
            avatar VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )",
        
        // User sessions table
        "CREATE TABLE IF NOT EXISTS user_sessions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            token VARCHAR(255) UNIQUE NOT NULL,
            expires TIMESTAMP NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )",
        
        // Products table
        "CREATE TABLE IF NOT EXISTS products (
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
        )",
        
        // Orders table
        "CREATE TABLE IF NOT EXISTS orders (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            order_number VARCHAR(50) UNIQUE NOT NULL,
            total_amount DECIMAL(10,2) NOT NULL,
            status ENUM('processing', 'shipped', 'in-transit', 'delivered', 'cancelled') DEFAULT 'processing',
            payment_method VARCHAR(100),
            shipping_address JSON,
            tracking_number VARCHAR(100),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )",
        
        // Order items table
        "CREATE TABLE IF NOT EXISTS order_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT NOT NULL,
            product_id INT NOT NULL,
            product_name VARCHAR(255) NOT NULL,
            quantity INT NOT NULL,
            price DECIMAL(10,2) NOT NULL,
            total_price DECIMAL(10,2) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
        )",
        
        // Order tracking table
        "CREATE TABLE IF NOT EXISTS order_tracking (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT NOT NULL,
            tracking_number VARCHAR(100) UNIQUE NOT NULL,
            status VARCHAR(50) NOT NULL,
            location VARCHAR(255),
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
        )",
        
        // Tracking history table
        "CREATE TABLE IF NOT EXISTS tracking_history (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT NOT NULL,
            status VARCHAR(50) NOT NULL,
            location VARCHAR(255),
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
        )",
        
        // Support requests table
        "CREATE TABLE IF NOT EXISTS support_requests (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            subject VARCHAR(255) NOT NULL,
            message TEXT NOT NULL,
            category VARCHAR(100) DEFAULT 'general',
            status ENUM('pending', 'in-progress', 'resolved', 'closed') DEFAULT 'pending',
            response TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )",
        
        // Newsletter subscribers table
        "CREATE TABLE IF NOT EXISTS newsletter_subscribers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status ENUM('active', 'unsubscribed') DEFAULT 'active',
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )",
        
        // FAQs table
        "CREATE TABLE IF NOT EXISTS faqs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            question VARCHAR(255) NOT NULL,
            answer TEXT NOT NULL,
            category VARCHAR(100) DEFAULT 'general',
            sort_order INT DEFAULT 0,
            status ENUM('active', 'inactive') DEFAULT 'active',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )"
    ];
    
    // Create each table
    foreach ($tables as $sql) {
        $pdo->exec($sql);
    }
    echo "All tables created successfully.\n\n";
    
    // Check if products already exist
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM products");
    $stmt->execute();
    $productCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
    
    if ($productCount == 0) {
        echo "Inserting sample data...\n";
        
        // Insert sample products
        $products = [
            ['Wireless Headphones', 'Premium wireless headphones with noise cancellation and 30-hour battery life.', 5999, 'electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 4.5, 1, 1, 0],
            ['Smart Watch', 'Advanced fitness tracking, heart rate monitoring, and smartphone integration.', 22499, 'electronics', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 4.8, 1, 1, 10],
            ['Leather Backpack', 'Genuine leather backpack with laptop compartment and multiple pockets.', 9749, 'fashion', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 4.3, 1, 0, 0],
            ['Running Shoes', 'Lightweight running shoes with advanced cushioning technology.', 6749, 'sports', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 4.6, 1, 1, 15],
            ['Coffee Maker', 'Programmable coffee maker with thermal carafe and auto-shutoff.', 11249, 'home', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500', 4.4, 0, 0, 0],
            ['Yoga Mat', 'Non-slip yoga mat with extra cushioning for comfort.', 2249, 'sports', 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500', 4.7, 1, 0, 20],
            ['Desk Lamp', 'LED desk lamp with adjustable brightness and color temperature.', 3449, 'home', 'https://images.unsplash.com/photo-1534993238969-6ca9f2d49b15?w=500', 4.2, 1, 0, 0],
            ['Water Bottle', 'Insulated stainless steel water bottle keeps drinks cold for 24 hours.', 1874, 'sports', 'https://images.unsplash.com/photo-1602143407391-40552dea702e?w=500', 4.5, 1, 0, 0],
            ['Laptop Stand', 'Adjustable aluminum laptop stand for better ergonomics.', 2999, 'electronics', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500', 4.6, 1, 0, 0],
            ['Sunglasses', 'Polarized sunglasses with UV protection and stylish design.', 11999, 'fashion', 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500', 4.4, 1, 1, 25],
            ['Bluetooth Speaker', 'Portable bluetooth speaker with 360-degree sound and waterproof design.', 5249, 'electronics', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 4.7, 1, 0, 0],
            ['Gym Bag', 'Spacious gym bag with separate shoe compartment and wet pocket.', 4124, 'sports', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', 4.3, 1, 0, 0]
        ];
        
        $stmt = $pdo->prepare("INSERT INTO products (name, description, price, category, image, rating, in_stock, featured, discount) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        
        foreach ($products as $product) {
            $stmt->execute($product);
        }
        echo "Sample products inserted.\n";
        
        // Insert sample FAQs
        $faqs = [
            ['How can I track my order?', 'You can track your order by visiting the "Track Order" section and entering your order number. You can also find tracking information in your order confirmation email.', 'general', 1],
            ['What is your return policy?', 'We offer a 30-day return policy for most items. Products must be unused and in original packaging. Please contact our customer service team to initiate a return.', 'returns', 2],
            ['How long does shipping take?', 'Standard shipping typically takes 5-7 business days, while express shipping takes 2-3 business days. International shipping may take 10-15 business days.', 'shipping', 3],
            ['What payment methods do you accept?', 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay.', 'payment', 4],
            ['How do I cancel my order?', 'Orders can be cancelled within 2 hours of placement. After this time, please contact our customer service team for assistance.', 'orders', 5],
            ['Do you offer international shipping?', 'Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.', 'shipping', 6]
        ];
        
        $stmt = $pdo->prepare("INSERT INTO faqs (question, answer, category, sort_order) VALUES (?, ?, ?, ?)");
        
        foreach ($faqs as $faq) {
            $stmt->execute($faq);
        }
        echo "Sample FAQs inserted.\n";
    } else {
        echo "Sample data already exists. Skipping data insertion.\n";
    }
    
    echo "\n=== Database Setup Complete! ===\n";
    echo "Database: $dbname\n";
    echo "Tables: 10\n";
    echo "Sample Products: 12\n";
    echo "Sample FAQs: 6\n\n";
    echo "You can now access your Shopify Clone website at: http://localhost/shopify/\n";
    
} catch(PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "\nPlease check your MySQL credentials and ensure the server is running.\n";
}
?>
