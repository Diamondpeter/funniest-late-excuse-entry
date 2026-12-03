// Funniest Late Excuse: One Sentence, Judged
// Entry for https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// The excuse: a funeral procession for a goldfish. The absurd leap is the
// size of the ceremony for the size of the fish, and the joke pays off in
// the last clause — it felt rude to overtake. One sentence, concrete detail,
// spoken like someone blurting it out as they walk in late.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I got stuck behind a funeral procession for a goldfish, and honestly, it felt rude to overtake.";

// The gate: 1 to 199 UTF-8 characters, not only whitespace.
const length = [...EXCUSE].length;
if (length < 1 || length > 199 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${length} characters, outside the 1-199 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, EXCUSE, "utf8");

// Round-trip check: the file on disk must be byte-identical to the excuse,
// still one sentence inside the 1-199 gate, with no trailing newline.
const written = readFileSync(outputPath, "utf8");
if (written !== EXCUSE) {
  throw new Error("output file does not match the excuse byte for byte");
}
if ([...written].length !== length || written.endsWith("\n")) {
  throw new Error("output file failed the gate on re-read");
}
console.log(`wrote ${length} characters to ${outputPath}`);
