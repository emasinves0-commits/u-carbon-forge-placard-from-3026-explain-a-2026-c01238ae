// Placard from 3026 — entry writer.
// Writes the final museum wall card text to entry.txt inside the
// output directory provided by the grader via MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Excavated in place, this 2026 wooden bedroom chair held seven strata of clothing, the lowest a sweater from February and the uppermost a shirt from the final week, each worn once and judged too clean to wash; the seat cushion beneath showed no sign of use.";

function main(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its own /output mount;
  // fall back to /output so a bare local run still lands correctly.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const target = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
}

main();
