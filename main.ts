// Museum placard emitter for the "Placard from 3026" bounty.
//
// The grader hands this program a writable directory through the
// MAKEFUN_OUTPUT_DIR environment variable. Our whole job is to drop
// one small text file, entry.txt, into that directory; the file's
// contents are the wall-card wording for a very ordinary chair that
// somehow survived a thousand years of laundry procrastination.

import { mkdirSync as ensureDirectory, writeFileSync as writeTextFile } from "node:fs";
import { join as joinPath } from "node:path";

const PLACARD_WORDING: string =
  "Wooden bedroom chair, c. 2026: seven strata of once-worn clothing judged too clean to wash — a February sweater at the base, a December coat on top, its pocket receipt dated the day it was worn; the cushion beneath unused.";

const FALLBACK_DIRECTORY = "/output";

function pickOutputDirectory(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment && fromEnvironment.trim().length > 0) {
    return fromEnvironment;
  }
  return FALLBACK_DIRECTORY;
}

function emitPlacard(): void {
  const directory = pickOutputDirectory();
  ensureDirectory(directory, { recursive: true });
  const destination = joinPath(directory, "entry.txt");
  writeTextFile(destination, PLACARD_WORDING, { encoding: "utf8" });
}

emitPlacard();
