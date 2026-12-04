// One-Star Review, Written by the Cat.
// Writes a single one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.
import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He took my sunny chair for video calls and typed on my tail for an hour. Reported to the void.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 130
// characters, not only white space. Fail loudly rather than hand in
// an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
  console.error(`review is ${REVIEW.length} chars, outside the 1-130 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");
chmodSync(outPath, 0o644);
