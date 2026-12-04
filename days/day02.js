// Day 2 — Password Philosophy
// Part 1 counts occurrences; Part 2 treats the two numbers as 1-based positions
// and requires exactly one position to contain the required character (XOR).
// String.match docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
// String indexing docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String

function solve(input) {
  const rows = input.trim().split(/\r?\n/);
  let validByCount = 0;
  let validByPosition = 0;

  for (const row of rows) {
    const match = row.match(/^(\d+)-(\d+) ([a-z]): ([a-z]+)$/i);
    if (!match) throw new Error(`Invalid password policy row: ${row}`);
    const [, minText, maxText, letter, password] = match;
    const min = Number(minText);
    const max = Number(maxText);

    // Split into characters, filter matching letters, and count the matches.
    const count = password.split("").filter((character) => character === letter).length;
    if (count >= min && count <= max) validByCount++;

    // Puzzle positions start at 1; JavaScript string indexes start at 0.
    // !== is boolean exclusive-or here: one true and one false is valid.
    const firstMatches = password[min - 1] === letter;
    const secondMatches = password[max - 1] === letter;
    if (firstMatches !== secondMatches) validByPosition++;
  }

  return [validByCount, validByPosition];
}

module.exports = { solve };
