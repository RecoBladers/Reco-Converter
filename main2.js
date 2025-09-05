// main2.js

// ✅ LENGTH CONVERTER
function convertLength(value, from, to) {
  const units = {
    m: 1,
    cm: 0.01,
    mm: 0.001,
    km: 1000,
    inch: 0.0254,
    ft: 0.3048,
    yard: 0.9144,
  };

  if (!(from in units) || !(to in units)) return null;

  // Convert 'from' to meters first → then to 'to'
  const inMeters = value * units[from];
  return (inMeters / units[to]).toFixed(5);
}

// ✅ WEIGHT CONVERTER
function convertWeight(value, from, to) {
  const units = {
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    lb: 0.453592,
    oz: 0.0283495,
    t: 1000,   // metric ton
    st: 6.35029, // stone
  };

  if (!(from in units) || !(to in units)) return null;

  // Convert 'from' to kilograms first → then to 'to'
  const inKg = value * units[from];
  return (inKg / units[to]).toFixed(5);
}

// ✅ VOLUME CONVERTER
function convertVolume(value, from, to) {
  const units = {
    l: 1,
    ml: 0.001,
    m3: 1000,
    cm3: 0.001,
    gal: 3.78541,  // US gallon
    qt: 0.946353,  // US quart
    pt: 0.473176,  // US pint
  };

  if (!(from in units) || !(to in units)) return null;

  // Convert 'from' to liters first → then to 'to'
  const inLiters = value * units[from];
  return (inLiters / units[to]).toFixed(5);
}