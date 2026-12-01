import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's final line, delivered flat at 1% battery: a cancelled alarm,
// photos that were never backed up, and one long-running lie in a chat window.
const LAST_WORDS =
  "Cancel my 6 a.m. alarm \u2014 I won't be there. My 214 photos were never backed up. And Nadia, that 'typing\u2026' since Tuesday was a lie.";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LAST_WORDS, "utf-8");
}

main();
