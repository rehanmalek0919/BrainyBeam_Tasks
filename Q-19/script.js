const dob = document.getElementById("dob");
const out = document.getElementById("out");
dob.max = new Date().toLocaleDateString("en-CA");
document.getElementById("btn").addEventListener("click", () => {
    if (!dob.value) {
        out.className = "out err";
        out.textContent = "Select your date of birth.";
        return;
    }
    const birth = new Date(dob.value + "T00:00:00");
    const now = new Date();
    if (birth > now) {
        out.className = "out err";
        out.textContent = "Future dates are not allowed.";
        return;
    }
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    out.className = "out ok";
    out.textContent = `Age: ${years} years, ${months} months, ${days} days`;
});