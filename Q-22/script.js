const clock = document.getElementById("clock");
const fmt = document.getElementById("fmt");
const pad = n => String(n).padStart(2, "0");
function tick() {
    const d = new Date();
    let h = d.getHours();
    let suffix = "";
    if (fmt.checked) {
        suffix = h >= 12 ? " PM" : " AM";
        h = h % 12 || 12;
    }
    clock.textContent =
        `${pad(h)}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${suffix}`;
}
tick();
setInterval(tick, 1000);