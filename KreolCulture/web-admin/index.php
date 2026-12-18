<?php
require_once __DIR__.'/../shared/bootstrap.php'; require_admin();
$pageTitle='Admin Panel'; require_once __DIR__.'/../shared/header.php';
$stories=db()->query('SELECT id,title,slug,status,created_at FROM stories ORDER BY id DESC')->fetchAll(PDO::FETCH_ASSOC); ?>
<h1>Admin Panel</h1><p>Manage published stories.</p>
<a class="btn" href="<?= BASE_URL ?>/web-admin/story-form.php">Add story</a>
<div class="panel"><table>
    <tr>
        <th>Title</th>
        <th>Status</th>
        <th>Action</th>
    </tr><?php foreach($stories as $s): ?>
    <tr>
        <td><?= e($s['title']) ?></td>
        <td><?= e($s['status']) ?></td>
        <td><a href="<?= BASE_URL ?>/web-admin/story-form.php?id=<?= (int)$s['id'] ?>">Edit</a></td>
    </tr><?php endforeach; ?>
</table>
</div>
<?php require_once __DIR__.'/../shared/footer.php'; ?>