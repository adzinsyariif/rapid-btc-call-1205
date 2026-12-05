import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script, never to the caller's cwd:
// the grader runs the program from an unrelated working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// Final call after the tournament in NOTES.md: one committed sentence —
// direction (reclaims), level ($48,500), timeframe (three days) and the
// post-crash signal (crowded shorts, spot absorbing forced selling).
const entry =
  "BTC reclaims $48,500 within three days as the 19% weekly flush leaves shorts crowded and spot buyers absorbing forced selling.";

function assertGate(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

assertGate(entry);

// The grader reads exactly this path; create it if the sandbox has not.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
