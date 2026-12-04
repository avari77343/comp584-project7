// Day 5 — Binary Boarding
// F/L represent binary zero and B/R represent binary one. Parsing the resulting
// base-2 string gives a seat ID; the missing seat is the gap between neighbors.
// String.replace docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// Number.parseInt docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt
// Array.sort docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort

function seatId(code) {
  const binary = code.replace(/[FL]/g, "0").replace(/[BR]/g, "1");
  return Number.parseInt(binary, 2);
}

function solve(input) {
  const ids = input.trim().split(/\r?\n/).map(seatId).sort((a, b) => a - b);
  let missing = null;

  for (let i = 1; i < ids.length; i++) {
    if (ids[i] - ids[i - 1] === 2) {
      missing = ids[i] - 1;
      break;
    }
  }
  return [Math.max(...ids), missing];
}

module.exports = { solve, seatId };
