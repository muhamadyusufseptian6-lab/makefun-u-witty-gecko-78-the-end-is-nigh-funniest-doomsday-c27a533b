// The End Is Nigh: Funniest Doomsday Prediction
// Program/v1 entry: writes the authored one-line prediction to /output/entry.txt.
// Stdlib only, deterministic, exit 0. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY =
  "The world ends April 15, 2027: the IRS audited Earth, found 65 million years of missing dinosaur receipts, and seized the planet for back taxes.";

// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outPath = resolve(process.argv[2] ?? "/output/entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
