// Donne à chaque copie de route statique son propre titre, canonical et og (audit : toutes
// les copies partageaient le titre et le canonical de la racine). S'exécute après
// prepare-static-artifact et prerender-home. Titre/description repris de sitePagesIndex et
// du routeMeta de SeoMeta (mêmes sources que le rendu client), modules/modèles/scénarios
// repris des fichiers partagés, repli sur le libellé du slug comme SeoMeta.
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve, relative } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const output = join(root, "dist", "public");
const ORIGIN = "https://kakelab-africa.pages.dev";

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pretty = slug => slug.replaceAll("-", " ").replace(/^\w/, c => c.toUpperCase());

// 1) Index des pages (source unique, aussi utilisée par SeoMeta côté client)
const meta = new Map();
const sitePages = readFileSync(join(root, "client", "src", "lib", "sitePages.ts"), "utf8");
for (const m of sitePages.matchAll(/\{ route: "([^"]+)", title: "([^"]+)", description: "([^"]+)"/g)) {
  meta.set(m[1], { title: m[2], description: m[3] });
}
const seoMeta = readFileSync(join(root, "client", "src", "components", "SeoMeta.tsx"), "utf8");
for (const m of seoMeta.matchAll(/"(\/[^"]*)": \{ title: "([^"]+)", description: "([^"]+)" \}/g)) {
  meta.set(m[1], { title: m[2].replace(/ — KAKÈLAB$/, ""), description: m[3] });
}

// 2) Modules, modèles, scénarios (titre par page de détail)
const clinical = readFileSync(join(root, "shared", "clinicalModules.ts"), "utf8");
for (const m of clinical.matchAll(/\{ id: "([^"]+)"[\s\S]{0,600}?title: "([^"]+)"/g)) {
  meta.set(`/fr/modules/${m[1]}`, { title: m[2], description: `Module opérationnel : ${m[2]}. Repères, sources et limites.` });
  meta.set(`/en/modules/${m[1]}`, { title: m[2], description: `Operational module: ${m[2]}. References, sources and limits.` });
}
const templates = readFileSync(join(root, "shared", "templates.ts"), "utf8");
for (const m of templates.matchAll(/^  \{\n    id: "([^"]+)",\n    title: "([^"]+)"/gm)) {
  meta.set(`/fr/modeles/${m[1]}`, { title: m[2], description: `Modèle documentaire : ${m[2]}.` });
  meta.set(`/en/templates/${m[1]}`, { title: m[2], description: `Document template: ${m[2]}.` });
}
const content = readFileSync(join(root, "shared", "clinicalContent.ts"), "utf8");
for (const m of content.matchAll(/\{ id: "([^"]+)"[\s\S]{0,400}?title: "([^"]+)"/g)) {
  if (!meta.has(`/fr/scenarios/${m[1]}`)) meta.set(`/fr/scenarios/${m[1]}`, { title: m[2], description: `Mise en situation : ${m[2]}.` });
  if (!meta.has(`/fr/guides/${m[1]}`)) meta.set(`/fr/guides/${m[1]}`, { title: m[2], description: `Guide opérationnel : ${m[2]}.` });
}

// 3) Parcours des copies statiques
const SKIP = new Set(["assets", "diagnostics", "_xfer", "fonts"]);
const copies = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) { if (!SKIP.has(name)) walk(full); continue; }
    if (name === "index.html") copies.push(full);
  }
})(output);

let mapped = 0, fallback = 0;
for (const file of copies) {
  const rel = relative(output, file).replaceAll("\\", "/");
  if (rel === "index.html" || rel === "404.html") continue;
  const route = "/" + rel.replace(/\/index\.html$/, "");
  const slug = route.split("/").filter(Boolean).pop() || "";
  const entry = meta.get(route);
  const title = entry ? `${entry.title} — KAKÈLAB` : `${pretty(slug)} | KAKÈLAB`;
  const description = entry ? entry.description : "Repères opérationnels et sources pour la recherche clinique. Vérifiez leur portée et leurs limites.";
  const canonical = `${ORIGIN}${route}/`;
  let html = readFileSync(file, "utf8");
  html = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`)
    // Catégorie honnête : le site refuse le conseil médical, ce n'est pas une appli de santé.
    .replaceAll('"applicationCategory":"HealthApplication"', '"applicationCategory":"EducationalApplication"');
  writeFileSync(file, html);
  entry ? mapped++ : fallback++;
}
console.log(`seo-route-meta: ${copies.length} copies inspected, ${mapped} titled from content maps, ${fallback} from slug label, HealthApplication category corrected.`);
