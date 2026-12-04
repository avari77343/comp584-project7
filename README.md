# Project 7 — Advent of Code 2020 (Days 1–10)

Node.js solutions for the first ten Advent of Code 2020 challenges. Each day is
implemented as a separate module, with comments explaining the problem model,
algorithm, and relevant JavaScript concepts.

> **Important:** Advent of Code puzzle inputs are personalized. The repository
> intentionally does not include puzzle statements or private input files.
> Download your own input from each official puzzle page after signing in, and
> save it as `inputs/day1.txt` through `inputs/day10.txt`. The `inputs/*.txt`
> files are excluded from Git by `.gitignore`.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

## Setup and run

```bash
npm test
node run.js 1
node run.js 10
```

To use a different input file:

```bash
node run.js 9 path/to/day9-sample.txt
```

Day 9 uses the official puzzle's preamble length of 25 by default. The sample
uses 5; the sample test passes `{ preambleLength: 5 }` directly to the solver.

## Project layout

```text
project7-advent-of-code-2020/
├── days/
│   ├── day01.js
│   ├── day02.js
│   ├── ...
│   └── day10.js
├── inputs/                 # Add your own inputs; not committed
├── run.js                  # CLI runner
├── test.js                 # Official-example regression tests
├── package.json
├── .gitignore
└── README.md
```

## Solutions and approaches

| Day | Challenge | Main idea |
|---|---|---|
| 1 | [Report Repair](https://adventofcode.com/2020/day/1) | Enumerate pairs and triples that sum to 2020 |
| 2 | [Password Philosophy](https://adventofcode.com/2020/day/2) | Parse policy lines; count matches and check exclusive positions |
| 3 | [Toboggan Trajectory](https://adventofcode.com/2020/day/3) | Traverse a repeating map with modulo arithmetic |
| 4 | [Passport Processing](https://adventofcode.com/2020/day/4) | Parse records and validate required fields and formats |
| 5 | [Binary Boarding](https://adventofcode.com/2020/day/5) | Convert boarding codes from binary to seat IDs |
| 6 | [Custom Customs](https://adventofcode.com/2020/day/6) | Use sets for group union and intersection |
| 7 | [Handy Haversacks](https://adventofcode.com/2020/day/7) | Build a weighted graph and use depth-first search |
| 8 | [Handheld Halting](https://adventofcode.com/2020/day/8) | Simulate instructions and test one swap at a time |
| 9 | [Encoding Error](https://adventofcode.com/2020/day/9) | Find an invalid sum and a contiguous range |
| 10 | [Adapter Array](https://adventofcode.com/2020/day/10) | Count joltage gaps and use dynamic programming |

## Documentation references

The source files include inline links to the relevant official documentation:

- [Node.js API documentation](https://nodejs.org/api/)
- [Node.js File system (`fs`)](https://nodejs.org/api/fs.html)
- [MDN JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

## Testing

`npm test` runs regression checks using the example data supplied by the
official challenge pages. These tests verify the algorithms independently of
your personalized puzzle input.

Before submission, add your own input files locally, run every day, and record
your own answers in a personal study note if your instructor requests them.
Do not commit private input files or copy the challenge text into this repo.

## Attribution

Challenges by Eric Wastl: [Advent of Code 2020](https://adventofcode.com/2020).
This repository contains original solution implementations and explanatory
comments; it does not reproduce the challenge statements or input data.
