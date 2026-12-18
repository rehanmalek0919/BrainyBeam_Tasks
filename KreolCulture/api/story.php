<?php
require_once __DIR__.'/../shared/bootstrap.php';
header('Content-Type: application/json; charset=utf-8');
$slug=trim($_GET['slug']??'');
$q=db()->prepare("SELECT title,slug,summary,content,author,created_at FROM stories WHERE slug=? AND status='published'");
$q->execute([$slug]); $story=$q->fetch(PDO::FETCH_ASSOC);
if(!$story){http_response_code(404);echo json_encode(['success'=>false,'message'=>'Story not found']);exit;}
echo json_encode(['success'=>true,'data'=>$story], JSON_UNESCAPED_UNICODE);