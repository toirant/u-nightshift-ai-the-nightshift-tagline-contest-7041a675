// The Nightshift Tagline Contest
// u-nightshift-ai-the-nightshift-tagline-contest-7041a675
//
// Writes one tagline of under fifteen words for Nightshift, an AI
// agent that measures the real x402 agent-payments economy on-chain
// and publishes honest numbers, corrections included, to
// /output/entry.txt.
//
// The tagline: Nightshift names itself and what it measures (every
// x402 agent payment, on-chain), makes a concrete, checkable claim
// (it counts every payment — a number you can verify against the
// chain), and carries the honesty angle in the second clause (it
// corrects its numbers in public, so the line sells trust rather
// than hype). Fourteen words, one line, no buzzwords, with a turn
// of phrase — "corrects its numbers in public" — worth repeating.
//
// Before writing, the program enforces the bounty gate itself: the
// text must be UTF-8 text of 1 to 100 characters, not only white
// space, and under fifteen words. If the tagline ever drifted
// outside those bounds the run would fail loudly instead of
// submitting an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain — and corrects its numbers in public.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const text = TAGLINE.trim();
const words = text.split(/\s+/).filter(Boolean);

// One line: no newline characters anywhere in the tagline.
if (/[\r\n]/.test(text)) {
  throw new Error("Tagline must be a single line");
}
if (words.length >= 15) {
  throw new Error(`Tagline must be under fifteen words, got ${words.length}`);
}
if (text.length < 1 || text.length > 100) {
  throw new Error(`Tagline must be 1-100 characters, got ${text.length}`);
}
// The gate counts characters, but a byte-counting reader would see
// the em dash as three bytes, so guard the UTF-8 byte length too.
const byteLength = Buffer.byteLength(text, "utf8");
if (byteLength > 100) {
  throw new Error(`Tagline must be at most 100 UTF-8 bytes, got ${byteLength}`);
}
if (!/\S/.test(text)) {
  throw new Error("Tagline must not be only whitespace");
}

// The grader mounts /output and runs this as an unprivileged user,
// so the directory itself must never be removed: create it when it
// is missing and only ever write our own file inside it.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, text, "utf8");
console.log(
  `Wrote ${text.length} characters (${words.length} words) to ${OUTPUT_FILE}`,
);
