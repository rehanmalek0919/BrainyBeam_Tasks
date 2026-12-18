const out = document.getElementById("out");
document.getElementById("btn").addEventListener("click", () => {
    const value = document.getElementById("num").value;
    if (value === "" || !Number.isFinite(Number(value))) {
        out.className = "out err";
        out.textContent = "Please enter a valid number.";
        return;
    }
    const num = Number(value);
    if (!Number.isInteger(num)) {
        out.className = "out err";
        out.textContent = "Enter a whole number.";
        return;
    }
    out.className = "out ok";
    out.textContent = `${num} is ${num % 2 === 0 ? "Even" : "Odd"}.`;
});