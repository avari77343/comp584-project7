// Day 4 — Passport Processing
// Blank lines separate passports. Convert each passport's key:value tokens into
// an object, then check required fields and their stricter validation rules.
// String.split docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// Object.fromEntries docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries
// RegExp.test docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test

const REQUIRED = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];
const EYE_COLORS = new Set(["amb", "blu", "brn", "gry", "grn", "hzl", "oth"]);

function parsePassports(input) {
  return input.trim().split(/\r?\n\s*\r?\n/).map((block) => {
    const entries = block.trim().split(/\s+/).map((field) => field.split(":"));
    return Object.fromEntries(entries);
  });
}

function hasRequiredFields(passport) {
  return REQUIRED.every((field) => Object.hasOwn(passport, field));
}

function isValid(passport) {
  if (!hasRequiredFields(passport)) return false;

  const yearInRange = (value, min, max) =>
    /^\d{4}$/.test(value) && Number(value) >= min && Number(value) <= max;

  if (!yearInRange(passport.byr, 1920, 2002)) return false;
  if (!yearInRange(passport.iyr, 2010, 2020)) return false;
  if (!yearInRange(passport.eyr, 2020, 2030)) return false;

  const height = passport.hgt.match(/^(\d+)(cm|in)$/);
  if (!height) return false;
  const amount = Number(height[1]);
  if (height[2] === "cm" && (amount < 150 || amount > 193)) return false;
  if (height[2] === "in" && (amount < 59 || amount > 76)) return false;

  if (!/^#[0-9a-f]{6}$/.test(passport.hcl)) return false;
  if (!EYE_COLORS.has(passport.ecl)) return false;
  if (!/^\d{9}$/.test(passport.pid)) return false;
  return true;
}

function solve(input) {
  const passports = parsePassports(input);
  return [
    passports.filter(hasRequiredFields).length,
    passports.filter(isValid).length
  ];
}

module.exports = { solve, parsePassports, hasRequiredFields, isValid };
