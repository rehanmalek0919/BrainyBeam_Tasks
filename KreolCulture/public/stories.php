<?php
require_once __DIR__.'/../shared/bootstrap.php';
$stories = db()->query("SELECT title,slug,summary,author,created_at FROM stories WHERE status='published' ORDER BY id DESC")->fetchAll(PDO::FETCH_ASSOC);
$pageTitle='Stories | KreolCulture'; require_once __DIR__.'/../shared/header.php';
?>
<h1>Stories</h1><div class="grid">
<?php foreach($stories as $s): ?><article class="card"><h3><?= e($s['title']) ?>
</h3><p><?= e($s['summary']) ?></p>
<p class="muted">By <?= e($s['author']) ?> · <?= e($s['created_at']) ?></p>
<a class="btn" href="<?= BASE_URL ?>/public/story.php?slug=<?= urlencode($s['slug']) ?>">Read story</a>
</article><?php endforeach; ?>
<?php if (!$stories): ?><p>No published stories yet.</p>
<?php endif; ?>
</div>
<?php require_once __DIR__.'/../shared/footer.php'; ?>