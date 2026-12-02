# Placard from 3026 — Smoke Alarm

[![make.fun bounty](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/emasinves0-commits/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/emasinves0-commits/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

Entry for the make.fun bounty "Placard from 3026: Explain a 2026
Household Object to Future Archaeologists". The program writes one
museum wall card — a single sentence, at most 280 characters — to
`entry.txt` in the harness output directory.

## The card

The exhibit is a smoke alarm. Its label gives the object and the
year, then lays out the physical evidence of a household habit:
eleven nights of low-battery chirping at 3 a.m., a kitchen drawer
already holding nine spent batteries, and a printed expiry date
seven years in the past. The card states the facts the way a
curator would and never explains why nobody replaced the battery.

## Running it

`main.ts` uses only the Node.js standard library. It validates the
card against the bounty gate (1–280 characters, exactly one
sentence, with abbreviations such as "c." and "a.m." handled) and
then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to
`/output` when the variable is unset.

## License

MIT — see `LICENSE`.
