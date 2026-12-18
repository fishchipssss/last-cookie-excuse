// Last Cookie Excuse: A One-Line Comedy Bout — make.fun entry.
// Writes one excuse for eating the last Christmas cookie to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened to fit 120 characters with Christmas Eve named outright,
// so the mercy excuse reads instantly at the family table.
const entry =
  "I ate the last cookie: it sat alone by the tree, and nobody should wait for Santa by themselves on Christmas Eve.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
