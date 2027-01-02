var overshoot = 1.70158;

export var backIn = (/** @param {number} s */ function custom(s) {
  s = +s;

  /** @param {number} t */
  function backIn(t) {
    return backInValue(t, s);
  }

  backIn.overshoot = custom;

  return backIn;
})(overshoot);

export var backOut = (/** @param {number} s */ function custom(s) {
  s = +s;

  /** @param {number} t */
  function backOut(t) {
    return backOutValue(t, s);
  }

  backOut.overshoot = custom;

  return backOut;
})(overshoot);

export var backInOut = (/** @param {number} s */ function custom(s) {
  s = +s;

  /** @param {number} t */
  function backInOut(t) {
    return backInOutValue(t, s);
  }

  backInOut.overshoot = custom;

  return backInOut;
})(overshoot);

/**
 * @param {number} t
 * @param {number} s
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires -10 <= s && s <= 10
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
function backInValue(t, s) {
  t = +t;
  return t * t * (s * (t - 1) + t);
}

/**
 * @param {number} t
 * @param {number} s
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires -10 <= s && s <= 10
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
function backOutValue(t, s) {
  --t;
  return t * t * ((t + 1) * s + t) + 1;
}

/**
 * @param {number} t
 * @param {number} s
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires -10 <= s && s <= 10
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
function backInOutValue(t, s) {
  t *= 2;
  if (t < 1) return (t * t * ((s + 1) * t - s)) / 2;
  t -= 2;
  return (t * t * ((s + 1) * t + s) + 2) / 2;
}
