<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration
$host = 'localhost';
$dbname = 'shopify_db';
$username = 'root';
$password = '';

// Connect to database
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit();
}

// Handle requests
$action = $_GET['action'] ?? '';

switch($action) {
    case 'contact':
        handleContact();
        break;
    case 'newsletter':
        handleNewsletter();
        break;
    case 'faqs':
        getFAQs();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function handleContact() {
    global $pdo;
    
    $data = json_decode(file_get_contents('php://input'), true);
    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $subject = $data['subject'] ?? '';
    $message = $data['message'] ?? '';
    $category = $data['category'] ?? 'general';
    
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        echo json_encode(['success' => false, 'message' => 'All fields are required']);
        return;
    }
    
    try {
        // Insert support request
        $stmt = $pdo->prepare("
            INSERT INTO support_requests (name, email, subject, message, category, status, created_at) 
            VALUES (?, ?, ?, ?, ?, 'pending', NOW())
        ");
        $stmt->execute([$name, $email, $subject, $message, $category]);
        
        $requestId = $pdo->lastInsertId();
        
        // Send email notification (in real implementation)
        $to = 'support@shopify.com';
        $emailSubject = "New Support Request: $subject";
        $emailBody = "
            Name: $name\n
            Email: $email\n
            Category: $category\n
            Subject: $subject\n
            Message: $message\n
            Request ID: $requestId
        ";
        
        // mail($to, $emailSubject, $emailBody);
        
        echo json_encode([
            'success' => true,
            'message' => 'Support request submitted successfully',
            'request_id' => $requestId
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Failed to submit support request']);
    }
}

function handleNewsletter() {
    global $pdo;
    
    $data = json_decode(file_get_contents('php://input'), true);
    $email = $data['email'] ?? '';
    
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Valid email is required']);
        return;
    }
    
    try {
        // Check if email already exists
        $stmt = $pdo->prepare("SELECT id FROM newsletter_subscribers WHERE email = ?");
        $stmt->execute([$email]);
        
        if ($stmt->fetch()) {
            echo json_encode(['success' => false, 'message' => 'Email already subscribed']);
            return;
        }
        
        // Add to newsletter
        $stmt = $pdo->prepare("
            INSERT INTO newsletter_subscribers (email, subscribed_at, status) 
            VALUES (?, NOW(), 'active')
        ");
        $stmt->execute([$email]);
        
        echo json_encode([
            'success' => true,
            'message' => 'Successfully subscribed to newsletter'
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Failed to subscribe to newsletter']);
    }
}

function getFAQs() {
    global $pdo;
    
    try {
        $stmt = $pdo->prepare("
            SELECT * FROM faqs 
            WHERE status = 'active' 
            ORDER BY sort_order ASC
        ");
        $stmt->execute();
        $faqs = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode([
            'success' => true,
            'faqs' => $faqs
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Failed to fetch FAQs']);
    }
}
?>
