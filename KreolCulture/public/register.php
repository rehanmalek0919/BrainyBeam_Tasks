<?php
require_once __DIR__.'/../shared/bootstrap.php';
$error='';
if ($_SERVER['REQUEST_METHOD']==='POST') {
 check_csrf(); $name=trim($_POST['name']??''); $email=strtolower(trim($_POST['email']??'')); 
 $pass=$_POST['password']??'';
 if ($name==='' || !filter_var($email,FILTER_VALIDATE_EMAIL) || 
 strlen($pass)<8) $error='Enter a name, valid email and password of at least 8 characters.';
 else { try { $q=db()->prepare("INSERT INTO users(name,email,password) VALUES(?,?,?)"); 
 $q->execute([$name,$email,password_hash($pass,PASSWORD_DEFAULT)]); go('/public/login.php'); } 
 catch(PDOException $ex) {$error='This email may already be registered.';} }
}

$pageTitle='Register'; require_once __DIR__.'/../shared/header.php'; ?>
<h1>Create account</h1><?php if($error): ?><p class="error"><?= e($error) ?></p>
    <?php endif; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
<label>Name</label>
<input name="name" placeholder="Enter your name" required>
<label>Email</label>
<input type="email" name="email" placeholder="Enter your email" required>
<label>Password (minimum 8 characters)</label>
<input type="password" name="password" minlength="8" placeholder="Enter password" required>
<button>Create account</button>
</form>
<?php require_once __DIR__.'/../shared/footer.php'; ?>