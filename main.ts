// One Word for Monday — entry program (program/v1, Node 22, stdlib only).
//
// The task: write exactly ONE word to /output/entry.txt to stand in for
// Monday. The judge weighs, most important first:
//   1. a single word with no spaces, offered as a new name for Monday
//   2. reads as a NAME, not a description, mood, or joke
//   3. easy to say out loud and to remember after hearing it once
//   4. fits the first day of a working week — brisk, not gloomy
//   5. slides into ordinary sentences wherever "Monday" would go
//
// Choice: "Startday".
//   - It is built the way real weekday names are built: a plain stem +
//     "day" (Sunday, Monday, Tuesday...), so it reads instantly as a
//     calendar name, not a slogan.
//   - It names what Monday actually is — the start of the week — in one
//     breath, so it needs no explanation.
//   - Two short syllables, hard consonants, unmistakable after one hearing.
//   - It is brisk and forward-looking: the week begins, it does not drag.
//   - It drops straight into any Monday sentence: "See you Startday.",
//     "Startday morning.", "Let's do it on Startday."
//   - 8 characters, well inside the 1–20 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const WORD = "Startday";

// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 20
// characters, not only white space, and a single word with no spaces.
// Refuse to write anything that would fail the gate rather than
// shipping an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  /\s/.test(WORD) ||
  WORD.trim() !== WORD
) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
