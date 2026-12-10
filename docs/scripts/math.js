/**
 * Pure math utility functions.
 * No side effects, no DOM access, no global state.
 */

/**
 * Sum of two addends. Kept here so every component calculates results the same way.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function add(a, b) {
  return a + b;
}

/**
 * Difference a − b (first grade: a ≥ b, so the result is never negative).
 * @param {number} a - minuend
 * @param {number} b - subtrahend
 * @returns {number}
 */
export function subtract(a, b) {
  return a - b;
}

/**
 * Splits a number 0–99 into tens and units: 48 → { tens: 4, units: 8 }.
 * @param {number} n
 * @returns {{ tens: number, units: number }}
 */
export function placeValue(n) {
  return { tens: Math.floor(n / 10), units: n % 10 };
}

/**
 * Reads a whole number typed by the child.
 * @param {string} raw - input value, e.g. "12" or ""
 * @returns {number|null} the number, or null when the field is empty / not a number
 */
export function parseNumber(raw) {
  const value = parseInt(raw, 10);
  return Number.isNaN(value) ? null : value;
}

/**
 * Clamps a number between min and max (inclusive).
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Shuffles an array in place using Fisher-Yates and returns it.
 * @template T
 * @param {T[]} arr
 * @returns {T[]}
 */
export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
