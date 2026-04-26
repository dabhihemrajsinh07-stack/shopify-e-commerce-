<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Database configuration
$host = 'localhost';
$dbname = 'shopify_db';
$username = 'root';
$password = '';

try {
    // Connect to database
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get POST data
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!$data) {
        echo json_encode(['success' => false, 'message' => 'No data received']);
        exit;
    }
    
    // Validate required fields
    $required = ['user_id', 'order_number', 'total_amount', 'subtotal', 'payment_method', 'items'];
    foreach ($required as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            echo json_encode(['success' => false, 'message' => "Missing required field: $field"]);
            exit;
        }
    }
    
    // Validate user_id is a valid integer
    $userId = intval($data['user_id']);
    if ($userId <= 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid user ID: ' . $data['user_id']]);
        exit;
    }
    
    // Update data with validated user_id
    $data['user_id'] = $userId;
    
    // Begin transaction
    $pdo->beginTransaction();
    
    // Insert order
    $orderStmt = $pdo->prepare("
        INSERT INTO orders (
            user_id, order_number, total_amount, subtotal, shipping_cost, 
            discount_amount, status, payment_method, payment_status, 
            shipping_address, billing_address, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");
    
    $orderStmt->execute([
        $data['user_id'],
        $data['order_number'],
        $data['total_amount'],
        $data['subtotal'],
        $data['shipping_cost'] ?? 0,
        $data['discount_amount'] ?? 0,
        $data['status'] ?? 'pending',
        $data['payment_method'],
        $data['payment_status'] ?? 'pending',
        $data['shipping_address'] ?? '',
        $data['billing_address'] ?? '',
        $data['notes'] ?? ''
    ]);
    
    $orderId = $pdo->lastInsertId();
    
    // Insert order items
    $itemStmt = $pdo->prepare("
        INSERT INTO order_items (
            order_id, product_id, product_name, product_image, 
            quantity, price, discount, total_price
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");
    
    foreach ($data['items'] as $item) {
        $itemStmt->execute([
            $orderId,
            $item['product_id'] ?? 0,
            $item['name'],
            $item['image'] ?? '',
            $item['quantity'],
            $item['price'],
            $item['discount'] ?? 0,
            $item['total_price'] ?? ($item['price'] * $item['quantity'])
        ]);
    }
    
    // Insert payment record
    $paymentStmt = $pdo->prepare("
        INSERT INTO payments (
            order_id, user_id, payment_method, payment_type, 
            amount, payment_status, payment_details
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
    ");
    
    // Determine payment type (compatible with older PHP versions)
    switch($data['payment_method']) {
        case 'upi':
            $paymentType = 'upi';
            break;
        case 'paypal':
            $paymentType = 'paypal';
            break;
        case 'creditcard':
            $paymentType = 'creditcard';
            break;
        case 'cod':
            $paymentType = 'cod';
            break;
        default:
            $paymentType = 'other';
    }
    
    $paymentDetails = json_encode([
        'order_number' => $data['order_number'],
        'items_count' => count($data['items']),
        'shipping_cost' => $data['shipping_cost'] ?? 0,
        'discount' => $data['discount_amount'] ?? 0
    ]);
    
    $paymentStmt->execute([
        $orderId,
        $data['user_id'],
        $data['payment_method'],
        $paymentType,
        $data['total_amount'],
        $data['payment_status'] ?? 'pending',
        $paymentDetails
    ]);
    
    // Commit transaction
    $pdo->commit();
    
    echo json_encode([
        'success' => true,
        'message' => 'Order saved successfully',
        'order_id' => $orderId,
        'order_number' => $data['order_number']
    ]);
    
} catch(PDOException $e) {
    // Rollback transaction on error
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
} catch(Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>
