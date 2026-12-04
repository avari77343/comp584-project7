// Day 3 — Toboggan Trajectory
// The map repeats horizontally. For each visited row, wrap the x-coordinate
// with modulo (%) and count trees. The slope's down-step controls row skipping.
// Remainder operator: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
// Array length: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length

function countTrees(map, right, down) {
  let trees = 0;
  for (let y = 0, x = 0; y < map.length; y += down, x += right) {
    // Modulo wraps the horizontal position back to the map's first column.
    if (map[y][x % map[y].length] === "#") trees++;
  }
  return trees;
}

function solve(input) {
  const map = input.trim().split(/\r?\n/);
  const part1 = countTrees(map, 3, 1);
  const slopes = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]];

  // Reduce multiplies each slope's tree count into one combined result.
  // MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
  const part2 = slopes.reduce(
    (product, [right, down]) => product * countTrees(map, right, down),
    1
  );
  return [part1, part2];
}

module.exports = { solve, countTrees };
