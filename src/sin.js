const pi = Math.PI,
    halfPi = pi / 2;

/**
 * @param {number} t
 * @returns {number}
 * @requires Number.isFinite(t * halfPi)
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
export function sinIn(t) {
  return (+t === 1) ? 1 : 1 - Math.cos(t * halfPi);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires Number.isFinite(t * halfPi)
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 */
export function sinOut(t) {
  return Math.sin(t * halfPi);
}

/**
 * @param {number} t
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @ensures t !== 0 || result === 0
 */
export function sinInOut(t) {
  return (1 - Math.cos(pi * t)) / 2;
}
