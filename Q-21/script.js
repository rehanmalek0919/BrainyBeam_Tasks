let count = 0;
const show = document.getElementById("count");
function update() {
    show.textContent = count;
}
document.getElementById("inc").onclick = () => {
    count++;
    update();
};
document.getElementById("dec").onclick = () => {
    if (count > 0) {
        count--;
        update();
    }
};
document.getElementById("reset").onclick = () => {
    count = 0;
    update();
};