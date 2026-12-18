<?php
require_once __DIR__.'/../shared/bootstrap.php';
header('Content-Type: application/json; charset=utf-8');
$rows=db()->query("SELECT title,slug,summary,author,created_at FROM stories WHERE status='published' ORDER BY id DESC")->fetchAll(PDO::FETCH_ASSOC);
echo json_encode(['success'=>true,'data'=>$rows], JSON_UNESCAPED_UNICODE);