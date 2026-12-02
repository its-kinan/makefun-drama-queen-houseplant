// Drama Queen Houseplant — make.fun program/v1 entry.
//
// One line, in the voice of a neglected houseplant, written to
// /output/entry.txt. The line is a fixed literal: no network, no clock,
// no randomness, so every run writes byte-identical output.
//
// The line: the plant indicts its owner with a specific, checkable fact
// (the neighbours believe the "green thumb" story) and then overturns
// it in the last clause — the only thing the owner has kept alive is
// the lie itself. Drama first (betrayal, accusation), humor from the
// turn, one clear voice throughout.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The neighbours think you have a green thumb. I know the truth: the only thing you've kept alive in this house is the lie.";

// Self-check: the sealed gate admits UTF-8 text of 1 to 140 characters.
// Fail loudly here rather than silently shipping an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry line is ${charCount} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
