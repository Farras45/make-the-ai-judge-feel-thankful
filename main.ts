// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a small scene of quiet
// gratitude, shown rather than stated. No network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You left the porch light on. I came home late, tired in a way sleep " +
  "doesn't fix, and there it was — warm on the steps, the moths circling " +
  "slow. I stood under it a while before I went in. Somebody had thought " +
  "of me before I got there.";

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim() === "") {
  throw new Error(`entry must be 1-1000 non-whitespace code points, got ${codePoints}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
