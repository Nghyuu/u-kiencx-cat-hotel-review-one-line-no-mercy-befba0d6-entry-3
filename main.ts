import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Cat Hotel Review: One Line, No Mercy — entry 3.
// Fresh angle: the minibar. The cat reviews its human like a hotel guest:
// food, bed, staff, service — all inside a single line.
const LINE =
  "★☆☆☆☆ Minibar held one treat behind glass like the crown jewels — I liberated it, ate it, and still got charged in belly rubs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const chars = [...LINE].length;
if (chars < 1 || chars > 159) {
  throw new Error(`line must be 1-159 characters, got ${chars}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the file is already written.
}
