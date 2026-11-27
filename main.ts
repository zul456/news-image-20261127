import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Writes one image summing up the world's news of 27 November 2026.
// The program copies entry.png from the repository root into the
// output directory. No network, no randomness: the same input always
// produces the same bytes.
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "out");
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
console.log(`Wrote ${join(outDir, "entry.png")}`);
