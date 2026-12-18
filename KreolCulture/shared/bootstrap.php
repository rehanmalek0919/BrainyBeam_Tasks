<?php
declare(strict_types=1);
require_once __DIR__ . '/../config/config.php';
if (session_status() === PHP_SESSION_NONE) session_start();

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $dir = dirname(DB_PATH);
    if (!is_dir($dir)) mkdir($dir, 0777, true);
    $pdo = new PDO('sqlite:' . DB_PATH);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec('PRAGMA foreign_keys = ON');
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE, password TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user', created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )");
    $pdo->exec("CREATE TABLE IF NOT EXISTS stories (
        id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE, summary TEXT NOT NULL,
        content TEXT NOT NULL, author TEXT NOT NULL DEFAULT 'KreolCulture',
        status TEXT NOT NULL DEFAULT 'published', created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )");
    $count = (int)$pdo->query('SELECT COUNT(*) FROM stories')->fetchColumn();
    if ($count === 0) {
        $insert = $pdo->prepare('INSERT INTO stories (title,slug,summary,content) VALUES (?,?,?,?)');
        $insert->execute(['Welcome to KreolCulture','welcome-to-kreolculture','Discover stories, culture and community.','Welcome to KreolCulture. This is a sample story. Replace this content with your company-approved stories.']);
        $insert->execute(['Culture connects us','culture-connects-us','A short sample story about culture and community.','Culture brings people together through shared experiences, memories and traditions.']);
    }
    return $pdo;
}
function e(string $value): string { return htmlspecialchars($value, ENT_QUOTES, 'UTF-8'); }
function go(string $path): never {
    header('Location: ' . BASE_URL . $path);
    exit;
}
function require_login(): void {
    if (!current_user()) {
        go('/public/login.php');
    }
}
function current_user(): ?array { return $_SESSION['user'] ?? null; }
function require_admin(): void {
    require_login();
    if (($_SESSION['user']['role'] ?? '') !== 'admin') { http_response_code(403); exit('Access denied. Admin only.'); }
}
function csrf_token(): string {
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf'];
}
function check_csrf(): void {
    if (!hash_equals($_SESSION['csrf'] ?? '', $_POST['csrf'] ?? '')) {
        http_response_code(419); exit('Invalid form token. Refresh and try again.');
    }
}