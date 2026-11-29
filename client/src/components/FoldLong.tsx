import { useEffect } from "react";
import { useLocation } from "wouter";
import "@/styles/compact.css";

// Replie les longues listes (9 éléments ou plus) après les 6 premiers, avec un bouton "Voir les N autres".
// Le contenu reste dans la page : le bouton le rouvre. Les zones avec champs de saisie ne sont jamais repliées.
const KEEP = 6;
const MIN = 9;

function fold(root: Element) {
  const cands = Array.from(root.querySelectorAll<HTMLElement>("ul,ol,div,tbody")).filter(el => {
    if (el.dataset.cnFolded) return false;
    if (el.closest("header,footer,nav,aside,[role=dialog],form,[data-cn-nofold],.cn-fold-wrap")) return false;
    const kids = Array.from(el.children).filter(c => c.tagName !== "SCRIPT");
    if (kids.length < MIN) return false;
    const tag = kids[0].tagName;
    if (!kids.every(k => k.tagName === tag)) return false;
    if (el.querySelector("input,select,textarea,button[type=submit]")) return false;
    return true;
  });
  // éléments les plus externes d'abord ; on ne replie pas un conteneur dans un conteneur déjà replié
  for (const el of cands) {
    if (el.closest("[data-cn-folded]")) continue;
    const kids = Array.from(el.children) as HTMLElement[];
    const hidden = kids.slice(KEEP);
    el.dataset.cnFolded = "1";
    hidden.forEach(k => k.setAttribute("data-cn-fold", "1"));
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cn-fold-btn";
    let open = false;
    const render = () => { const en = /^\/en(\/|$)/.test(window.location.pathname); btn.textContent = open ? (en ? "Collapse the list" : "Réduire la liste") : (en ? `Show the other ${hidden.length}` : `Voir les ${hidden.length} autres`); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => { open = !open; hidden.forEach(k => open ? k.removeAttribute("data-cn-fold") : k.setAttribute("data-cn-fold", "1")); render(); });
    render();
    el.insertAdjacentElement("afterend", btn);
  }
}

export function FoldLong() {
  const [loc] = useLocation();
  useEffect(() => {
    let timer = 0;
    const run = () => { window.clearTimeout(timer); timer = window.setTimeout(() => { if (/\/(confidentialite|privacy|mentions-legales|conditions|terms|mes-donnees)\/?$/.test(window.location.pathname)) return; const root = document.querySelector("main"); if (root) fold(root); }, 250); };
    const obs = new MutationObserver(run);
    obs.observe(document.body, { childList: true, subtree: true });
    run();
    const stop = window.setTimeout(() => obs.disconnect(), 12000);
    return () => { obs.disconnect(); window.clearTimeout(timer); window.clearTimeout(stop); };
  }, [loc]);
  return null;
}
