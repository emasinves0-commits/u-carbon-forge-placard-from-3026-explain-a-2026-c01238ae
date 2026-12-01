import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// Placard from 3026: one museum wall card, one sentence, at most 280 characters.
const ENTRY_TEXT =
  "Excavated in place, this 2026 bedroom chair held seven strata of clothing, the lowest a sweater from February, each layer worn once and awaiting a decision the household postponed by adding another layer.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function countCharacters(text: string): number {
  return [...text].length;
}

function validateEntry(text: string): string {
  if (typeof text !== "string") throw new Error("entry must be a string");
  const chars = countCharacters(text);
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line (no newline)");
  if (!text.endsWith(".")) throw new Error("entry must end with a full stop");
  const sentenceEnders = (text.match(/[.!?]/g) || []).length;
  if (sentenceEnders !== 1) {
    throw new Error(`entry must be a single sentence, found ${sentenceEnders} sentence enders`);
  }
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text || text.includes("\uFFFD")) {
    throw new Error("entry is not valid UTF-8 text");
  }
  return text;
}

function main(): void {
  const entry = validateEntry(ENTRY_TEXT);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, entry, "utf8");
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== entry) throw new Error("read-back mismatch");
  console.log(entry);
  console.log(`characters: ${countCharacters(entry)}`);
  console.log(`bytes: ${Buffer.byteLength(entry, "utf8")}`);
}

try {
  main();
} catch (err) {
  console.error(`FAILED: ${(err as Error).message}`);
  process.exit(1);
}
