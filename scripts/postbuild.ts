/**
 * GitHub Pages has no server routing. Give every route its own index.html
 * (with the right title, description and canonical) and write sitemap.xml.
 * Run with Node's built-in TypeScript support: `node scripts/postbuild.ts`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { PROJECTS } from "../src/data/projects.ts";

const DIST = "dist";
const URL = "https://vedantb7.github.io";
const NAME = "Vedant Bondekar";
const shell = readFileSync(join(DIST, "index.html"), "utf8");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(path: string, title: string, description: string) {
  const url = URL + path;
  let html = shell
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`);
  return html;
}

function write(file: string, html: string) {
  mkdirSync(dirname(join(DIST, file)), { recursive: true });
  writeFileSync(join(DIST, file), html);
}

write("projects/index.html", page("/projects", `Projects | ${NAME}`, `All projects by ${NAME}: systems, security, databases and full-stack web.`));
for (const p of PROJECTS) {
  write(`projects/${p.slug}/index.html`, page(`/projects/${p.slug}`, `${p.title} | ${NAME}`, p.summary));
}
write("404.html", page("/404", `Not found | ${NAME}`, "This page does not exist."));

const urls = ["/", "/projects", ...PROJECTS.map((p) => `/projects/${p.slug}`)];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${URL}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);

console.log(`postbuild: ${PROJECTS.length + 2} route pages and sitemap.xml (${urls.length} URLs)`);
