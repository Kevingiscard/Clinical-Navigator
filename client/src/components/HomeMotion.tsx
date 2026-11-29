import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { STUDIO_STEPS_EN, STUDIO_STEPS_FR } from "@/lib/studioSteps";
import "@/styles/motion.css";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Apparition douce des sections au défilement. Sans JS ou avec mouvement réduit : tout reste visible. */
export function useScrollReveal() {
  useEffect(() => {
    if (reduced() || !("IntersectionObserver" in window)) return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".cn-editorial > section:not(.cn-hero), .cn-editorial > div > section"));
    const below = nodes.filter(n => n.getBoundingClientRect().top > window.innerHeight * 0.92);
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("cn-rv-in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    below.forEach((n, i) => { n.classList.add("cn-rv"); n.style.setProperty("--rv-d", `${(i % 3) * 70}ms`); io.observe(n); });
    return () => { io.disconnect(); below.forEach(n => n.classList.remove("cn-rv", "cn-rv-in")); };
  }, []);
}

/** Barre de lecture fine en haut de page. */
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    let raf = 0;
    const update = () => { raf = 0; const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`; };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div className="cn-progress" aria-hidden="true"><div ref={ref} /></div>;
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => { const p = Math.min(1, (now - t0) / 1100); el.textContent = String(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
      el.textContent = "0"; raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); el.textContent = String(value); };
  }, [value]);
  return <><span ref={ref} aria-hidden="true">{value}</span><span className="sr-only">{value}</span></>;
}

function Helix({ label }: { label: string }) {
  const rungs = Array.from({ length: 13 }, (_, i) => i);
  return <div className="cn-helix" aria-hidden="true" data-cn-nofold="1" data-label={label}><div className="cn-helix-spin">{rungs.map(i => <div key={i} className="cn-rung" style={{ transform: `translateY(${i * 21 - 126}px) rotateY(${i * 34}deg)` }}><i /><b /><i /></div>)}</div></div>;
}

type Stat = { value: number; label: string };
export function HomeShowcase({ lang, stats }: { lang: "fr" | "en"; stats: Stat[] }) {
  const fr = lang === "fr";
  return <section className="cn-showcase" aria-labelledby="cn-showcase-title">
    <div className="container cn-showcase-grid">
      <div>
        <p className="cn-eyebrow">{fr ? "KAKÈLAB en chiffres" : "KAKÈLAB in numbers"}</p>
        <h2 id="cn-showcase-title">{fr ? "Du contenu réel, compté, pas annoncé." : "Real content, counted, not announced."}</h2>
        <ul className="cn-stats">{stats.map(s => <li key={s.label}><strong><Counter value={s.value} /></strong><span>{s.label}</span></li>)}</ul>
        <p className="cn-showcase-note">{fr ? "Chiffres lus directement dans les données du site. Gratuit, sans compte, sans cookie." : "Figures read directly from the site data. Free, no account, no cookie."}</p>
      </div>
      <figure className="cn-helix-fig"><Helix label={fr ? "Hélice d'ADN en rotation, illustration décorative" : "Rotating DNA helix, decorative illustration"} /><figcaption>{fr ? "Illustration décorative : hélice d'ADN en 3D, sans donnée réelle." : "Decorative illustration: 3D DNA helix, no real data."}</figcaption></figure>
    </div>
  </section>;
}

export function StudioJourney({ lang }: { lang: "fr" | "en" }) {
  const fr = lang === "fr";
  const steps = fr ? STUDIO_STEPS_FR : STUDIO_STEPS_EN;
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const href = fr ? "/fr/concevoir-un-essai" : "/en/trial-design";
  return <section ref={ref} className={`container cn-journey${shown ? " is-in" : ""}`} aria-labelledby="cn-journey-title">
    <div className="cn-section-heading"><div><p className="cn-eyebrow">{fr ? "Le parcours de l'atelier" : "The workshop path"}</p><h2 id="cn-journey-title">{fr ? "Concevoir un essai en 13 étapes." : "Design a trial in 13 steps."}</h2></div><p>{fr ? "De la question scientifique à l'audit de cohérence. Chaque étape garde un brouillon local, sans donnée patient." : "From the scientific question to the consistency audit. Each step keeps a local draft, with no patient data."}</p></div>
    <ol className="cn-journey-list" data-cn-nofold="1" tabIndex={0} aria-label={fr ? "Les 13 étapes de l'atelier, défilement horizontal possible" : "The 13 workshop steps, horizontally scrollable"}>{steps.map((s, i) => <li key={s[0]} style={{ ["--i" as string]: i }}><span className="cn-journey-n">{i + 1}</span><span className="cn-journey-t"><strong>{s[1]}</strong><small>{s[2]}</small></span></li>)}</ol>
    <p className="cn-journey-cta"><Link className="cn-action-primary" href={href}>{fr ? "Ouvrir l'atelier" : "Open the workshop"} <ArrowRight size={18} aria-hidden="true" /></Link></p>
    <p className="cn-journey-cta"><Link className="cn-action-primary" href={href}>{fr ? "Ouvrir l'atelier" : "Open the workshop"} <ArrowRight size={18} aria-hidden="true" /></Link></p>
  </section>;
}

/** Bloc replié par défaut (details/summary natif) : le contenu reste dans la page, sans JavaScript aussi. S'ouvre si un lien pointe vers lui. */
export function Collapsible({ id, eyebrow, title, hint, targetId, children }: { id: string; eyebrow: string; title: string; hint: string; targetId: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const openIfTarget = () => { if (window.location.hash === `#${targetId}` && ref.current) { ref.current.open = true; document.getElementById(targetId)?.scrollIntoView(); } };
    const onClick = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest?.(`a[href="#${targetId}"]`); if (a && ref.current) { ref.current.open = true; e.preventDefault(); window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }), 30); } };
    openIfTarget();
    window.addEventListener("hashchange", openIfTarget);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("hashchange", openIfTarget); document.removeEventListener("click", onClick); };
  }, [targetId]);
  return <section className="container cn-fold-block" aria-labelledby={`${id}-t`}>
    <details ref={ref} id={id}>
      <summary><span><span className="cn-eyebrow">{eyebrow}</span><strong id={`${id}-t`}>{title}</strong><small>{hint}</small></span><span className="cn-fold-plus" aria-hidden="true">+</span></summary>
      <div className="cn-fold-body">{children}</div>
    </details>
  </section>;
}
