const b1 = 4 / 11,
    b2 = 6 / 11,
    b3 = 8 / 11,
    b4 = 3 / 4,
    b5 = 9 / 11,
    b6 = 10 / 11,
    b7 = 15 / 16,
    b8 = 21 / 22,
    b9 = 63 / 64,
    b0 = 1 / b1 / b1;

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function bounceIn(t) {
  return 1 - bounceOut(1 - t);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function bounceOut(t) {
  t = +t;
  if (t < b1) return b0 * t * t;
  if (t < b3) {
    t -= b2;
    return b0 * t * t + b4;
  }
  if (t < b6) {
    t -= b5;
    return b0 * t * t + b7;
  }
  t -= b8;
  return b0 * t * t + b9;
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function bounceInOut(t) {
  t *= 2;
  return (t <= 1 ? 1 - bounceOut(1 - t) : bounceOut(t - 1) + 1) / 2;
}
