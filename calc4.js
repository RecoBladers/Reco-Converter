// ================================
// calc4.js – Advanced Calculator Logic
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const advButtons = document.querySelectorAll("#advancedContainer .func-btn");
  const display = document.getElementById("calcDisplay");

  if (!advButtons || !display) return;

  // Factorial helper
  function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }

  advButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      let current = parseFloat(display.value) || 0;

      try {
        switch(action) {
          case "sin":
            display.value = Math.sin(current);
            break;
          case "cos":
            display.value = Math.cos(current);
            break;
          case "tan":
            display.value = Math.tan(current);
            break;
          case "√":
            display.value = Math.sqrt(current);
            break;
          case "x²":
            display.value = Math.pow(current,2);
            break;
          case "x³":
            display.value = Math.pow(current,3);
            break;
          case "1/x":
            display.value = 1/current;
            break;
          case "log":
            display.value = Math.log10(current);
            break;
          case "ln":
            display.value = Math.log(current);
            break;
          case "e^x":
            display.value = Math.exp(current);
            break;
          case "10^x":
            display.value = Math.pow(10,current);
            break;
          case "abs":
            display.value = Math.abs(current);
            break;
          case "!":
            display.value = factorial(current);
            break;
          default:
            break;
        }
      } catch(e) {
        display.value = "Error";
      }
    });
  });
});