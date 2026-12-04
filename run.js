// Run one day's solution using its private puzzle input file.
// Usage: node run.js 1 [optional-input-file]
const fs = require("node:fs");
const path = require("node:path");

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 10) {
  console.error("Usage: node run.js <day 1-10> [input-file]");
  process.exit(1);
}

const inputPath = process.argv[3] || path.join(__dirname, "inputs", `day${day}.txt`);
if (!fs.existsSync(inputPath)) {
  console.error(`Input file not found: ${inputPath}`);
  console.error(`Place your Advent of Code input at inputs/day${day}.txt.`);
  process.exit(1);
}

// require() loads the selected module; readFileSync reads the local input as UTF-8.
// Node docs: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// MDN string trim: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
const input = fs.readFileSync(inputPath, "utf8").trimEnd();
const solution = require(`./days/day${String(day).padStart(2, "0")}.js`);
const [part1, part2] = solution.solve(input);
console.log(`Day ${day}`);
console.log(`Part 1: ${part1}`);
console.log(`Part 2: ${part2}`);
