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

// 1b) Paires FR/EN et libellés anglais (source : enRoutes.ts et enContent.ts)
const enRoutesSrc = readFileSync(join(root, "client", "src", "lib", "enRoutes.ts"), "utf8");
const pairs = new Map(); // route en -> route fr et inverse
const enKeyByRoute = new Map();
for (const m of enRoutesSrc.matchAll(/^\s+(\w+): \{ en: "([^"]+)", fr: "([^"]+)" \}/gm)) {
  pairs.set(m[2], m[3]); pairs.set(m[3], m[2]); enKeyByRoute.set(m[2], m[1]);
}
const enContentSrc = readFileSync(join(root, "client", "src", "lib", "enContent.ts"), "utf8");
const labelsBlock = (enContentSrc.match(/export const enLabels[^{]*\{([\s\S]*?)\n\};/) || [])[1] || "";
const enLabel = new Map([...labelsBlock.matchAll(/(\w+): "([^"]+)"/g)].map(m => [m[1], m[2]]));
meta.set("/en", { title: "KAKÈLAB, clinical research made clear", description: "Operational references, workflows, checklists and sources for clinical research, in English. Free, no account, no patient data." });
meta.set("/en/tools", { title: "Practical tools for clinical research", description: "Free calculators and checklists for clinical research teams: visit windows, sample size, budget and more. Calculations run in your browser." });
meta.set("/fr/outils", { title: "Outils pratiques pour la recherche clinique", description: "Calculateurs et listes de contrôle gratuits pour les équipes de recherche clinique : fenêtres de visite, taille d'échantillon, budget. Les calculs restent dans votre navigateur." });
const alt = (route) => {
  const other = pairs.get(route) || (route === "/" ? "/en" : route === "/en" ? "/" : null);
  if (!other) return "";
  const fr = route.startsWith("/en") ? other : route, en = route.startsWith("/en") ? route : other;
  const u = r => `${ORIGIN}${r === "/" ? "/" : r + "/"}`;
  return `<link rel="alternate" hreflang="fr" href="${u(fr)}" /><link rel="alternate" hreflang="en" href="${u(en)}" /><link rel="alternate" hreflang="x-default" href="${u(fr)}" />`;
};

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
  const isEn = route === "/en" || route.startsWith("/en/");
  const label = isEn ? (enLabel.get(enKeyByRoute.get(route)) || pretty(slug)) : pretty(slug);
  const title = entry ? `${entry.title} — KAKÈLAB` : `${label} | KAKÈLAB`;
  const description = entry ? entry.description : (isEn ? "Operational references and sources for clinical research. Check their scope and limits." : "Repères opérationnels et sources pour la recherche clinique. Vérifiez leur portée et leurs limites.");
  const canonical = `${ORIGIN}${route}/`;
  let html = readFileSync(file, "utf8");
  if (isEn) html = html.replace('<html lang="fr"', '<html lang="en"');
  const hl = alt(route);
  if (hl && !html.includes('hreflang="x-default"')) html = html.replace("</head>", hl + "</head>");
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
// Accueil FR : hreflang vers /en/
{
  const f = join(output, "index.html"); let h = readFileSync(f, "utf8");
  const hl = alt("/");
  if (hl && !h.includes('hreflang="x-default"')) { h = h.replace("</head>", hl + "</head>"); writeFileSync(f, h); }
}
console.log(`seo-route-meta: ${copies.length} copies inspected, ${mapped} titled from content maps, ${fallback} from slug label, HealthApplication category corrected.`);
