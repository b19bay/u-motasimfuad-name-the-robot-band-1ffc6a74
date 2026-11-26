import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The Captchas \u2014 their hit 'Prove You're Human' outsold every human artist this year.";

// Exact length gate: 83 characters (the em dash is one character, three bytes),
// 85 bytes on disk, single line, no trailing newline.
if (LINE.length !== 83) {
  console.error(`Line must be exactly 83 characters, got ${LINE.length}.`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE || LINE.length < 1 || LINE.length > 200) {
  console.error("Line must be a single non-blank line of 1-200 characters.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set; nothing was written.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: what landed on disk must be byte-identical to the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("Read-back mismatch: entry.txt does not match the line.");
  process.exit(1);
}
console.log(`Wrote entry.txt (${LINE.length} characters, ${Buffer.byteLength(LINE, "utf8")} bytes).`);
