// Day 10 — Adapter Array
// Sort the adapter ratings, add the outlet (0) and device (max + 3), then count
// one-jolt and three-jolt differences. Dynamic programming counts arrangements.
// Array.sort docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// Map docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map

function solve(input) {
  const adapters = input.trim().split(/\s+/).map(Number).sort((a, b) => a - b);
  const chain = [0, ...adapters, adapters[adapters.length - 1] + 3];

  let oneJolt = 0;
  let threeJolt = 0;
  for (let i = 1; i < chain.length; i++) {
    const difference = chain[i] - chain[i - 1];
    if (difference === 1) oneJolt++;
    if (difference === 3) threeJolt++;
  }

  // ways[r] is the number of valid paths from the outlet to adapter rating r.
  // Each adapter can be reached from any of the previous three ratings.
  const ways = new Map([[0, 1]]);
  for (const rating of chain.slice(1)) {
    ways.set(
      rating,
      (ways.get(rating - 1) || 0) +
      (ways.get(rating - 2) || 0) +
      (ways.get(rating - 3) || 0)
    );
  }

  return [oneJolt * threeJolt, ways.get(chain[chain.length - 1])];
}

module.exports = { solve };
