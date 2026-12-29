import {quadIn} from "./quad.js";

/**
 * VerifyScript contract.
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures 0 <= result && result <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 * @ensures t !== 0.5 || result === 0.125
 */
export function cubicIn(t) {
  return quadIn(t) * t;
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function cubicOut(t) {
  --t;
  return t * t * t + 1;
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function cubicInOut(t) {
  t *= 2;
  if (t <= 1) return t * t * t / 2;
  t -= 2;
  return (t * t * t + 2) / 2;
}
