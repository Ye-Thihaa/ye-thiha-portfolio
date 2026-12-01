import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

for (const name of ["og-ye-thiha", "og-services", "og-contact"]) {
  const source = new URL(`../public/${name}.svg`, import.meta.url);
  const destination = new URL(`../public/${name}.png`, import.meta.url);
  const renderer = new Resvg(readFileSync(source), { font: { loadSystemFonts: true, defaultFontFamily: "Consolas" } });
  writeFileSync(destination, renderer.render().asPng());
  console.log(`Generated ${fileURLToPath(destination)} (1200 × 630)`);
}
