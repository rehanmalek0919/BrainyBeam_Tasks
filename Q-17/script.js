const out = document.getElementById("out");
function calculate(op) {
    const a = document.getElementById("a").value;
    const b = document.getElementById("b").value;
    out.className = "out err";
    if (a === "" || b === "" || isNaN(a) || isNaN(b)) {
        out.textContent = "Enter valid numbers.";
        return;
    }
    const x = Number(a);
    const y = Number(b);
    let result;
    switch (op) {
        case "+":
            result = x + y;
            break;
        case "-":
            result = x - y;
            break;
        case "*":
            result = x * y;
            break;
        case "/":
            if (y === 0) {
                out.textContent = "Cannot divide by zero.";
                return;
            }
            result = x / y;
            break;
    }
    out.className = "out ok";
    out.textContent = `Result: ${result}`;
}
document.querySelectorAll("[data-op]").forEach(button => {
    button.addEventListener("click", () => {
        calculate(button.dataset.op);
    });
});