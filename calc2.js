// calc2.js – Advanced Functions & Toggle

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleAdvanced");
  const advancedContainer = document.getElementById("advancedContainer");
  const display = document.getElementById("calcDisplay");

  // Toggle advanced container
  toggleBtn.addEventListener("click", () => {
    if (advancedContainer.style.display === "none") {
      advancedContainer.style.display = "grid";
      toggleBtn.textContent = "Less ▴";
    } else {
      advancedContainer.style.display = "none";
      toggleBtn.textContent = "More ▾";
    }
  });

  // Advanced buttons logic
  const advButtons = advancedContainer.querySelectorAll("button.func-btn");

  advButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      let val = parseFloat(display.value);

      if (display.value === "") return;

      switch (action) {
        case "√":
          display.value = Math.sqrt(val);
          break;
        case "x²":
          display.value = Math.pow(val, 2);
          break;
        case "sin":
          display.value = Math.sin(val * Math.PI / 180); // degrees to radians
          break;
        case "cos":
          display.value = Math.cos(val * Math.PI / 180);
          break;
        case "tan":
          display.value = Math.tan(val * Math.PI / 180);
          break;
        case "log":
          display.value = Math.log10(val);
          break;
        case "ln":
          display.value = Math.log(val);
          break;
        case "!":
          display.value = factorial(val);
          break;
        default:
          break;
      }

      // Shake animation for advanced calculation
      display.classList.add("shake");
      setTimeout(() => display.classList.remove("shake"), 300);
    });
  });

  // Factorial helper
  function factorial(n) {
    if (n < 0) return "Error!";
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) {
      res *= i;
    }
    return res;
  }
});