/**
 * @param {number} t
 * @returns {number}
 * @requires 1 - t * t >= 0
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function circleIn(t) {
  return 1 - Math.sqrt(1 - t * t);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 1 - (t - 1) * (t - 1) >= 0
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function circleOut(t) {
  --t;
  return Math.sqrt(1 - t * t);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires t * 2 > 1 || 1 - (t * 2) * (t * 2) >= 0
 * @requires t * 2 <= 1 || 1 - (t * 2 - 2) * (t * 2 - 2) >= 0
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function circleInOut(t) {
  t *= 2;
  if (t <= 1) return (1 - Math.sqrt(1 - t * t)) / 2;
  t -= 2;
  return (Math.sqrt(1 - t * t) + 1) / 2;
}
