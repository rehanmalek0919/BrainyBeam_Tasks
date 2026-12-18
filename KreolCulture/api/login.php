<?php
declare(strict_types=1);
require_once __DIR__ . '/../shared/bootstrap.php';
header('Content-Type: application/json; charset=utf-8');
function jsonResponse(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(405, [
        'status' => 'error',
        'message' => 'Method not allowed'
    ]);
}
$email = strtolower(trim($_POST['email'] ?? ''));
$password = $_POST['password'] ?? '';
$csrf = $_POST['csrf'] ?? '';
if (
    !is_string($csrf) ||
    !hash_equals($_SESSION['csrf'] ?? '', $csrf)
) {
    jsonResponse(419, [
        'status' => 'error',
        'message' => 'Invalid security token'
    ]);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) ||
    !is_string($password) || $password === '') {
    jsonResponse(422, [
        'status' => 'error',
        'message' => 'Valid email and password are required'
    ]);
}
try {
    $query = db()->prepare(
        'SELECT id, name, email, password, role
         FROM users WHERE email = ?'
    );
    $query->execute([$email]);
    $user = $query->fetch(PDO::FETCH_ASSOC);
    if (!$user || !password_verify($password, $user['password'])) {
        jsonResponse(401, [
            'status' => 'error',
            'message' => 'Incorrect email or password'
        ]);
    }
    session_regenerate_id(true);
    unset($user['password']);
    $_SESSION['user'] = $user;
    jsonResponse(200, [
        'status' => 'success',
        'message' => 'Login successful',
        'user' => $user,
        'redirect' => $user['role'] === 'admin'
            ? BASE_URL . '/web-admin/index.php'
            : BASE_URL . '/user-panel/index.php'
    ]);

} catch (Throwable $e) {
    jsonResponse(500, [
        'status' => 'error',
        'message' => 'Internal server error'
    ]);
}