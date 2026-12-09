// ===== 5. Progress bar: +25% for each filled field =====
const fields = document.querySelectorAll("#signup input, #signup select");
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const statusMsg = document.getElementById("status");

function updateProgress() {
    let filled = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });
    const value = filled * 25;
    bar.style.width = value + "%";
    percent.textContent = value + "%";
    statusMsg.textContent = (value === 100) ? "Ready to submit!" : "";
}

fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// ===== Form submit: show a confirmation instead of reloading =====
document.getElementById("signup").addEventListener("submit", function (event) {
    event.preventDefault();
    statusMsg.textContent = "Thank you for joining KampusFit!";
    this.reset();
    bar.style.width = "0";
    percent.textContent = "0%";
});

// ===== 3. Contact button: open an e-mail to the coach =====
const contactBtn = document.getElementById("contact");
if (contactBtn) {
    contactBtn.addEventListener("click", function () {
        window.location.href = "mailto:kampusfit@example.com?subject=KampusFit%20Enquiry";
    });
}