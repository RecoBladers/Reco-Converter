// ================================
// calcbutton.js – Ultra Cool Reco Calculator Button
// Handles click navigation
// ================================

document.addEventListener("DOMContentLoaded", () => {
  // Get the button element
  const button = document.getElementById("calcbutton");
  if (!button) return; // safety check if element is missing

  // Click event
  button.addEventListener("click", () => {
    // Navigate to calculator page
    window.location.href = "calculator.html";

    // Optional: add a small feedback animation (shake)
    button.style.transform = "scale(0.95) rotate(-1deg)";
    setTimeout(() => {
      button.style.transform = "";
    }, 150);
  });
});