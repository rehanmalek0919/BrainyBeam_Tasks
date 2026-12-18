<?php
require_once __DIR__ . '/../shared/bootstrap.php';
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
require_login();
if (current_user()['role'] !== 'user') {
    go('/web-admin/index.php');
}
$pageTitle = 'My Panel';
require_once __DIR__ . '/../shared/header.php';
?>
<section class="panel">
    <h1>Welcome, <?= e(current_user()['name']) ?></h1>
    <p>This is your user dashboard.</p>
    <a class="btn" href="<?= BASE_URL ?>/public/stories.php">
        Browse Stories
    </a>
</section>
<?php require_once __DIR__ . '/../shared/footer.php'; ?>