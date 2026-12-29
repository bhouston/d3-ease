import {tpmt} from "./math.js";

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 1 || result === 1
 */
export function expIn(t) {
  return tpmt(1 - +t);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 */
export function expOut(t) {
  return 1 - tpmt(t);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0.5 || result === 0.5
 */
export function expInOut(t) {
  t *= 2;
  return (t <= 1 ? tpmt(1 - t) : 2 - tpmt(t - 1)) / 2;
}
