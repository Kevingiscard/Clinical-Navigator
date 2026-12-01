// Mapping between French and English pages. Kept small: it is used by the language switcher on every page.
export const enRoutes: Record<string, { en: string; fr: string }> = {
  status: { en: "/en/status", fr: "/fr/statut-et-versions" },
  method: { en: "/en/method", fr: "/fr/methode-editoriale" },
  cite: { en: "/en/how-to-cite", fr: "/fr/comment-citer" },
  sources: { en: "/en/sources", fr: "/fr/sources" },
  limits: { en: "/en/limits", fr: "/fr/limites" },
  privacy: { en: "/en/privacy", fr: "/fr/confidentialite" },
  terms: { en: "/en/terms", fr: "/fr/conditions" },
  how: { en: "/en/how-it-works", fr: "/fr/comment-ca-marche" },
  about: { en: "/en/about", fr: "/fr/a-propos" },
  contact: { en: "/en/contact", fr: "/fr/contact" },
  author: { en: "/en/author", fr: "/fr/auteur" },
  tools: { en: "/en/tools", fr: "/fr/outils" },
  learning: { en: "/en/training", fr: "/fr/formation" },
  campus: { en: "/en/campus", fr: "/fr/campus" },
  glossary: { en: "/en/glossary", fr: "/fr/ressources" },
  standards: { en: "/en/trial-standards", fr: "/fr/referentiels-essais" },
  scenarios: { en: "/en/scenarios", fr: "/fr/scenarios" },
  modules: { en: "/en/modules", fr: "/fr/modules" },
  roles: { en: "/en/roles", fr: "/fr/campus/roles" },
  quiz: { en: "/en/practice-quiz", fr: "/fr/entrainement" },
  workshops: { en: "/en/campus-workshops", fr: "/fr/campus/ateliers" },
  design: { en: "/en/trial-design", fr: "/fr/concevoir-un-essai" },
  westafrica: { en: "/en/west-africa", fr: "/fr/afrique-ouest" },
  trialtools: { en: "/en/trial-design-tools", fr: "/fr/concevoir-un-essai/outils" },
  extended: { en: "/en/extended-tools", fr: "/fr/outils-etendus" },
  templates: { en: "/en/templates", fr: "/fr/modeles" },
  watch: { en: "/en/watch", fr: "/fr/veille" },
  problem: { en: "/en/problem", fr: "/fr/probleme" },
  support: { en: "/en/support", fr: "/fr/soutenir" },
  offers: { en: "/en/offers", fr: "/fr/offres" },
  dataregister: { en: "/en/data-register", fr: "/fr/registre-donnees" },
  contributionpolicy: { en: "/en/contribution-policy", fr: "/fr/politique-contributions" },
  datareuse: { en: "/en/data-reuse", fr: "/fr/collecte-reutilisation" },
  ip: { en: "/en/intellectual-property", fr: "/fr/propriete-intellectuelle" },
  retention: { en: "/en/retention-security", fr: "/fr/conservation-securite" },
  home: { en: "/en", fr: "/" },
  install: { en: "/en/install", fr: "/fr/installer" },
  quote: { en: "/en/quote", fr: "/fr/offre-sur-devis" },
  updatekit: { en: "/en/update-kit", fr: "/fr/mise-a-jour" },
};

export function frToEnPath(path: string): string | null {
  const clean = path.replace(/\/$/, "") || "/";
  const hit = Object.values(enRoutes).find(r => r.fr === clean);
  if (!hit && clean === "/fr/explorer") return "/en/scenarios";
  if (!hit && clean.startsWith("/fr/modules/")) return `/en${clean.slice(3)}`;
  if (!hit && clean.startsWith("/fr/modeles/")) return `/en/templates/${clean.slice(12)}`;
  return hit ? hit.en : null;
}
export function enToFrPath(path: string): string | null {
  const clean = path.replace(/\/$/, "") || "/";
  const hit = Object.values(enRoutes).find(r => r.en === clean);
  if (!hit && clean.startsWith("/en/modules/")) return `/fr${clean.slice(3)}`;
  if (!hit && clean.startsWith("/en/templates/")) return `/fr/modeles/${clean.slice(14)}`;
  return hit ? hit.fr : null;
}

