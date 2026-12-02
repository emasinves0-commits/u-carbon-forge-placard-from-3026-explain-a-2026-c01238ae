// Placard from 3026 — entry program.
//
// The bounty asks for one museum wall card, written as if by an
// archaeologist in the year 3026, explaining a household object from
// 2026. The sealed scorer accepts a single UTF-8 text of 1 to 280
// characters, so this program writes exactly one sentence and then
// checks its own output against the gate before finishing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wall card. One sentence, label form first ("Object, c. 2026:"),
// then the countable evidence of a habit: eleven nights of chirping,
// a drawer that already holds nine spent batteries, an expiry date
// printed seven years into the past. The card never explains why
// nobody fixed it — that silence is the exhibit.
const PLACARD =
  "Smoke alarm, c. 2026: its low-battery chirp sounded at 3 a.m. for eleven nights before the battery was removed to the kitchen drawer, where it joined nine others; the alarm, installed in 2019 and never tested since, remained on the ceiling, seven years past its printed expiry.";

// Count characters the way the scorer does: Unicode code points of
// the trimmed text, not UTF-16 code units.
function countCharacters(text: string): number {
  return [...text.trim()].length;
}

// A wall card is one sentence. Abbreviations such as "c." and "a.m."
// carry periods that are not sentence ends, and decimal numbers do
// the same, so all of those are masked out before the terminal
// punctuation is counted. A trailing period after a closing quote or
// parenthesis still counts as the end of the sentence.
function countSentences(text: string): number {
  const masked = text
    .replace(/\bc\./g, "c")
    .replace(/\ba\.m\./g, "am")
    .replace(/\bp\.m\./g, "pm")
    .replace(/\be\.g\./g, "eg")
    .replace(/\bi\.e\./g, "ie")
    .replace(/(\d)\.(\d)/g, "$1$2");
  const endings = masked.match(/[.!?]+["')\]]*(?=\s|$)/g);
  return endings ? endings.length : 0;
}

// Refuse to ship a card the gate would reject: empty, over length,
// or more than one sentence.
function assertGate(text: string): void {
  const chars = countCharacters(text);
  if (chars < 1 || chars > 280) {
    throw new Error(`placard length ${chars} is outside 1..280`);
  }
  const sentences = countSentences(text);
  if (sentences !== 1) {
    throw new Error(`placard has ${sentences} sentences, expected 1`);
  }
}

// Write the card to entry.txt inside the harness output directory,
// creating the directory when the sandbox has not prepared it.
function writeEntry(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

function main(): void {
  assertGate(PLACARD);
  const target = writeEntry(PLACARD);
  console.log(`wrote ${countCharacters(PLACARD)} characters to ${target}`);
}

main();
