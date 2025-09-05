// calc1.js – Core Calculator Logic

document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("calcDisplay");
  const buttons = document.querySelectorAll(".num-btn, .op-btn, .func-btn");
  const equalBtn = document.getElementById("equalBtn");

  // Button click handler
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;

      if (!action) return;

      switch (action) {
        case "AC":
          display.value = "";
          break;
        case "back":
          display.value = display.value.slice(0, -1);
          break;
        case "=":
          calculateResult();
          break;
        default:
          display.value += action;
      }
    });
  });

  // Calculate function with shake animation
  function calculateResult() {
    try {
      // Evaluate expression safely
      let expr = display.value.replace(/×/g, "*").replace(/÷/g, "/");
      let result = Function('"use strict";return (' + expr + ')')();

      // Format result: remove unnecessary decimals
      if (Number.isInteger(result)) {
        display.value = result;
      } else {
        display.value = parseFloat(result.toFixed(6));
      }

      // Shake animation
      display.classList.add("shake");
      setTimeout(() => display.classList.remove("shake"), 300);
    } catch (err) {
      display.value = "Error!";
      display.classList.add("shake");
      setTimeout(() => display.classList.remove("shake"), 300);
    }
  }
});