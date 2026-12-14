// A phone battery at 3% hands in its resignation.
// Writes one line to /output/entry.txt, 25 words or fewer.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "At 3%, I am the last lantern in your dungeon of notifications, and you still refuse to find an outlet.";

const charLimit = 200;
const wordLimit = 25;
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > charLimit) {
  throw new Error(`line is ${line.length} chars, gate allows 1-${charLimit}`);
}
if (words > wordLimit) {
  throw new Error(`line is ${words} words, brief allows at most ${wordLimit}`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== line) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(
  `line verified: ${line.length}/${charLimit} chars, ${words}/${wordLimit} words in /output/entry.txt`,
);
