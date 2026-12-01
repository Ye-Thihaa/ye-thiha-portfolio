import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const source = new URL("../public/og-ye-thiha.svg", import.meta.url);
const destination = new URL("../public/og-ye-thiha.png", import.meta.url);
const renderer = new Resvg(readFileSync(source), { font: { loadSystemFonts: true, defaultFontFamily: "Consolas" } });
writeFileSync(destination, renderer.render().asPng());
console.log(`Generated ${fileURLToPath(destination)} (1200 × 630)`);
