// Writes one sample SVG per badge style to docs/previews, for the README.
// Run after changing a design: npm run previews
import { mkdirSync, writeFileSync } from "node:fs";
import { STYLES, generateSVG } from "../src/lib/badge.js";

const SAMPLE = 12847;
const dir = new URL("../docs/previews/", import.meta.url);

mkdirSync(dir, { recursive: true });
for (const { id } of STYLES) {
  writeFileSync(new URL(`${id}.svg`, dir), generateSVG(SAMPLE, id) + "\n");
}
console.log(`Wrote ${STYLES.length} previews to docs/previews/`);
