// Day 1 — Report Repair
// Find two entries and then three entries whose sum is 2020; return each product.
// Strategy: nested loops enumerate distinct positions. This is O(n^2) and O(n^3).
// Number parsing docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
// Array iteration docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array

function solve(input) {
  const numbers = input.trim().split(/\s+/).map(Number);

  let pairProduct = null;
  for (let i = 0; i < numbers.length && pairProduct === null; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === 2020) {
        pairProduct = numbers[i] * numbers[j];
        break;
      }
    }
  }

  let tripleProduct = null;
  for (let i = 0; i < numbers.length && tripleProduct === null; i++) {
    for (let j = i + 1; j < numbers.length && tripleProduct === null; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        if (numbers[i] + numbers[j] + numbers[k] === 2020) {
          tripleProduct = numbers[i] * numbers[j] * numbers[k];
          break;
        }
      }
    }
  }
  return [pairProduct, tripleProduct];
}

module.exports = { solve };
