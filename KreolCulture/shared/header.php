<?php require_once __DIR__ . '/bootstrap.php'; $user = current_user(); ?>
<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($pageTitle ?? APP_NAME) ?></title><link rel="stylesheet" href="<?= BASE_URL ?>/assets/style.css"></head><body>
<header class="top"><a class="brand" href="<?= BASE_URL ?>/public/index.php">KreolCulture</a>
<nav><a href="<?= BASE_URL ?>/public/stories.php">Stories</a>
<?php if ($user): ?><a href="<?= BASE_URL ?>/user-panel/index.php">My Panel</a><?php if ($user['role']==='admin'): ?><a href="<?= BASE_URL ?>/web-admin/index.php">Admin</a><?php endif; ?><a href="<?= BASE_URL ?>/public/logout.php">Logout</a>
<?php else: ?><a href="<?= BASE_URL ?>/public/login.php">Login</a><a href="<?= BASE_URL ?>/public/register.php">Register</a><?php endif; ?></nav></header><main class="container">