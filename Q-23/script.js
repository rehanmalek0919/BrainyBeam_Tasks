const txt = document.getElementById("txt");
const MAX = 200;
txt.addEventListener("input", () => {
    const t = txt.value.trim();
    document.getElementById("c").textContent =
        txt.value.length;
    document.getElementById("w").textContent =
        t ? t.split(/\s+/).length : 0;
    document.getElementById("r").textContent =
        MAX - txt.value.length;
});