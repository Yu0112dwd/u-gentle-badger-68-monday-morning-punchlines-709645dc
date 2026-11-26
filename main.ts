// Monday Morning Punchlines
// make.fun bounty: u-gentle-badger-68-monday-morning-punchlines-709645dc
// Writes one joke about Monday mornings, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The punchline is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. The twin twist
// does the work: Friday is loved, Monday is the same day gone wrong.
const PUNCHLINE =
  "Monday is just Friday's evil twin: it shows up early, drinks all the coffee, and schedules a meeting about meetings.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (PUNCHLINE.length > 200) {
  throw new Error(`punchline is ${PUNCHLINE.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PUNCHLINE, "utf8");
