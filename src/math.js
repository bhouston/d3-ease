// tpmt is two power minus ten times t scaled to [0,1]
/**
 * @param {number} x
 * @returns {number}
 * @requires 0 <= x && x <= 1
 * @ensures x !== 0 || result === 1
 * @ensures -0.001 <= result && result <= 1
 */
export function tpmt(x) {
  return (Math.pow(2, -10 * x) - 0.0009765625) * 1.0009775171065494;
}
