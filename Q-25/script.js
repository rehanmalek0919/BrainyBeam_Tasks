const btn = document.getElementById("theme");
function apply(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    btn.textContent =
        theme === "dark" ? "Switch to Light" : "Switch to Dark";
}
apply(localStorage.getItem("theme") || "light");
btn.addEventListener("click", () => {
    const next = document.body.classList.contains("dark")
        ? "light"
        : "dark";
    localStorage.setItem("theme", next);
    apply(next);
});