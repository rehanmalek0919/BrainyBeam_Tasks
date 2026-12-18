const out = document.getElementById("out");
document.getElementById("btn").addEventListener("click", () => {
    const marks = [...document.querySelectorAll(".m")].map(i => i.value);
    out.className = "out err";
    if (marks.some(m => m === "" || isNaN(m) || Number(m) < 0 || Number(m) > 100)) {
        out.textContent = "Enter valid marks between 0 and 100.";
        return;
    }
    const total = marks.reduce((sum, m) => sum + Number(m), 0);
    const percentage = total / marks.length;
    let grade;
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 40) grade = "D";
    else grade = "F";
    const pass = marks.every(m => Number(m) >= 35) && percentage >= 40;
    out.className = "out " + (pass ? "ok" : "err");
    out.textContent =
        `Total: ${total}/${marks.length * 100}\n` +
        `Percentage: ${percentage.toFixed(2)}%\n` +
        `Grade: ${grade}\n` +
        `Status: ${pass ? "PASS" : "FAIL"}`;
}); 