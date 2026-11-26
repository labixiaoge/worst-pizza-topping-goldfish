// The Worst Pizza Topping — make.fun bounty entry.
//
// Writes one funny line (<= 200 characters, one line) pitching a terrible
// pizza topping to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no environment secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original line, written in this session. The topping is a live goldfish:
// it names the pizza and the topping, makes the topping sound awful, and
// lands the joke on a surprising turn — the fish watches you eat, and so
// does the staff. Vivid, specific, and phrased like a real sales pitch.
const ENTRY =
  "Try our new pizza topping: one live goldfish, still swimming in the sauce — it watches you eat, and honestly, so do we.";

function main(): void {
  const entry = ENTRY.trim();
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
  // Verify what was actually written: re-read and compare byte for byte.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== entry + "\n") {
    throw new Error("verification failed: entry.txt does not match the entry");
  }
  console.log(`wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
}

main();
