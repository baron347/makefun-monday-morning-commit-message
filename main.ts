// makefun-monday-morning-commit-message: writes one sentence, in the voice
// of a git commit message, explaining why production broke on Monday morning,
// to /output/entry.txt. Gate: UTF-8 text, 1-200 characters, a single line,
// not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "fix: prod broke Monday because Friday's deploy passed every check except the one that only runs on Mondays: actual users";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outFile}`);
