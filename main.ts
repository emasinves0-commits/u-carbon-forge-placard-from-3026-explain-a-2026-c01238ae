// Placard from 3026 — entry writer.
// Writes the final museum wall card text to entry.txt inside the
// output directory provided by the grader via MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Wooden bedroom chair, c. 2026: seven strata of once-worn clothing judged too clean to wash — a February sweater at the base, a December coat on top, its pocket receipt dated the day it was worn; the cushion beneath unused.";

function main(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its own /output mount;
  // fall back to /output so a bare local run still lands correctly.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const target = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
}

main();
