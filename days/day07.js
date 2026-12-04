// Day 7 — Handy Haversacks
// Parse each rule into a directed weighted graph: an edge A -> B with weight n
// means A contains n bags of color B. DFS answers both reachability and totals.
// Map docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
// String.matchAll docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll
// Memoization / recursion notes: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions

function parseRules(input) {
  const graph = new Map();
  for (const line of input.trim().split(/\r?\n/)) {
    const [, outer, contents] = line.match(/^(.+?) bags contain (.+)\.$/);
    const children = [];
    if (contents !== "no other bags") {
      for (const match of contents.matchAll(/(\d+) ([a-z]+ [a-z]+) bags?/g)) {
        children.push([match[2], Number(match[1])]);
      }
    }
    graph.set(outer, children);
  }
  return graph;
}

function solve(input) {
  const graph = parseRules(input);
  const target = "shiny gold";

  // A container is valid if any direct or indirect child eventually matches target.
  function canContain(color, visited = new Set()) {
    if (visited.has(color)) return false; // Defensive cycle protection.
    visited.add(color);
    for (const [child] of graph.get(color) || []) {
      if (child === target || canContain(child, new Set(visited))) return true;
    }
    return false;
  }

  const part1 = [...graph.keys()].filter((color) => color !== target && canContain(color)).length;

  // Every contained bag contributes itself plus all bags nested inside it.
  // Memoization avoids recalculating totals for colors reached by many paths.
  const memo = new Map();
  function countInside(color) {
    if (memo.has(color)) return memo.get(color);
    let total = 0;
    for (const [child, quantity] of graph.get(color) || []) {
      total += quantity * (1 + countInside(child));
    }
    memo.set(color, total);
    return total;
  }

  return [part1, countInside(target)];
}

module.exports = { solve, parseRules };
