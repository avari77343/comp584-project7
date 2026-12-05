# COMP-584 Project 7 — Advent of Code 2020 (Days 1–10)

This project contains Node.js solutions for the first ten Advent of Code 2020 challenges. Each day has its own solution module, explanatory inline comments, and links to relevant Node.js or MDN documentation.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

## Run the project

Open this folder in VS Code, then open **Terminal → New Terminal**.

Run the sample regression tests:

```bash
npm test
```

Run a personalized puzzle day:

```bash
node run.js 1
node run.js 2
# ...
node run.js 10
```

The runner reads `inputs/dayN.txt` for the selected day. You can also pass a different input path:

```bash
node run.js 9 path/to/another-input.txt
```

Day 9 uses the required preamble length of 25 for the personalized input. The official example test supplies a preamble length of 5.

## Personalized answers

These are the results calculated from the puzzle inputs supplied for this project.

| Day | Challenge | Part One | Part Two |
|---:|---|---:|---:|
| 1 | Report Repair | 41,979 | 193,416,912 |
| 2 | Password Philosophy | 655 | 673 |
| 3 | Toboggan Trajectory | 176 | 5,872,458,240 |
| 4 | Passport Processing | 216 | 150 |
| 5 | Binary Boarding | 871 | 640 |
| 6 | Custom Customs | 6,437 | 3,229 |
| 7 | Handy Haversacks | 335 | 2,431 |
| 8 | Handheld Halting | 1,384 | 761 |
| 9 | Encoding Error | 29,221,323 | 4,389,369 |
| 10 | Adapter Array | 2,343 | 31,581,162,962,944 |

The same answer list is saved in [`PERSONALIZED_ANSWERS.md`](PERSONALIZED_ANSWERS.md).

## Project structure

```text
project7-advent-of-code-2020/
├── days/
│   ├── day01.js
│   ├── day02.js
│   ├── day03.js
│   ├── day04.js
│   ├── day05.js
│   ├── day06.js
│   ├── day07.js
│   ├── day08.js
│   ├── day09.js
│   └── day10.js
├── inputs/
│   ├── day1.txt ... day10.txt  # personalized local inputs
│   └── .gitkeep
├── run.js                      # command-line runner
├── test.js                     # sample-based regression tests
├── PERSONALIZED_ANSWERS.md     # calculated results
├── package.json
├── .gitignore
└── README.md
```

## Solution approaches

| Day | Challenge | Main idea |
|---:|---|---|
| 1 | [Report Repair](https://adventofcode.com/2020/day/1) | Search distinct pairs and triples that total 2020 |
| 2 | [Password Philosophy](https://adventofcode.com/2020/day/2) | Parse password policies; count letters and test exclusive positions |
| 3 | [Toboggan Trajectory](https://adventofcode.com/2020/day/3) | Traverse a repeating map using modulo arithmetic |
| 4 | [Passport Processing](https://adventofcode.com/2020/day/4) | Parse passport records and validate required fields and formats |
| 5 | [Binary Boarding](https://adventofcode.com/2020/day/5) | Convert boarding pass codes from binary to seat IDs |
| 6 | [Custom Customs](https://adventofcode.com/2020/day/6) | Use sets to count group unions and intersections |
| 7 | [Handy Haversacks](https://adventofcode.com/2020/day/7) | Build a weighted graph and use depth-first search and memoization |
| 8 | [Handheld Halting](https://adventofcode.com/2020/day/8) | Simulate the instruction pointer and try one `jmp`/`nop` swap at a time |
| 9 | [Encoding Error](https://adventofcode.com/2020/day/9) | Find the first invalid sum and a contiguous range using a sliding window |
| 10 | [Adapter Array](https://adventofcode.com/2020/day/10) | Count joltage gaps and use dynamic programming to count arrangements |

## Tests

`npm test` runs the official example cases as regression tests. These tests are separate from the personalized input runs and confirm that the core algorithms also handle the published examples.

## Personalized input files and GitHub submission

The ZIP includes the personalized `inputs/day1.txt` through `inputs/day10.txt` files so the project can be run immediately after extraction. The `.gitignore` intentionally excludes `inputs/*.txt` from Git commits. Keep those files locally, but do not push puzzle input files to your public GitHub repository. The `inputs/.gitkeep` file preserves the folder in GitHub.

Before submitting:

1. Extract this ZIP and open the project folder in VS Code.
2. Run `npm test`.
3. Run `node run.js 1` through `node run.js 10` and compare the output with the personalized answer table above.
4. Initialize or open your GitHub repository and commit the project files. The input files remain excluded by `.gitignore`.
5. Submit your public repository URL.

## Documentation references

The source files include inline links to relevant references, including:

- [Node.js API documentation](https://nodejs.org/api/)
- [Node.js File system (`fs`)](https://nodejs.org/api/fs.html)
- [MDN JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## Attribution

Challenges by Eric Wastl: [Advent of Code 2020](https://adventofcode.com/2020). This repository contains original solution implementations and explanatory comments; it does not reproduce the challenge statements.

https://avari77343.github.io/comp584-project7/
