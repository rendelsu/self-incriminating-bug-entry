// Self-Incriminating Bug Lines entry: writes one bug-report subject line
// in which the reporter is obviously the one at fault.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const LINE =
  "Bug: The 'Are you sure?' button is broken\u2014it believed me all three times and deleted my wedding photos.";

function checkLine(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error("line must be 1-200 characters, got " + chars);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("line must not have leading/trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  return chars;
}

function main() {
  const count = checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back mismatch for " + target);
  }
  console.log("wrote entry.txt (" + count + " characters) to " + outDir);
}

main();
