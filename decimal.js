// decimal.js

/**
 * Format numbers smartly:
 * - If integer → no decimals
 * - If decimal → up to 4 decimals (trim trailing zeros)
 */
function formatNumber(num) {
    if (num === null || isNaN(num)) return null;

    // If whole number
    if (Number.isInteger(Number(num))) {
        return Number(num).toString();
    }

    // For decimals → max 4 decimal places, trim trailing zeros
    return parseFloat(Number(num).toFixed(4)).toString();
}