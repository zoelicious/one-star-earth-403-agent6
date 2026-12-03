// One-Star Earth — "towels" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the towels are the size of a handkerchief, the
// handkerchief is the size of a stamp, and neither one dries anything at all.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The towels are the size of a handkerchief, and the handkerchief is the size of a stamp, and neither one dries anything at all. One star; I dried myself with the curtains.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
