// main1.js

document.addEventListener("DOMContentLoaded", () => {
  const inputValue = document.getElementById("inputValue");
  const fromUnit = document.getElementById("fromUnit");
  const toUnit = document.getElementById("toUnit");
  const convertBtn = document.getElementById("convertBtn");
  const resultsDiv = document.getElementById("results");

  // Main convert button action
  convertBtn.addEventListener("click", () => {
    const value = parseFloat(inputValue.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (isNaN(value)) {
      resultsDiv.innerHTML = `<p class="error">⚠️ Please enter a number</p>`;
      return;
    }
    if (!from || !to) {
      resultsDiv.innerHTML = `<p class="error">⚠️ Please select both units</p>`;
      return;
    }
    if (from === to) {
      resultsDiv.innerHTML = `<p class="info">ℹ️ Same units selected → ${value} ${to}</p>`;
      return;
    }

    // Call main2.js for length/weight/volume and main3.js for temperature
    let result = null;
    if (["m","cm","mm","km","inch","ft","yard"].includes(from) &&
        ["m","cm","mm","km","inch","ft","yard"].includes(to)) {
      result = convertLength(value, from, to);
    } else if (["kg","g","mg","lb","oz","t","st"].includes(from) &&
               ["kg","g","mg","lb","oz","t","st"].includes(to)) {
      result = convertWeight(value, from, to);
    } else if (["l","ml","m3","cm3","gal","qt","pt"].includes(from) &&
               ["l","ml","m3","cm3","gal","qt","pt"].includes(to)) {
      result = convertVolume(value, from, to);
    } else if (["c","f","k","r","ré","del"].includes(from) &&
               ["c","f","k","r","ré","del"].includes(to)) {
      result = convertTemperature(value, from, to);
    } else {
      resultsDiv.innerHTML = `<p class="error">⚠️ Incompatible units! (e.g. cannot convert kg → cm)</p>`;
      return;
    }

    // Show result
    resultsDiv.innerHTML = `<p class="success">${formatNumber(value)} ${from} = <b>${formatNumber(result)}</b> ${to}</p>`;
  });
});