/**
 * VerifyScript contract.
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures 0 <= result && result <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 * @ensures t !== 0.5 || result === 0.25
 */
export function quadIn(t) {
  return t * t;
}

/**
 * VerifyScript contract.
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 * @ensures t !== 0.5 || result === 0.75
 */
export function quadOut(t) {
  return t * (2 - t);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function quadInOut(t) {
  t *= 2;
  if (t <= 1) return t * t / 2;
  --t;
  return (t * (2 - t) + 1) / 2;
}
