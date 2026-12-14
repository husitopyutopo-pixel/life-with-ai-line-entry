// One Line, Real Laughs: one original line, written deterministically.
// Gate: /output/entry.txt must be UTF-8, 1-140 characters, non-blank.
// The entry stays a single line; only a trailing newline is appended.
// No input, network, randomness, or environment state is consulted.
// The output directory is created first so a fresh sandbox still works.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI assistant drafts my apologies, schedules my naps, and still asks if I meant 'duck' — we've stopped pretending I'm in charge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
