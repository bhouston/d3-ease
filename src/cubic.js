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
  return t * t * t;
}

export function cubicOut(t) {
  return --t * t * t + 1;
}

export function cubicInOut(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}
