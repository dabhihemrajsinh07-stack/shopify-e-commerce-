<?php
header('Content-Type: application/json');

// Database configuration
$host = 'localhost';
$dbname = 'shopify_db';
$username = 'root';
$password = '';

$tests = [];

// Test 1: Check PHP version
$tests['php_version'] = [
    'status' => 'info',
    'message' => 'PHP Version: ' . phpversion()
];

// Test 2: Database connection
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $tests['database_connection'] = [
        'status' => 'success',
        'message' => 'Connected to database successfully'
    ];
    
    // Test 3: Check if tables exist
    $tables = ['users', 'orders', 'order_items', 'payments', 'products'];
    foreach ($tables as $table) {
        try {
            $stmt = $pdo->query("SELECT 1 FROM $table LIMIT 1");
            $tests["table_$table"] = [
                'status' => 'success',
                'message' => "Table '$table' exists"
            ];
        } catch (Exception $e) {
            $tests["table_$table"] = [
                'status' => 'error',
                'message' => "Table '$table' missing: " . $e->getMessage()
            ];
        }
    }
    
    // Test 4: Check sample data
    try {
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
        $userCount = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        $tests['sample_data'] = [
            'status' => 'success',
            'message' => "Found $userCount users in database"
        ];
    } catch (Exception $e) {
        $tests['sample_data'] = [
            'status' => 'error',
            'message' => 'Error checking sample data: ' . $e->getMessage()
        ];
    }
    
} catch(PDOException $e) {
    $tests['database_connection'] = [
        'status' => 'error',
        'message' => 'Database connection failed: ' . $e->getMessage()
    ];
}

// Determine overall status
$hasErrors = false;
foreach ($tests as $test) {
    if ($test['status'] === 'error') {
        $hasErrors = true;
        break;
    }
}

echo json_encode([
    'success' => !$hasErrors,
    'tests' => $tests,
    'message' => $hasErrors ? 'Some tests failed. Please check the errors above.' : 'All tests passed!'
], JSON_PRETTY_PRINT);
?>
