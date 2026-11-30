// Petits pictogrammes descriptifs devant les titres (h1, h2, h3). Formes Lucide (licence ISC), intégrées dans la page :
// aucune requête externe. Un titre garde son texte ; l'icône est décorative (pseudo-élément, masquée aux lecteurs d'écran).
const ICONS: Record<string, string> = {
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3M7.5 15h9"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3.2 3.2 0 0 1 0 6M18 14a6 6 0 0 1 3 6"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  scale: '<path d="M12 3v18M6 21h12M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  tool: '<path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  download: '<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M13 16V7M18 16v-8"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 17.5L12 22l9-4.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>',
  inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
  step: '<circle cx="12" cy="12" r="9"/><path d="M10 8l4 4-4 4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
};
const RULES: Array<[RegExp, string]> = [
  [/confidential|privacy|donn[ée]es perso|vie priv|rgpd|cookie|s[ée]curit|security|data protection/i, "lock"],
  [/mention|l[ée]gal|terms|conditions|licen|droit|law|regul|r[ée]glement|juridic|consent|consentement|autoris|ethic|[ée]thique/i, "scale"],
  [/risque|risk|alert|attention|erreur|error|probl[eè]me|problem|danger|warning|limite|limit|avertiss|non[- ]confo/i, "alert"],
  [/contact|courriel|email|e-mail|signaler|report/i, "mail"],
  [/outil|tool|calcul|g[ée]n[ée]rat|export|import|lab\b|atelier|workshop|studio/i, "tool"],
  [/t[ée]l[ée]charg|download|sauvegard|brouillon|draft|backup/i, "download"],
  [/mod[èe]le|template|document|fiche|sheet|protocole|protocol|rapport|report|formulaire|form\b|lettre|letter|checklist|liste|list\b|crf|sop/i, "file"],
  [/m[ée]thod|[ée]tape|step|parcours|path|processus|process|flux|workflow|plan\b|how it works|comment/i, "list"],
  [/gloss|lexique|d[ée]finition|ressource|resource|r[ée]f[ée]rence|source|bibliograph|cite|citation|sommaire|guide|module|campus|formation|training|cours|learn|appren/i, "book"],
  [/cherch|search|recherche|trouver|find|explor/i, "search"],
  [/afrique|africa|b[ée]nin|carte|map|juridiction|jurisdiction|r[ée]gion|pays|country|ouest|west/i, "map"],
  [/statist|chiffre|donn[ée]e|data|r[ée]sultat|result|analyse|analysis|suivi|progress|tableau de bord|dashboard|monitor|mesure|score/i, "chart"],
  [/essai|trial|[ée]tude|study|conception|design|phase|sc[ée]nario|scenario|cas\b|case|exemple|example/i, "flask"],
  [/r[ôo]le|role|[ée]quipe|team|investig|auteur|author|qui |who|public|audience|participant|patient|about|propos/i, "users"],
  [/statut|status|version|historique|history|date|calendrier|schedule|veille|watch|actualit|news/i, "clock"],
  [/conseil|astuce|tip|id[ée]e|why|pourquoi|principe|principle|objectif|goal|vision/i, "bulb"],
  [/niveau|level|catalogue|catalog|biblioth|librar|collection|th[èe]me|topic|cat[ée]gor|domaine|domain/i, "layers"],
  [/faq|question|aide|help|support/i, "help"],
  [/qualit|quality|exigence|bonne|good|best|excellence|valid|v[ée]rif|check/i, "shield"],
  [/accueil|home|start|commenc|d[ée]marr|bienvenue|welcome|orient/i, "compass"],
];
function iconFor(text: string, tag: string): string {
  for (const [re, name] of RULES) if (re.test(text)) return name;
  return tag === "H1" ? "compass" : tag === "H2" ? "info" : "star";
}
function build(): string {
  const svg = (inner: string) => `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${inner}</svg>`)}")`;
  let css = '[data-ico]::before{content:"";display:inline-block;width:.95em;height:.95em;margin-inline-end:.45em;vertical-align:-.1em;background:currentColor;opacity:.72;-webkit-mask:var(--ico) center/contain no-repeat;mask:var(--ico) center/contain no-repeat}h1[data-ico]::before{width:.8em;height:.8em;vertical-align:-.04em}h3[data-ico]::before{width:.9em;height:.9em}h1,h2,h3{text-wrap:balance}p{text-wrap:pretty}td,th,time,output{font-variant-numeric:tabular-nums}main img{outline:1px solid rgba(0,0,0,.1);outline-offset:-1px}@media (prefers-reduced-motion:no-preference){main>*:nth-child(-n+4){animation:kkin .3s ease-out backwards}main>*:nth-child(2){animation-delay:.1s}main>*:nth-child(3){animation-delay:.2s}main>*:nth-child(4){animation-delay:.3s}@keyframes kkin{from{opacity:0;transform:translateY(12px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}}@media (prefers-reduced-motion:no-preference){:where(button,.btn){transition-property:scale,color,background-color,border-color,box-shadow,transform,opacity;transition-duration:150ms;transition-timing-function:ease-out}}@media (prefers-reduced-motion:no-preference){button:not(:disabled):active,a.btn:active,.btn:not(:disabled):active{scale:.96}}[data-ico-block]::before{float:left;margin-top:.15em}';
  for (const [name, inner] of Object.entries(ICONS)) css += `[data-ico="${name}"]{--ico:${svg(inner)}}`;
  return css;
}
const LEAF = "p,span,div,label,dt,legend,small,li";
function leafIcon(el: HTMLElement, text: string): string | null {
  if (/^(étape|etape|step)\s*\d/i.test(text)) return "step";
  if (/^(aucun|aucune|pas de |rien |no |nothing|not found)/i.test(text) && text.length < 160) return "inbox";
  if (/^(vérifié|verified|termin|complet|valid[ée]|réussi|ok\b|passed)/i.test(text) && text.length < 30) return "check";
  const cls = typeof el.className === "string" ? el.className : "";
  if (/uppercase/.test(cls) && /tracking/.test(cls) && text.length < 48) return iconFor(text, "H2");
  return null;
}
function applyLeaves(scope: Element) {
  scope.querySelectorAll<HTMLElement>(LEAF).forEach(el => {
    if (el.hasAttribute("data-ico") || el.children.length > 0 || el.closest("[role=dialog],nav,button,a,summary,[data-no-ico]")) return;
    if (el.querySelector("svg") || el.previousElementSibling?.tagName === "svg") return;
    const text = (el.textContent ?? "").trim();
    if (!text) return;
    const n = leafIcon(el, text);
    if (n) el.setAttribute("data-ico", n);
  });
  scope.querySelectorAll<HTMLElement>("[role=alert],[role=status]").forEach(el => {
    if (el.hasAttribute("data-ico") || el.querySelector("svg") || el.closest("[data-no-ico]") || (el.textContent ?? "").trim().length < 3) return;
    el.setAttribute("data-ico", "info");
    el.setAttribute("data-ico-block", "");
  });
}

function hoverOnly(): void {
  try{
    for(let si=0;si<document.styleSheets.length;si++){
      const sh = document.styleSheets[si]; let rules: CSSRuleList;
      try{rules=sh.cssRules}catch{continue}
      if(!rules||(sh.ownerNode as HTMLElement | null)?.id==="heading-icons")continue;
      for(let i=rules.length-1;i>=0;i--){
        const r=rules[i] as CSSStyleRule;
        if(r.type===1&&/:hover/.test(r.selectorText)){
          const css=r.cssText;
          try{sh.deleteRule(i);sh.insertRule("@media (hover:hover){"+css+"}",i)}catch{}
        }
      }
    }
  }catch{}
}
function apply() {
  const scope = document.querySelector("main") ?? document.body;
  scope.querySelectorAll<HTMLElement>("h1,h2,h3").forEach(h => {
    if (h.hasAttribute("data-ico") || h.closest("[role=dialog],nav,[data-no-ico]")) return;
    const text = (h.textContent ?? "").trim();
    if (!text) return;
    h.setAttribute("data-ico", iconFor(text, h.tagName));
  });
  applyLeaves(scope);
}
export function initHeadingIcons() {
  if (typeof document === "undefined" || document.getElementById("heading-icons")) return;
  const style = document.createElement("style");
  style.id = "heading-icons";
  style.textContent = build();
  document.head.appendChild(style);
  hoverOnly(); window.addEventListener("load", hoverOnly);
  let queued = false;
  const run = () => { queued = false; apply(); };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  schedule();
}
