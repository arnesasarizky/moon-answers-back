// The Moon Finally Answers Back — make.fun entry.
// Writes one line, in the Moon's own voice, to /output/entry.txt.
// The output is deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The Moon's whole answer, kept as one named line so the entry text
// lives in exactly one place.
const MOON_ANSWER =
  "Four billion years I have listened to your wishes, your howls and your 3 a.m. promises. Here is my whole answer: I was never ignoring you. I was taking notes, and frankly, most of you owe the tides an apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MOON_ANSWER, "utf8");
