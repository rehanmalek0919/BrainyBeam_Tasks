<?php
require_once __DIR__.'/../shared/bootstrap.php';
header('Content-Type: application/json; charset=utf-8');
try { db(); echo json_encode(['status'=>'ok','message'=>'KreolCulture API is running']); }
catch(Throwable $e){ http_response_code(500); 
echo json_encode(['status'=>'error','message'=>'Service unavailable']); }