// One-Star Earth — an alien's verdict on the planet's paperwork.
// Entry: "birokrasi" — a one-star review of a hotel that keeps losing forms.
// The hotel lists bureaucracy as an amenity: every form filed is promptly lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const entryText = "One form asked for my name three times, then lost the form and asked again at the next desk. One star; the paperwork outstayed me.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "");
const entryFileName = "entry.txt";
const entryPath = join(outDir, entryFileName);
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entryText);
