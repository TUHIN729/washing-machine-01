// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// Writes one first-person line in a washing machine's voice to
// /output/entry.txt. The grader mounts /output root-owned, so this
// program never removes the directory itself — it only creates it
// if missing and writes the file inside it.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: an exhausted spouse's complaint. Only a washing machine
// has a dryer for a partner, does the washing, and resents the one
// who just stands there getting hot.
const LINE =
  "I do all the emotional labour in this marriage \u2014 I wash, and the dryer just stands there getting hot.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Guard the sealed gate: the entry must be 1–280 UTF-8 chars, not
// only whitespace. Fail loudly here rather than shipping an invalid file.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} chars; gate needs 1–280`);
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
