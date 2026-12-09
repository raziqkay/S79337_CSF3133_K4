/* ===== Automatic slideshow ===== */
let slideIndex = 0;
function showSlides() {
  let slides = document.getElementsByClassName("slide");   // Error 3 fixed
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";          // Error 4 fixed
  setTimeout(showSlides, 3000);                            // Error 5 fixed
}
showSlides();

/* ===== Progress bar: Join, percentage text, full message, Reset ===== */
let progress = 0;
const joinBtn = document.getElementById("join");           // Error 6 fixed
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const fullMsg = document.getElementById("full-msg");

// Update bar width, text, message and button state
function updateProgress() {
  bar.style.width = progress + "%";                        // Error 8 fixed
  percent.textContent = progress + "%";
  if (progress >= 100) {
    fullMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    fullMsg.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {                                    // Error 7 fixed
    progress += 10;
    updateProgress();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});

/* ===== FAQ: each item opens and closes independently ===== */
const buttons = document.querySelectorAll(".collapsible"); // Error 9 fixed
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;                  // the answer below this button
    if (panel.style.display === "block") {                 // Error 10 fixed
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});