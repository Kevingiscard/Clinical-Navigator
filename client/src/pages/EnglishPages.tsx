import { PrintOpen } from "@/components/PrintOpen";
import { ExportFallback } from "@/components/ExportFallback";
import { PrivacySchema } from "@/components/PrivacySchema";
import { useEffect, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Compass, ShieldCheck } from "lucide-react";
import { TrialIllustration } from "@/components/IllustratedPrimer";
import { instagramHandle, instagramUrl, tiktokUrl } from "@/lib/contactInfo";
import { ProtectedMail } from "@/components/ProtectedMail";
import portrait from "@/assets/author-portrait.webp";
import { MODULE_COUNT, SCENARIO_COUNT } from "@/lib/contentCounts";
import { HomeShowcase, ReadingProgress, StudioJourney, useScrollReveal } from "@/components/HomeMotion";
import { enAuthor, enHome, enInfo, enLabels } from "@/lib/enContent";
import { enRoutes } from "@/lib/enRoutes";
import "@/styles/editorial.css";
import "@/styles/author-portrait.css";

const ORIGIN = "https://kakelab-africa.pages.dev";
const ISSUES_URL = "https://github.com/cafebenin/kakelab/issues/new";
const navKeys = ["tools", "extended", "trialtools", "campus", "workshops", "quiz", "roles", "glossary", "standards", "scenarios", "modules", "learning", "status", "method", "cite", "sources", "limits", "privacy", "terms", "how", "about", "author", "contact", "install", "updatekit", "dataregister", "ip"];

function setLink(rel: string, attrs: Record<string, string>) {
  const el = document.createElement("link");
  el.setAttribute("rel", rel);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  el.setAttribute("data-en-page", "1");
  document.head.appendChild(el);
}

export function useEnglishMeta(key: string, title: string, description: string, paths?: { en: string; fr: string }) {
  useEffect(() => {
    const route = paths ?? enRoutes[key];
    const enUrl = `${ORIGIN}${route.en === "/en" ? "/en/" : `${route.en}/`}`;
    const frUrl = `${ORIGIN}${route.fr === "/" ? "/" : `${route.fr}/`}`;
    const previousLang = document.documentElement.lang;
    document.documentElement.lang = "en";
    document.title = `${title} | KAKÈLAB`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${title} | KAKÈLAB`);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", `${title} | KAKÈLAB`);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", enUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", enUrl);
    setLink("alternate", { hreflang: "en", href: enUrl });
    setLink("alternate", { hreflang: "fr", href: frUrl });
    setLink("alternate", { hreflang: "x-default", href: frUrl });
    try { window.sessionStorage.setItem("cn-lang", "en"); } catch { /* storage unavailable */ }
    return () => {
      document.documentElement.lang = previousLang || "fr";
      document.querySelectorAll("link[data-en-page]").forEach(node => node.remove());
    };
  }, [key, title, description, paths?.en, paths?.fr]);
}

export function EnShell({ children, current, frHref: frHrefProp }: { children: ReactNode; current: string; frHref?: string }) {
  const frHref = frHrefProp ?? enRoutes[current].fr;
  return <div lang="en">
    <header className="sticky top-0 z-40 border-b border-[#dfe9e6]/90 bg-[#f8fbfa]/95">
      <div className="container flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
        <Link href="/en" className="flex items-center gap-3 no-underline">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d2b36] text-[#b7e0cf] shadow-sm"><Compass className="h-5 w-5" aria-hidden="true" /></span>
          <span className="leading-none"><span className="block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#58716f]">Clinical research</span><span className="mt-1 block font-serif text-xl font-bold tracking-tight text-[#0d2b36]">KAKÈLAB</span></span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#123c40]">
          {["tools", "status", "method", "limits", "author"].map(key => <Link key={key} href={enRoutes[key].en} aria-current={current === key ? "page" : undefined} className={current === key ? "underline" : "no-underline hover:underline"}>{enLabels[key]}</Link>)}
          <Link href={frHref} aria-label="Lire cette page en français" className="rounded-lg border border-[#cfe0da] px-3 py-1.5 text-xs font-bold text-[#294d4b] no-underline hover:bg-[#eaf3ef]">Français</Link>
        </nav>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}><PrintOpen /><ExportFallback lang="en" />{children}{current === "privacy" ? <PrivacySchema lang="en" /> : null}</main>
    <footer className="mt-16 border-t border-[#dfe9e6] bg-[#edf4f1]">
      <div className="container py-10">
        <div className="flex items-center gap-2 font-serif text-xl font-bold text-[#0d2b36]"><Compass className="h-5 w-5 text-[#287c71]" aria-hidden="true" />KAKÈLAB</div>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#526b68]">An operational and documentation guide for clinical research. It does not replace the protocol, the SOPs or the competent people.</p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {navKeys.filter(key => enRoutes[key]).map(key => <li key={key}><Link href={enRoutes[key].en} className="text-[#355a57] hover:text-[#0d2b36]">{enLabels[key]}</Link></li>)}
          <li><Link href="/fr/mentions-legales" className="text-[#355a57] hover:text-[#0d2b36]">Legal notice (French only)</Link></li>
        </ul>
      </div>
      <div className="border-t border-[#d8e5df] py-4 text-center text-xs text-[#365f56]">KAKÈLAB · Created and developed by <Link href="/en/author" className="underline">Kevin HOUNSINOU</Link>, physician, clinical research coordinator · Content released under <a href="https://creativecommons.org/licenses/by/4.0/deed.en" className="underline" rel="noopener noreferrer" target="_blank">CC BY 4.0</a> · Do not enter any data that could identify a person.</div>
    </footer>
  </div>;
}

export function EnInfoPage({ kind }: { kind: string }) {
  const page = enInfo[kind];
  useEnglishMeta(kind, page.title, page.description);
  return <EnShell current={kind}>
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-12"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">{page.eyebrow}</p><h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-[#0d2b36]">{page.title}</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-[#526b67]">{page.intro}</p></div></section>
    <section className="container py-10"><div className="max-w-3xl space-y-5">{page.sections.map(section => <article key={section.title} style={{ overflowWrap: "anywhere" }} className="min-w-0 break-words rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm sm:p-7"><h2 className="font-serif text-2xl font-bold text-[#153e43]">{section.title}</h2><p className="mt-3 leading-7 text-[#506965]">{section.text}</p></article>)}</div></section>
  </EnShell>;
}

export function EnHome() {
  useScrollReveal();
  useEnglishMeta("home", "Clinical research, landmarks and method", "KAKÈLAB: a free site with landmarks and method for clinical research, from the scientific question to protocol checks. No patient data.");
  const h = enHome;
  return <EnShell current="home"><ReadingProgress />
    <div className="cn-editorial">
      <section className="cn-hero"><div className="container cn-hero-grid">
        <div><p className="cn-eyebrow"><span className="cn-small-rule" /> {h.eyebrow}</p><h1>{h.title1}<br /><em>{h.title2}</em></h1><p className="cn-hero-intro">{h.intro}</p>
          <div className="cn-hero-actions"><Link className="cn-action-primary" href="/fr/concevoir-un-essai">{h.cta} {h.ctaNote} <ArrowRight size={18} aria-hidden="true" /></Link></div>
          <ul className="cn-hero-reassurance">{h.reassurance.map(item => <li key={item}><CheckCircle2 size={16} aria-hidden="true" />{item}</li>)}</ul></div>
        <figure className="cn-hero-figure"><div className="cn-figure-label"><span>The research notebook</span><span>Methodological edition / 01</span></div><TrialIllustration /><p className="cn-figure-footnote">Original educational illustration, no real data.</p></figure>
      </div></section>
      <div className="cn-scope-strip"><div className="container"><ShieldCheck size={21} aria-hidden="true" /><p><strong>{h.scope}</strong> {h.scopeText}</p><Link href="/en/limits">{h.scopeLink} ↗</Link></div></div>
      <HomeShowcase lang="en" stats={[{ value: MODULE_COUNT, label: "modules" }, { value: SCENARIO_COUNT, label: "scenarios" }, { value: 13, label: "steps in the workshop" }]} />
      <section className="container cn-paths" aria-labelledby="en-doors"><div className="cn-section-heading"><div><h2 id="en-doors">{h.doorsTitle}</h2></div><p>{h.doorsIntro}</p></div>
        <div className="cn-path-grid">{h.doors.map((door, index) => <Link key={door.href} href={door.href} className="cn-path-card"><div className="cn-path-top"><span>0{index + 1}</span></div><h3>{door.title}</h3><p>{door.text}</p><span className="cn-card-action">{door.label}<ArrowRight size={17} aria-hidden="true" /></span></Link>)}</div></section>
      <StudioJourney lang="en" />
      <section className="container cn-paths" aria-labelledby="en-read"><div className="cn-section-heading"><div><h2 id="en-read">{h.readTitle}</h2></div></div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{h.readItems.filter(key => enRoutes[key]).map(key => <li key={key}><Link href={enRoutes[key].en} className="block rounded-xl border border-[#dbe8e3] bg-white px-4 py-3 font-semibold text-[#153e43] no-underline hover:bg-[#eaf3ef]">{enLabels[key]}</Link></li>)}</ul>
        <h3 className="mt-10 font-serif text-xl font-bold text-[#153e43]">{h.frOnlyTitle}</h3><p className="mt-2 max-w-3xl leading-7 text-[#506965]">{h.frOnlyText}</p></section>
    </div>
  </EnShell>;
}

export function EnAuthor() {
  const c = enAuthor;
  useEnglishMeta("author", c.name, "Portrait of Giscard Kevin HOUNSINOU, physician and author of KAKÈLAB: training, clinical research experience and the project.");
  return <EnShell current="author"><article className="pa-page">
    <header className="pa-header"><p className="pa-kicker">Portrait</p><h1>{c.name}</h1><p className="pa-intro">{c.intro}</p><figure><img src={portrait} width="1313" height="875" alt={c.alt} /><figcaption>Illustration made for this portrait.</figcaption></figure></header>
    <div className="pa-body">
      <section><p className="pa-kicker">The story</p><h2>A path between Asia, Africa and Europe</h2>{c.story.map(p => <p key={p}>{p}</p>)}</section>
      <section><p className="pa-kicker">The turning point</p><h2>Clinical research, from internship to coordination</h2>{c.turn.map(p => <p key={p}>{p}</p>)}</section>
      <div className="pa-stats">{c.stats.map(([n, l]) => <div className="pa-stat" key={n}><div className="pa-stat-num">{n}</div><div className="pa-stat-label">{l}</div></div>)}</div>
      <div className="pa-route">{c.route.map(([y, b]) => <div className="pa-step" key={y}><span className="pa-step-year">{y}</span><span className="pa-step-body">{b}</span></div>)}</div>
      <section><p className="pa-kicker">The project</p><h2>KAKÈLAB, the logical next step</h2><blockquote className="pa-quote"><p className="pa-quote-text">{c.quote}</p><p className="pa-quote-src">The goal of the site, in his words.</p></blockquote>{c.project.map(p => <p key={p}>{p}</p>)}</section>
      <section className="pa-reperes"><p className="pa-kicker">Landmarks</p><h2>Quality training and languages</h2><ul>{c.quality.map(p => <li key={p}>{p}</li>)}</ul></section>
      <section className="pa-contact"><p className="pa-kicker">Contact</p><h2>Get in touch</h2><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram @kevin48life ↗</a> <a href={tiktokUrl} target="_blank" rel="noreferrer">TikTok @cafedubenin ↗</a></section>
    </div>
  </article></EnShell>;
}

export function EnContact() {
  useEnglishMeta("contact", "Contact", "Report an error or ask for content: e-mail, Instagram or a public request on GitHub. Never send patient data.");
  return <EnShell current="contact">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-12"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Contact</p><h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-[#0d2b36]">Report an error or ask for content.</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-[#526b67]">There is no form in this version. Write by e-mail, by Instagram or TikTok, or open a public request on GitHub.</p></div></section>
    <section className="container grid max-w-3xl gap-5 py-10">
      <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm"><h2 className="font-serif text-2xl font-bold text-[#153e43]">Open a request</h2><p className="mt-3 leading-7 text-[#506965]">Describe the need in general terms. Do not write any name, identifier or patient data: the follow-up is public.</p><a className="mt-4 inline-block rounded-lg bg-[#0d2b36] px-4 py-2 text-sm font-bold text-white" href={ISSUES_URL} target="_blank" rel="noreferrer noopener">Open a request on GitHub</a><p className="mt-3 text-sm text-[#56716c]">A GitHub account is needed for this route.</p></article>
      <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm"><h2 className="font-serif text-2xl font-bold text-[#153e43]">Write directly</h2><div className="mt-3"><p className="leading-7 text-[#506965]">E-mail: <ProtectedMail lang="en" /></p><p className="leading-7 text-[#506965]">Instagram: <a className="underline" href={instagramUrl} target="_blank" rel="noreferrer noopener">{instagramHandle}</a></p><p className="leading-7 text-[#506965]">TikTok: <a className="underline" href={tiktokUrl} target="_blank" rel="noreferrer noopener">@cafedubenin</a></p></div><p className="mt-3 text-sm text-[#56716c]">Do not send any name, identifier or patient data through these channels.</p></article>
    </section>
  </EnShell>;
}
