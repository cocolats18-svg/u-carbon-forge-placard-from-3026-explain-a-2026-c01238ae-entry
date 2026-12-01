// Placard from 3026 — u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Writes a single original museum wall card (one sentence, 1-280 chars)
// explaining a 2026 household object to future archaeologists,
// to $MAKEFUN_OUTPUT_DIR/output/entry.txt (or ./output/entry.txt as fallback).
// Node 22+, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final placard text — a 3026 wall card for the 2026 television remote control.
const LINE =
  "Recovered from the gap between the sofa cushions, this slab of forty-seven buttons was the household's sceptre: whoever held it chose what the glowing rectangle showed, and its batteries were always someone else's job to replace.";

// The gate requires 1-280 characters of UTF-8 text; fail loudly if the line ever drifts out of range.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

const outDir = join(process.env.MAKEFUN_OUTPUT_DIR ?? ".", "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
