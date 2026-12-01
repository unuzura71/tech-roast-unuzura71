// One-Line Tech Roast — make.fun entry (program/v1).
// Writes a single original one-line roast of AI assistants to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt).
// Deterministic, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My AI assistant apologized for the mistake, then made the same mistake again — this time with perfect grammar and total confidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Guard the gate before writing: exactly one line, 1-160 characters,
// and no trailing newline (the file holds the line and nothing else).
if (
  ROAST.length < 1 ||
  ROAST.length > 160 ||
  ROAST.includes("\n") ||
  ROAST.trim().length === 0
) {
  throw new Error(
    `entry must be one line of 1-160 characters, got ${ROAST.length}`,
  );
}
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
