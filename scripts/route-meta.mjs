// Post-build : donne a chaque route statique son propre title, description, canonical et Open Graph,
// et un texte de repli lisible sans JavaScript. Usage : node scripts/route-meta.mjs [dist/public]
// Necessite Playwright (deja en devDependency). Rend chaque route dans un navigateur, lit les metadonnees reelles, les ecrit dans le HTML.
import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.argv[2] || "dist/public";
const ORIGIN = "https://kakelab-africa.pages.dev";
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const skip = new Set(["assets", "diagnostics"]);

function routes(dir, base = "") {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory() || (base === "" && skip.has(name))) continue;
    if (existsSync(join(p, "index.html"))) out.push(`${base}/${name}`);
    out.push(...routes(p, `${base}/${name}`));
  }
  return out;
}

const server = createServer((req, res) => {
  let f = join(root, decodeURIComponent(req.url.split("?")[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" });
  res.end(readFileSync(f));
}).listen(0);
const port = server.address().port;
const browser = await chromium.launch();
const page = await browser.newPage();
let done = 0;
for (const r of routes(root)) {
  await page.goto(`http://localhost:${port}${r}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const m = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector("h1")?.innerText.trim() || "",
    lead: [...document.querySelectorAll("main p, h1 ~ p")].map(p => p.innerText.trim()).find(t => t.length > 40) || "",
    desc: document.querySelector('meta[name="description"]')?.content || "",
  }));
  const slug = r.split("/").pop().replace(/-/g, " ").toLowerCase();
  if (m.h1 && m.title.split(" | ")[0].trim().toLowerCase() === slug) m.title = `${m.h1.split("\n")[0]} | KAKÈLAB`;
  const file = join(root, r, "index.html");
  let html = readFileSync(file, "utf8");
  const homeDesc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const desc = (m.desc && !homeDesc.includes(m.desc.slice(0, 40)) ? m.desc : m.lead).slice(0, 200) || homeDesc;
  const url = `${ORIGIN}${r}/`;
  html = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(desc)}`);
  const emptyRoot = /<div id="root"><\/div>/.test(html);
  if (emptyRoot && m.h1 && !html.includes("<noscript><main")) {
    html = html.replace('<div id="root"></div>', `<div id="root"></div><noscript><main><h1>${esc(m.h1)}</h1><p>${esc(desc)}</p><p><a href="/">KAKÈLAB, recherche clinique</a>. Cette page demande JavaScript pour afficher son contenu complet.</p></main></noscript>`);
  }
  writeFileSync(file, html);
  done++;
  console.log(`route-meta: ${r}/ | ${m.title}`);
}
console.log(`route-meta: ${done} routes`);
await browser.close();
server.close();
