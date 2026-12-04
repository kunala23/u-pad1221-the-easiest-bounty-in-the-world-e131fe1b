// The Easiest Bounty in the World — entry program.
//
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The word is "sonder": the realisation that every passerby has a life
// as vivid and complex as your own. Beautiful, strange, powerful, fresh,
// and it lands in one breath with no explanation needed.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one word. Chosen once, fixed forever: deterministic output.
const WORD = "sonder";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, WORD, "utf8");
chmodSync(entryPath, 0o644);

// Verify the write: the gate rejects anything that is not exactly one
// word, so fail loudly here rather than ship a bad file silently.
const written = readFileSync(entryPath, "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
}
