// Day 8 — Handheld Halting
// Simulate the instruction pointer and stop when it repeats. For Part 2, swap
// one jmp/nop at a time and accept the first program that reaches instruction N.
// Set docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// Array.slice docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice

function parseProgram(input) {
  return input.trim().split(/\r?\n/).map((line) => {
    const [operation, argument] = line.split(" ");
    return { operation, argument: Number(argument) };
  });
}

function run(program) {
  let pointer = 0;
  let accumulator = 0;
  const visited = new Set();

  while (pointer < program.length && !visited.has(pointer)) {
    visited.add(pointer);
    const { operation, argument } = program[pointer];
    if (operation === "acc") {
      accumulator += argument;
      pointer++;
    } else if (operation === "jmp") {
      pointer += argument;
    } else {
      pointer++;
    }
  }
  return { accumulator, terminated: pointer === program.length };
}

function solve(input) {
  const program = parseProgram(input);
  const part1 = run(program).accumulator;
  let part2 = null;

  for (let i = 0; i < program.length; i++) {
    const instruction = program[i];
    if (instruction.operation === "acc") continue;

    // Clone before editing so each trial starts from the original program.
    const modified = program.map((item) => ({ ...item }));
    modified[i].operation = instruction.operation === "jmp" ? "nop" : "jmp";
    const result = run(modified);
    if (result.terminated) {
      part2 = result.accumulator;
      break;
    }
  }
  return [part1, part2];
}

module.exports = { solve, parseProgram, run };
