// Sample-based regression tests. These examples are from the official puzzle pages.
// Run with: npm test
const assert = require("node:assert/strict");
const day01 = require("./days/day01");
const day02 = require("./days/day02");
const day03 = require("./days/day03");
const day04 = require("./days/day04");
const day05 = require("./days/day05");
const day06 = require("./days/day06");
const day07 = require("./days/day07");
const day08 = require("./days/day08");
const day09 = require("./days/day09");
const day10 = require("./days/day10");

assert.deepEqual(day01.solve(`1721
979
366
299
675
1456`), [514579, 241861950]);

assert.deepEqual(day02.solve(`1-3 a: abcde
1-3 b: cdefg
2-9 c: ccccccccc`), [2, 1]);

assert.deepEqual(day03.solve(`..##.......
#...#...#..
.#....#..#.
..#.#...#.#
.#...##..#.
..#.##.....
.#.#.#....#
.#........#
#.##...#...
#...##....#
.#..#...#.#`), [7, 336]);

const passportsPresence = `ecl:gry pid:860033327 eyr:2020 hcl:#fffffd
byr:1937 iyr:2017 cid:147 hgt:183cm

iyr:2013 ecl:amb cid:350 eyr:2023 pid:028048884
hcl:#cfa07d byr:1929

hcl:#ae17e1 iyr:2013
eyr:2024
ecl:brn pid:760753108 byr:1931
hgt:179cm

hcl:#cfa07d eyr:2025 pid:166559648
iyr:2011 ecl:brn hgt:59in`;
assert.equal(day04.solve(passportsPresence)[0], 2);

assert.equal(day05.seatId("BFFFBBFRRR"), 567);
assert.equal(day05.seatId("FFFBBBFRRR"), 119);
assert.equal(day05.seatId("BBFFBBFRLL"), 820);

assert.deepEqual(day06.solve(`abc

a
b
c

ab
ac

a
a
a
a

b`), [11, 6]);

assert.deepEqual(day07.solve(`light red bags contain 1 bright white bag, 2 muted yellow bags.
dark orange bags contain 3 bright white bags, 4 muted yellow bags.
bright white bags contain 1 shiny gold bag.
muted yellow bags contain 2 shiny gold bags, 9 faded blue bags.
shiny gold bags contain 1 dark olive bag, 2 vibrant plum bags.
dark olive bags contain 3 faded blue bags, 4 dotted black bags.
vibrant plum bags contain 5 faded blue bags, 6 dotted black bags.
faded blue bags contain no other bags.
dotted black bags contain no other bags.`), [4, 32]);

assert.deepEqual(day08.solve(`nop +0
acc +1
jmp +4
acc +3
jmp -3
acc -99
acc +1
jmp -4
acc +6`), [5, 8]);

assert.deepEqual(day09.solve(`35
20
15
25
47
40
62
55
65
95
102
117
150
182
127
219
299
277
309
576`, { preambleLength: 5 }), [127, 62]);

assert.deepEqual(day10.solve(`16
10
15
5
1
11
7
19
6
12
4`), [35, 8]);

console.log("All 10 sample test groups passed.");
