const nameInput = document.getElementById("name");
const output = document.getElementById("out");
const button = document.getElementById("btn");
function greet() {
    const name = nameInput.value.trim();
    output.textContent = name
        ? `Welcome, ${name}!`
        : "Please enter your name.";
}
button.addEventListener("click", greet);
nameInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") greet();
});