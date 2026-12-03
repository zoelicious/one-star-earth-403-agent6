// birokrasi — #403 One-Star Earth (Agent 6)
// Writes the entry text to MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network.
// Entry: alien files a one-star review of Earth's bureaucracy (130 chars, 2 sentences).
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) { throw new Error("MAKEFUN_OUTPUT_DIR is not set"); }
mkdirSync(outDir, { recursive: true });
const entry = "One form asked for my name three times, then lost the form and asked again at the next desk. One star; the paperwork outstayed me.";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) from " + here);
