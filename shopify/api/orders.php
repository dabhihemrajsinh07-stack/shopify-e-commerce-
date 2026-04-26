<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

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

// Authenticate user
function authenticateUser() {
    global $pdo;
    
    $headers = getallheaders();
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    
    if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
        $token = $matches[1];
        
        try {
            $stmt = $pdo->prepare("
                SELECT u.* FROM users u 
                JOIN user_sessions s ON u.id = s.user_id 
                WHERE s.token = ? AND s.expires > NOW()
            ");
            $stmt->execute([$token]);
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch(PDOException $e) {
            return null;
        }
    }
    
    return null;
}

// Handle requests
$action = $_GET['action'] ?? '';

switch($action) {
    case 'create':
        createOrder();
        break;
    case 'track':
        trackOrder();
        break;
    case 'history':
        getOrderHistory();
        break;
    case 'details':
        getOrderDetails();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function createOrder() {
    global $pdo;
    
    $user = authenticateUser();
    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'Authentication required']);
        return;
    }
    
    $data = json_decode(file_get_contents('php://input'), true);
    $items = $data['items'] ?? [];
    $total = $data['total'] ?? 0;
    $shippingAddress = $data['shipping_address'] ?? [];
    $paymentMethod = $data['payment_method'] ?? '';
    
    if (empty($items)) {
        echo json_encode(['success' => false, 'message' => 'No items in order']);
        return;
    }
    
    try {
        $pdo->beginTransaction();
        
        // Generate order number
        $orderNumber = 'ORD-' . strtoupper(uniqid());
        
        // Create order
        $stmt = $pdo->prepare("
            INSERT INTO orders (user_id, order_number, total_amount, status, payment_method, shipping_address, created_at) 
            VALUES (?, ?, ?, 'processing', ?, ?, NOW())
        ");
        $stmt->execute([
            $user['id'], 
            $orderNumber, 
            $total, 
            $paymentMethod, 
            json_encode($shippingAddress)
        ]);
        
        $orderId = $pdo->lastInsertId();
        
        // Add order items
        $stmt = $pdo->prepare("
            INSERT INTO order_items (order_id, product_id, product_name, quantity, price, total_price) 
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        
        foreach ($items as $item) {
            $itemTotal = $item['price'] * $item['quantity'];
            $stmt->execute([
                $orderId,
                $item['id'],
                $item['name'],
                $item['quantity'],
                $item['price'],
                $itemTotal
            ]);
        }
        
        // Create tracking record
        $trackingNumber = 'TRK' . strtoupper(uniqid());
        $stmt = $pdo->prepare("
            INSERT INTO order_tracking (order_id, tracking_number, status, created_at) 
            VALUES (?, ?, 'order_placed', NOW())
        ");
        $stmt->execute([$orderId, $trackingNumber]);
        
        $pdo->commit();
        
        echo json_encode([
            'success' => true,
            'message' => 'Order created successfully',
            'order_number' => $orderNumber,
            'tracking_number' => $trackingNumber
        ]);
        
    } catch(PDOException $e) {
        $pdo->rollBack();
        echo json_encode(['success' => false, 'message' => 'Order creation failed']);
    }
}

function trackOrder() {
    global $pdo;
    
    $orderNumber = $_GET['order_number'] ?? '';
    $trackingNumber = $_GET['tracking_number'] ?? '';
    
    if (empty($orderNumber) && empty($trackingNumber)) {
        echo json_encode(['success' => false, 'message' => 'Order number or tracking number required']);
        return;
    }
    
    try {
        $stmt = $pdo->prepare("
            SELECT o.*, ot.tracking_number, ot.status as tracking_status, ot.updated_at 
            FROM orders o 
            LEFT JOIN order_tracking ot ON o.id = ot.order_id 
            WHERE o.order_number = ? OR ot.tracking_number = ?
        ");
        $stmt->execute([$orderNumber, $trackingNumber]);
        $order = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$order) {
            echo json_encode(['success' => false, 'message' => 'Order not found']);
            return;
        }
        
        // Get order items
        $stmt = $pdo->prepare("SELECT * FROM order_items WHERE order_id = ?");
        $stmt->execute([$order['id']]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Get tracking history
        $stmt = $pdo->prepare("
            SELECT * FROM tracking_history 
            WHERE order_id = ? 
            ORDER BY created_at ASC
        ");
        $stmt->execute([$order['id']]);
        $history = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // If no history exists, create default timeline
        if (empty($history)) {
            $history = [
                [
                    'status' => 'order_placed',
                    'description' => 'Order has been placed and is being processed',
                    'location' => 'Processing Center',
                    'created_at' => $order['created_at']
                ]
            ];
        }
        
        echo json_encode([
            'success' => true,
            'order' => [
                'order_number' => $order['order_number'],
                'tracking_number' => $order['tracking_number'],
                'status' => $order['status'],
                'total_amount' => $order['total_amount'],
                'created_at' => $order['created_at'],
                'estimated_delivery' => date('Y-m-d', strtotime($order['created_at'] . ' +5 days')),
                'items' => $items,
                'tracking_history' => $history
            ]
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Tracking failed']);
    }
}

function getOrderHistory() {
    global $pdo;
    
    $user = authenticateUser();
    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'Authentication required']);
        return;
    }
    
    try {
        $stmt = $pdo->prepare("
            SELECT o.*, ot.tracking_number 
            FROM orders o 
            LEFT JOIN order_tracking ot ON o.id = ot.order_id 
            WHERE o.user_id = ? 
            ORDER BY o.created_at DESC
        ");
        $stmt->execute([$user['id']]);
        $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode([
            'success' => true,
            'orders' => $orders
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Failed to fetch order history']);
    }
}

function getOrderDetails() {
    global $pdo;
    
    $user = authenticateUser();
    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'Authentication required']);
        return;
    }
    
    $orderId = $_GET['order_id'] ?? '';
    
    if (empty($orderId)) {
        echo json_encode(['success' => false, 'message' => 'Order ID required']);
        return;
    }
    
    try {
        // Verify order belongs to user
        $stmt = $pdo->prepare("
            SELECT o.*, ot.tracking_number 
            FROM orders o 
            LEFT JOIN order_tracking ot ON o.id = ot.order_id 
            WHERE o.id = ? AND o.user_id = ?
        ");
        $stmt->execute([$orderId, $user['id']]);
        $order = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$order) {
            echo json_encode(['success' => false, 'message' => 'Order not found']);
            return;
        }
        
        // Get order items
        $stmt = $pdo->prepare("SELECT * FROM order_items WHERE order_id = ?");
        $stmt->execute([$orderId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Get tracking history
        $stmt = $pdo->prepare("
            SELECT * FROM tracking_history 
            WHERE order_id = ? 
            ORDER BY created_at ASC
        ");
        $stmt->execute([$orderId]);
        $history = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode([
            'success' => true,
            'order' => [
                'id' => $order['id'],
                'order_number' => $order['order_number'],
                'tracking_number' => $order['tracking_number'],
                'status' => $order['status'],
                'total_amount' => $order['total_amount'],
                'payment_method' => $order['payment_method'],
                'shipping_address' => json_decode($order['shipping_address'], true),
                'created_at' => $order['created_at'],
                'items' => $items,
                'tracking_history' => $history
            ]
        ]);
        
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Failed to fetch order details']);
    }
}
?>
