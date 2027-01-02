var exponent = 3;

export var polyIn = (/** @param {number} e */ function custom(e) {
  e = +e;

  /** @param {number} t */
  function polyIn(t) {
    return polyInValue(t, e);
  }

  polyIn.exponent = custom;

  return polyIn;
})(exponent);

export var polyOut = (/** @param {number} e */ function custom(e) {
  e = +e;

  /** @param {number} t */
  function polyOut(t) {
    return polyOutValue(t, e);
  }

  polyOut.exponent = custom;

  return polyOut;
})(exponent);

export var polyInOut = (/** @param {number} e */ function custom(e) {
  e = +e;

  /** @param {number} t */
  function polyInOut(t) {
    return polyInOutValue(t, e);
  }

  polyInOut.exponent = custom;

  return polyInOut;
})(exponent);

/**
 * @param {number} t
 * @param {number} e
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires 0 < e && e <= 10
 * @ensures t !== 0 || result === 0
 * @ensures 0 <= result && result <= 1
 */
function polyInValue(t, e) {
  return Math.pow(t, e);
}

/**
 * @param {number} t
 * @param {number} e
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires 0 < e && e <= 10
 * @ensures t !== 1 || result === 1
 * @ensures 0 <= result && result <= 1
 */
function polyOutValue(t, e) {
  return 1 - Math.pow(1 - t, e);
}

/**
 * @param {number} t
 * @param {number} e
 * @returns {number}
 * @requires 0 <= t && t <= 1
 * @requires 0 < e && e <= 10
 * @ensures t !== 0 || result === 0
 * @ensures t !== 1 || result === 1
 */
function polyInOutValue(t, e) {
  t *= 2;
  return (t <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
}
