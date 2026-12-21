// snooze-excuse-entry — one-line excuse for hitting snooze.
// Writes a single sentence (<= 200 characters) to entry.txt in OUTPUT_DIR
// (default /output), per the make.fun program protocol.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Five more minutes, please — dream-me is already up, dressed, and productive, and it'd be rude to abandon him mid-shift.";

if (line.trim().length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-200 characters, got ${line.length}`,
  );
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
console.log(line);
