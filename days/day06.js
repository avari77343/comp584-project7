// Day 6 — Custom Customs
// Each blank-line-separated group contains people's answers. A Set counts the
// union (anyone answered yes); an intersection counts questions everyone answered.
// Set docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// Array.from docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from

function solve(input) {
  const groups = input.trim().split(/\r?\n\s*\r?\n/);
  let anyoneTotal = 0;
  let everyoneTotal = 0;

  for (const group of groups) {
    const people = group.split(/\r?\n/).filter(Boolean);
    const anyone = new Set(people.join(""));
    anyoneTotal += anyone.size;

    // Start with the first person's answers and remove any answer absent
    // from each subsequent person's set. What remains is the intersection.
    const everyone = new Set(people[0]);
    for (const person of people.slice(1)) {
      const answers = new Set(person);
      for (const answer of everyone) {
        if (!answers.has(answer)) everyone.delete(answer);
      }
    }
    everyoneTotal += everyone.size;
  }
  return [anyoneTotal, everyoneTotal];
}

module.exports = { solve };
