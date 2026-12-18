<?php
require_once __DIR__ . '/../shared/bootstrap.php';
$pageTitle = 'Login';
require_once __DIR__ . '/../shared/header.php';
?>
<section class="panel">
    <h1>Login</h1>
    <p id="loginMessage" class="error" style="display:none;"></p>
    <form id="loginForm">
        <input
            type="hidden"
            name="csrf"
            value="<?= e(csrf_token()) ?>"
        >
        <label>Email</label>
        <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
        >
        <label>Password</label>
        <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
        >
        <button type="submit" id="loginButton">Login</button>
    </form>
</section>
<script>
document.getElementById('loginForm').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = this;
    const button = document.getElementById('loginButton');
    const message = document.getElementById('loginMessage');
    button.disabled = true;
    button.textContent = 'Please wait...';
    message.style.display = 'none';
    try {
        const response = await fetch('../api/login.php', {
            method: 'POST',
            body: new URLSearchParams(new FormData(form)),
            credentials: 'same-origin'
        });
        const result = await response.json();
        console.log("API Response:", result);
        if (result.status === "success" && result.redirect) {
        window.location.assign(result.redirect);
        return;
    }
    message.textContent = result.message || "Login failed.";
    message.style.display = "block";
        message.textContent = result.message || 'Login failed.';
        message.style.display = 'block';
    } catch (error) {
        message.textContent = 'Unable to connect to the server.';
        message.style.display = 'block';
    }
    button.disabled = false;
    button.textContent = 'Login';
});
</script>
<?php require_once __DIR__ . '/../shared/footer.php'; ?>