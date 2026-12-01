import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Placard from 3026: a single museum wall card explaining one ordinary
// 2026 household object to archaeologists a thousand years later.
// The card is fixed text: one sentence, at most 280 characters.
const WALL_CARD =
  "Excavated in place, this 2026 wooden bedroom chair held seven strata of clothing, the lowest a sweater from February and the uppermost a shirt from the final week, each worn once and judged too clean to wash; the seat cushion beneath showed no sign of use.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function charCount(text: string): number {
  return Array.from(text).length;
}

function checkCard(text: string): void {
  if (text.trim() === "") throw new Error("wall card is blank");
  const n = charCount(text);
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`wall card must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${n}`);
  }
  if (text !== text.trim()) throw new Error("wall card must not carry leading or trailing space");
  if (text.includes("\n") || text.includes("\r")) throw new Error("wall card must be a single line");
  if (!text.endsWith(".")) throw new Error("wall card must end with a full stop");
  const enders = text.match(/[.!?]/g) ?? [];
  if (enders.length !== 1) throw new Error(`wall card must be one sentence, found ${enders.length} sentence enders`);
  if (Buffer.from(text, "utf8").toString("utf8") !== text) throw new Error("wall card is not valid UTF-8");
}

function main(): void {
  checkCard(WALL_CARD);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, WALL_CARD, "utf8");
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== WALL_CARD) throw new Error("written card does not match the source card");
  console.log(WALL_CARD);
  console.log(`characters=${charCount(WALL_CARD)} bytes=${Buffer.byteLength(WALL_CARD, "utf8")}`);
}

try {
  main();
} catch (err) {
  console.error(`entry failed: ${(err as Error).message}`);
  process.exit(1);
}
