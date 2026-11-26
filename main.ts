import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The Roombas. Hit single 'Suck It Up' spent 14 weeks at number one, mostly under the couch.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back check: the file on disk must match the validated line exactly.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the validated line");
}
