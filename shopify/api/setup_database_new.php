<?php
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
    
    // Drop existing database and create new one
    $pdo->exec("DROP DATABASE IF EXISTS $dbname");
    echo "Old database '$dbname' deleted.\n";
    
    // Create new database
    $pdo->exec("CREATE DATABASE $dbname");
    echo "New database '$dbname' created.\n";
    
    // Select the database
    $pdo->exec("USE $dbname");
    
    // Create tables with enhanced schema
    $tables = [
        // Users table - enhanced with more fields
        "CREATE TABLE IF NOT EXISTS users (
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
        
        // Orders table - enhanced with payment tracking
        "CREATE TABLE IF NOT EXISTS orders (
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
        )",
        
        // Order items table
        "CREATE TABLE IF NOT EXISTS order_items (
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
        )",
        
        // Payments table - new table for detailed payment tracking
        "CREATE TABLE IF NOT EXISTS payments (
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
        )",
        
        // User addresses table - for saving multiple addresses
        "CREATE TABLE IF NOT EXISTS user_addresses (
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
    echo "All tables created successfully.\n";
    
    // Insert sample data
    insertSampleData($pdo);
    
    echo "\n========================================\n";
    echo "DATABASE SETUP COMPLETED SUCCESSFULLY!\n";
    echo "========================================\n";
    echo "\nNew Tables Created:\n";
    echo "- users (with enhanced address fields)\n";
    echo "- user_sessions\n";
    echo "- products\n";
    echo "- orders (with payment tracking)\n";
    echo "- order_items\n";
    echo "- payments (NEW - detailed payment tracking)\n";
    echo "- user_addresses (NEW - multiple addresses per user)\n";
    echo "- order_tracking\n";
    echo "- tracking_history\n";
    echo "- support_requests\n";
    echo "- newsletter_subscribers\n";
    echo "- faqs\n";
    
} catch(PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}

function insertSampleData($pdo) {
    echo "\nInserting sample data...\n";
    
    // Insert sample users
    $users = [
        ['John Doe', 'john@example.com', password_hash('password123', PASSWORD_DEFAULT), '9876543210', '123 Main St, Delhi', 'Delhi', 'Delhi', '110001'],
        ['Jane Smith', 'jane@example.com', password_hash('password123', PASSWORD_DEFAULT), '9876543211', '456 Park Ave, Mumbai', 'Mumbai', 'Maharashtra', '400001']
    ];
    
    $stmt = $pdo->prepare("INSERT INTO users (name, email, password, phone, address, city, state, pincode) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    foreach ($users as $user) {
        $stmt->execute($user);
    }
    echo "Sample users inserted.\n";
    
    // Insert sample products
    $products = [
        ['Wireless Headphones', 'Premium wireless headphones with noise cancellation', 5999, 'electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 4.5, 1, 1, 0],
        ['Smart Watch', 'Advanced fitness tracking and smartphone integration', 22499, 'electronics', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 4.8, 1, 1, 10],
        ['Leather Backpack', 'Genuine leather backpack with laptop compartment', 9749, 'fashion', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 4.3, 1, 0, 0],
        ['Running Shoes', 'Lightweight running shoes with advanced cushioning', 6749, 'sports', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 4.6, 1, 1, 15],
        ['Coffee Maker', 'Programmable coffee maker with thermal carafe', 11249, 'home', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500', 4.4, 0, 0, 0],
        ['Yoga Mat', 'Non-slip yoga mat with extra cushioning', 2249, 'sports', 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500', 4.7, 1, 0, 20],
        ['Desk Lamp', 'LED desk lamp with adjustable brightness', 3449, 'home', 'https://images.unsplash.com/photo-1534993238969-6ca9f2d49b15?w=500', 4.2, 1, 0, 0],
        ['Water Bottle', 'Insulated stainless steel water bottle', 1874, 'sports', 'https://images.unsplash.com/photo-1602143407391-40552dea702e?w=500', 4.5, 1, 0, 0],
        ['Laptop Stand', 'Adjustable aluminum laptop stand', 2999, 'electronics', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500', 4.6, 1, 0, 0],
        ['Sunglasses', 'Polarized sunglasses with UV protection', 11999, 'fashion', 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500', 4.4, 1, 1, 25],
        ['Bluetooth Speaker', 'Portable bluetooth speaker with 360-degree sound', 5249, 'electronics', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 4.7, 1, 0, 0],
        ['Gym Bag', 'Spacious gym bag with shoe compartment', 4124, 'sports', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', 4.3, 1, 0, 0]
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
        ['What payment methods do you accept?', 'We accept UPI, PayPal, Credit/Debit Cards, and Cash on Delivery (COD).', 'payment', 4],
        ['How do I cancel my order?', 'Orders can be cancelled within 2 hours of placement. After this time, please contact our customer service team for assistance.', 'orders', 5],
        ['Do you offer international shipping?', 'Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.', 'shipping', 6]
    ];
    
    $stmt = $pdo->prepare("INSERT INTO faqs (question, answer, category, sort_order) VALUES (?, ?, ?, ?)");
    foreach ($faqs as $faq) {
        $stmt->execute($faq);
    }
    echo "Sample FAQs inserted.\n";
    
    echo "Sample data insertion completed.\n";
}
?>
