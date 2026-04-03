/**
 * Formats a number using the Indian numbering system
 * e.g. 11745250000 → "11,74,52,50,000.00"
 */
export const formatIndianNumber = (num) => {
  if (num === 0 || num === null || num === undefined) return "0.00";
  const sign = num < 0 ? "-" : "";
  const [intPart, dec] = Math.abs(num).toFixed(2).split(".");
  const len = intPart.length;
  let result = len <= 3 ? intPart : intPart.slice(len - 3);
  let remaining = len <= 3 ? "" : intPart.slice(0, len - 3);
  while (remaining.length > 2) {
    result = remaining.slice(-2) + "," + result;
    remaining = remaining.slice(0, -2);
  }
  if (remaining) result = remaining + "," + result;
  return sign + result + "." + dec;
};
