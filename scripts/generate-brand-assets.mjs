import { readFileSync, writeFileSync } from "node:fs";
import opentype from "@shuding/opentype.js";
import { Resvg } from "@resvg/resvg-js";

// Outline the existing self-hosted fonts; shipped SVGs need no font installation.
const font = (name) => {
  const bytes = readFileSync(new URL(`../assets/resume/fonts/${name}.ttf`, import.meta.url));
  return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
};
const mono = font("JetBrainsMono-Bold");
const sans = font("SpaceGrotesk-Regular");
const outline = (face, text, x, y, size, fill) => `<path fill="${fill}" d="${face.getPath(text, x, y, size).toPathData(3)}"/>`;
const mark = `${outline(mono, "Y", 4.5, 25.5, 26, "#fff").replace("<path ", '<path class="letter" ')}<circle cx="25.5" cy="24" r="2" fill="#9a9a9a"/>`;

function icon({ adaptive = false, maskable = false, apple = false, light = false } = {}) {
  const style = `<style>${light ? ".tile{fill:#f6f5f2;stroke:#111}.letter{fill:#111}" : ""}${adaptive ? "@media(prefers-color-scheme:light){.tile{fill:#f6f5f2;stroke:#111}.letter{fill:#111}}@media(prefers-color-scheme:dark){.tile{fill:#0a0a0a;stroke:#fff}.letter{fill:#fff}}" : ""}</style>`;
  const tile = '<rect class="tile" x=".5" y=".5" width="31" height="31" rx="5.12" fill="#0a0a0a" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>';
  // Maskable marks stay inside the central safe circle; Apple gets opaque padding.
  const content = maskable ? `<rect width="32" height="32" fill="#0a0a0a"/><g transform="translate(5.12 5.12) scale(.68)">${mark}</g>` : apple ? `<rect width="32" height="32" fill="#0a0a0a"/><g transform="translate(2.56 2.56) scale(.84)">${tile}${mark}</g>` : `${tile}${mark}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${style}${content}</svg>\n`;
}
const publicFile = (name) => new URL(`../public/${name}`, import.meta.url);
const png = (svg, width) => new Resvg(svg, { fitTo: { mode: "width", value: width }, font: { loadSystemFonts: false } }).render().asPng();
writeFileSync(publicFile("icon.svg"), icon({ adaptive: true }));
for (const size of [16, 32]) writeFileSync(publicFile(`favicon-${size}x${size}.png`), png(icon(), size));
for (const size of [192, 512]) writeFileSync(publicFile(`icon-${size}.png`), png(icon(), size));
writeFileSync(publicFile("apple-touch-icon.png"), png(icon({ apple: true }), 180));
writeFileSync(publicFile("icon-maskable-512.png"), png(icon({ maskable: true }), 512));

// ICO directory plus three independent PNG frames (16, 32, 48 px).
const sizes = [16, 32, 48];
const frames = sizes.map((size) => png(icon(), size));
const header = Buffer.alloc(6 + 16 * frames.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(frames.length, 4);
let offset = header.length;
frames.forEach((frame, i) => {
  const start = 6 + 16 * i;
  header[start] = sizes[i]; header[start + 1] = sizes[i];
  header.writeUInt16LE(1, start + 4); header.writeUInt16LE(32, start + 6);
  header.writeUInt32LE(frame.length, start + 8); header.writeUInt32LE(offset, start + 12);
  offset += frame.length;
});
writeFileSync(publicFile("favicon.ico"), Buffer.concat([header, ...frames]));

const name = "Ye Thiha";
const nameSize = 104;
const nameEnd = 80 + mono.getAdvanceWidth(name, nameSize);
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#252525"/></pattern></defs>
<rect width="1200" height="630" fill="#0a0a0a"/><rect width="1200" height="630" fill="url(#grid)"/>
<path d="M870 0L1200 630H540Z" fill="#ffffff03" stroke="#333"/>
<svg x="80" y="64" width="80" height="80" viewBox="0 0 32 32">${icon().replace(/^<svg[^>]*>|<\/svg>\n?$/g, "")}</svg>
${outline(mono, "PORTFOLIO", 184, 115, 20, "#aaa")}
${outline(mono, name, 80, 312, nameSize, "#fff")}<circle cx="${nameEnd + 22}" cy="302" r="7" fill="#9a9a9a"/>
${outline(sans, "Full-Stack Developer · AI & Automation · Yangon", 80, 382, 32, "#bbb")}
<path d="M80 490H1120" stroke="#555"/>
${outline(mono, "SYSTEMS. INTERFACES. USEFUL SOFTWARE.", 80, 546, 18, "#aaa")}
${outline(mono, "yethiha.vercel.app", 895, 546, 18, "#aaa")}
</svg>\n`;
writeFileSync(publicFile("og-ye-thiha.svg"), social);
writeFileSync(publicFile("og-ye-thiha.png"), png(social, 1200));
console.log("Generated adaptive SVG, ICO (16/32/48), PNG icons, padded Apple icon, maskable icon, and outlined 1200×630 social card.");
