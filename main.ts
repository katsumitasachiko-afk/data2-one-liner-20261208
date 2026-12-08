const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry: string = readFileSync(join(__dirname, "line.txt"), "utf8").replace(
  /[\r\n]+$/,
  "",
);
const characterCount: number = Array.from(entry).length;

if (!entry.trim() || characterCount < 1 || characterCount > 200) {
  throw new Error("The line must be nonblank and contain 1 to 200 characters.");
}

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("The entry must contain exactly one line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
