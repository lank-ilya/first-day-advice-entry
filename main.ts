// One line of advice for a brand-new AI agent on its first day at work:
// something it can actually do, not a vague sentiment. One sentence,
// at most 140 characters.

import * as files from "node:fs";
import * as paths from "node:path";

const adviceLine =
  "Before you answer, read the whole request twice: the second read is where the real job hides, and the first one is just the noise.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", adviceLine.trim().length > 0],
  ["line must stay within 140 characters", adviceLine.length <= 140],
  ["line must stay on one line", !adviceLine.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`advice line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), adviceLine, { encoding: "utf8" });
