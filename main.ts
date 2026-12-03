// One-Star Earth — an alien's verdict on the planet's paperwork.
// Entry: "breakfast" — a one-star review of a hotel whose breakfast is a test of endurance.
// The complimentary breakfast ends early, has nowhere to sit, and the bread is hard enough to stop a door — standing room only, at a surcharge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const entryText = "The complimentary breakfast ends at seven, is served in a room with no chairs, and consists of bread that could stop a door. One star; I paid extra for the privilege of standing.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "");
const entryFileName = "entry.txt";
const entryPath = join(outDir, entryFileName);
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entryText);
