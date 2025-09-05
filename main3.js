// main3.js
// Temperature Converter with 6 scales (C, F, K, R, Re, D)

function convertTemperature(value, from, to) {
  if (from === to) return value.toFixed(2);

  // Step 1: Convert FROM → Celsius
  let inCelsius;
  switch (from) {
    case "C": // Celsius
      inCelsius = value;
      break;
    case "F": // Fahrenheit
      inCelsius = (value - 32) * 5 / 9;
      break;
    case "K": // Kelvin
      inCelsius = value - 273.15;
      break;
    case "R": // Rankine
      inCelsius = (value - 491.67) * 5 / 9;
      break;
    case "Re": // Réaumur
      inCelsius = value * 5 / 4;
      break;
    case "D": // Delisle
      inCelsius = 100 - value * 2 / 3;
      break;
    default:
      return null;
  }

  // Step 2: Convert Celsius → TO
  let result;
  switch (to) {
    case "C": // Celsius
      result = inCelsius;
      break;
    case "F": // Fahrenheit
      result = (inCelsius * 9 / 5) + 32;
      break;
    case "K": // Kelvin
      result = inCelsius + 273.15;
      break;
    case "R": // Rankine
      result = (inCelsius + 273.15) * 9 / 5;
      break;
    case "Re": // Réaumur
      result = inCelsius * 4 / 5;
      break;
    case "D": // Delisle
      result = (100 - inCelsius) * 3 / 2;
      break;
    default:
      return null;
  }

  return result.toFixed(2);
}