// Entry for make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// "The Funniest Thing Your Washing Machine Would Say"
// Writes one fixed first-person line to /output/entry.txt. Deterministic:
// no network, no randomness, nothing read from outside this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I am holding your duvet hostage until you clean my lint trap like you promised in March.";

const OUT_PATH = "/output/entry.txt";

// Gate self-check: UTF-8 text of 1 to 280 characters, not only whitespace.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`gate failed: line has ${charCount} characters, need 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: line is only whitespace");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back check: what landed on disk must be exactly the line.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}

console.log(`wrote ${charCount} chars (${Buffer.byteLength(LINE, "utf8")} bytes) to ${OUT_PATH}`);
