// Sell Ice to a Penguin in One Line
// make.fun competition: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes a single original pitch line (max 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: ./output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This isn’t the ice you waddle on — it’s small-batch glacier ice, aged 10,000 years, and one cube in your beak makes the whole colony ask where you shop.";

const MAX_CHARS = 199;

function verifyGate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("verifyGate failed: entry is empty or whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("verifyGate failed: entry must be a single line");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(
      `verifyGate failed: entry is ${[...line].length} characters, max is ${MAX_CHARS}`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
verifyGate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length}-character entry to ${join(outDir, "entry.txt")}`);
