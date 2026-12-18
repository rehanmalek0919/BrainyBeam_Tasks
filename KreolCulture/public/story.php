<?php
require_once __DIR__.'/../shared/bootstrap.php';
$slug = trim($_GET['slug'] ?? '');
$stmt = db()->prepare("SELECT * FROM stories WHERE slug=? AND status='published'"); $stmt->execute([$slug]); 
$story=$stmt->fetch(PDO::FETCH_ASSOC);
if (!$story) { http_response_code(404); }
$pageTitle= $story ? $story['title'].' | KreolCulture' : 'Story not found'; require_once __DIR__.'/../shared/header.php';
if (!$story): ?><h1>Story not found</h1>
<p>This story may have been removed or is not published.</p>
<?php else: ?><article class="panel"><h1><?= e($story['title']) ?></h1>
    <p class="muted">By <?= e($story['author']) ?> · <?= e($story['created_at']) ?></p>
    <p><?= nl2br(e($story['content'])) ?></p></article><?php endif; ?>
<a href="<?= BASE_URL ?>/public/stories.php">← Back to stories</a>
<?php require_once __DIR__.'/../shared/footer.php'; ?>