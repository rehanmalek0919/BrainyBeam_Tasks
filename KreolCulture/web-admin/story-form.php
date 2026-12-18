<?php
require_once __DIR__.'/../shared/bootstrap.php'; require_admin(); 
$pdo=db(); 
$id=(int)($_GET['id']??0); 
$story=['title'=>'','slug'=>'','summary'=>'','content'=>'','author'=>'KreolCulture','status'=>'published'];
if($id)
    {$q=$pdo->prepare('SELECT * FROM stories WHERE id=?');
$q->execute([$id]);$story=$q->fetch(PDO::FETCH_ASSOC) ?: $story;}
$error='';
if($_SERVER['REQUEST_METHOD']==='POST'){
 check_csrf(); $title=trim($_POST['title']??''); 
 $slug=strtolower(trim($_POST['slug']??'')); 
 $slug=preg_replace('/[^a-z0-9-]+/','-',$slug); 
 $summary=trim($_POST['summary']??''); 
 $content=trim($_POST['content']??''); 
 $author=trim($_POST['author']??'KreolCulture'); 
 $status=($_POST['status']??'published')==='draft'?'draft':'published';
 if(!$title||!$slug||!$summary||!$content){$error='Please complete all required fields.';}
 else {try 
 {if($id)
 {$q=$pdo->prepare('UPDATE stories SET title=?,slug=?,summary=?,content=?,author=?,status=? WHERE id=?');
 $q->execute([$title,$slug,$summary,$content,$author,$status,$id]);}
 else{$q=$pdo->prepare('INSERT INTO stories(title,slug,summary,content,author,status) 
 VALUES(?,?,?,?,?,?)');$q->execute([$title,$slug,$summary,$content,$author,$status]);}
 go('/web-admin/index.php');}catch(PDOException $ex){$error='Could not save. Check that the story slug is unique.';}}
}
$pageTitle=$id?'Edit Story':'Add Story'; require_once __DIR__.'/../shared/header.php'; ?>
<h1><?= e($pageTitle) ?>
</h1><?php if($error): ?>
    <p class="error"><?= e($error) ?>
</p><?php endif; ?>
<form method="post">
    <input type="hidden" name="csrf" value="<?= csrf_token() ?>">
    <label>Title</label>
    <input name="title" value="<?= e($story['title']) ?>" required>
    <label>Slug (example: my-first-story)</label>
    <input name="slug" value="<?= e($story['slug']) ?>" required>
    <label>Summary</label><textarea name="summary" required>
        <?= e($story['summary']) ?></textarea>
        <label>Story content</label>
        <textarea name="content" required><?= e($story['content']) ?></textarea>
        <label>Author</label><input name="author" value="<?= e($story['author']) ?>">
        <label>Status</label><select name="status">
            <option value="published" <?= $story['status']==='published'?'selected':'' ?>>Published</option>
            <option value="draft" <?= $story['status']==='draft'?'selected':'' ?>>Draft</option>
        </select><button>Save story</button>
    </form>
<?php require_once __DIR__.'/../shared/footer.php'; ?>