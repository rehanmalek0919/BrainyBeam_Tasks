const sets = {
    up: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lo: "abcdefghijklmnopqrstuvwxyz",
    nu: "0123456789",
    sy: "!@#$%^&*()-_=+[]{}<>?"
};
const out = document.getElementById("out");
const pw = document.getElementById("pw");
const length = document.getElementById("length");
length.addEventListener("input", () => {
    document.getElementById("len").textContent = length.value;
});
document.getElementById("gen").addEventListener("click", () => {
    let chars = "";
    for (const k in sets) {
        if (document.getElementById(k).checked) {
            chars += sets[k];
        }
    }
    if (!chars) {
        out.className = "out err";
        out.textContent = "Select at least one option.";
        pw.value = "";
        return;
    }
    let p = "";
    for (let i = 0; i < length.value; i++) {
        p += chars[Math.floor(Math.random() * chars.length)];
    }
    pw.value = p;
    out.className = "out";
    out.textContent = "Password generated successfully!";
});
document.getElementById("copy").addEventListener("click", async () => {
    if (!pw.value) {
        out.className = "out err";
        out.textContent = "Generate a password first.";
        return;
    }
    try {
        await navigator.clipboard.writeText(pw.value);
        out.className = "out ok";
        out.textContent = "Copied!";
    } catch {
        out.className = "out err";
        out.textContent = "Copy failed.";
    }
});