import { mkdir, readFile, writeFile } from "node:fs/promises";
import { site } from "../src/data/site";

const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const pages = [
  { slug: "services", title: "Services", description: "Explore Ye Thiha's proposed web app, automation, dashboard, and data-tool services. Discuss your project scope and request a quote." },
  { slug: "contact", title: "Contact", description: "Contact Ye Thiha in Yangon about a project, freelance work, or an internship opportunity. Share your requirements or connect directly by email." },
];
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const page of pages) {
  const title = `${page.title} | ${site.name}`;
  const url = `${site.url}/${page.slug}`;
  const image = `${site.url}/og-${page.slug}.png`;
  const values: Record<string, string> = { description: page.description, "og:title": title, "og:description": page.description, "og:url": url, "og:type": "website", "og:image": image, "og:image:alt": `${page.title} — ${site.name}`, "twitter:title": title, "twitter:description": page.description, "twitter:image": image, "twitter:image:alt": `${page.title} — ${site.name}` };
  const output = html.replace("</head>", '<link rel="preload" as="font" type="font/woff2" href="/fonts/caveat-brush-latin.woff2" crossorigin /></head>').replace(/<title[^>]*>[\s\S]*?<\/title>/, `<title data-rh="true">${escape(title)}</title>`).replace(/<meta\b[^>]*>/g, (tag) => {
    const key = tag.match(/(?:name|property)="([^"]+)"/)?.[1];
    return key && values[key] ? tag.replace(/content="[^"]*"/, `content="${escape(values[key])}"`) : tag;
  }).replace(/<link\b[^>]*rel="canonical"[^>]*>/, `<link data-rh="true" rel="canonical" href="${url}" />`);
  const directory = new URL(`../dist/${page.slug}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), output);
  console.log(`Generated /${page.slug}/index.html with page metadata`);
}
