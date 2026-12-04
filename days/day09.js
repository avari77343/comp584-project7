// Day 9 — Encoding Error
// A value is valid when two distinct numbers among the previous preamble entries
// sum to it. Then find a contiguous range summing to the invalid value.
// Set docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// Array.slice docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
// Math.min/max docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math

function findInvalid(numbers, preambleLength) {
  for (let i = preambleLength; i < numbers.length; i++) {
    const previous = numbers.slice(i - preambleLength, i);
    const seen = new Set();
    let valid = false;
    for (const value of previous) {
      if (seen.has(numbers[i] - value)) {
        valid = true;
        break;
      }
      seen.add(value);
    }
    if (!valid) return numbers[i];
  }
  return null;
}

function findWeakness(numbers, target) {
  // A sliding window works because the puzzle input values are positive:
  // expand the right edge while below target, shrink the left edge while above.
  let left = 0;
  let sum = 0;
  for (let right = 0; right < numbers.length; right++) {
    sum += numbers[right];
    while (sum > target && left < right) sum -= numbers[left++];
    if (sum === target && right - left >= 1) {
      const range = numbers.slice(left, right + 1);
      return Math.min(...range) + Math.max(...range);
    }
  }
  return null;
}

function solve(input, options = {}) {
  const numbers = input.trim().split(/\s+/).map(Number);
  // Official puzzle input uses 25; the sample uses 5. Tests pass this option.
  const preambleLength = options.preambleLength ?? 25;
  const invalid = findInvalid(numbers, preambleLength);
  return [invalid, findWeakness(numbers, invalid)];
}

module.exports = { solve, findInvalid, findWeakness };
