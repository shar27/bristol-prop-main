// Turns the built app into one complete HTML file per page, so search engines and slow phones get real content.
// Run by `npm run build` after the client build (dist/) and the server build (dist-ssr/).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const { render, pages, NOT_FOUND_URL } = await import(pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href);

const SITE = "https://bristolpropertymaintenance.co.uk";
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// React puts <title>, <meta> and <link> tags first in the output. They belong in <head>.
const HEAD_TAGS = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>)+/;

function write(file, html) {
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

function page(url) {
  const html = render(url);
  const head = html.match(HEAD_TAGS)?.[0] ?? "";
  if (!head.includes("<title>")) throw new Error(`No <title> rendered for ${url}`);
  return template.replace("<!--app-head-->", () => head).replace("<!--app-html-->", () => html.slice(head.length));
}

for (const { url, file } of pages) write(file, page(url));
write("404.html", page(NOT_FOUND_URL));

const urls = pages.filter((p) => !p.hidden).map((p) => p.url);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE}${u}</loc></url>\n`).join("")}</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /thank-you\nDisallow: /thank-you.html\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`);

// dist/index.html was the empty template until the loop above replaced it with the real home page.
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${pages.length + 1} pages, ${urls.length} in the sitemap.`);
