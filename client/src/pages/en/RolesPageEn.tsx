import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { extraRoles, poles } from "@/lib/rolesExtraEn";
import "@/styles/platform.css";

// English copy of the role paths: each step points to a page that already exists. No new rule is asserted here.
type Step = { label: string; href: string };
type Role = { id: string; name: string; goal: string; steps: Step[] };

const GLOSS: Step = { label: "Glossary and resources (in French)", href: "/fr/ressources" };
const roles: Role[] = [
  { id: "investigateur", name: "Investigator", goal: "Know how to react to a serious event, a delicate consent or a deviation.", steps: [{ label: "Workshops on fictional cases", href: "/en/campus-workshops" }, { label: "Consent cases (in French)", href: "/fr/consentement-cas" }, { label: "Practice quiz", href: "/en/practice-quiz" }, GLOSS] },
  { id: "arc", name: "CRA", goal: "Prepare a visit and check the consistency of source records.", steps: [{ label: "Workshops: source record and deviation", href: "/en/campus-workshops" }, { label: "Audit a trial (in French)", href: "/fr/auditer-un-essai" }, { label: "Practice quiz", href: "/en/practice-quiz" }, GLOSS] },
  { id: "chef-projet", name: "Project lead", goal: "Structure a trial project from the question to the timeline.", steps: [{ label: "Trial design workshop (in French)", href: "/fr/concevoir-un-essai" }, { label: "Design tools", href: "/en/trial-design-tools" }, { label: "Thematic modules (in French)", href: "/fr/modules" }, GLOSS] },
  { id: "data-manager", name: "Data manager", goal: "Spot the data points to settle before starting.", steps: [{ label: "Thematic modules (in French)", href: "/fr/modules" }, { label: "Audit a trial (in French)", href: "/fr/auditer-un-essai" }, { label: "Official sources", href: "/en/sources" }, GLOSS] },
  { id: "formateur", name: "Trainer", goal: "Have a team practise on fictional cases.", steps: [{ label: "Campus by level", href: "/en/campus" }, { label: "Workshops on fictional cases", href: "/en/campus-workshops" }, { label: "Practice quiz", href: "/en/practice-quiz" }, { label: "Listen to consent (in French)", href: "/fr/consentement-audio" }] },
  { id: "apprenant", name: "Learner", goal: "Learn from beginner to expert, at your own pace.", steps: [{ label: "Training", href: "/en/training" }, { label: "Campus", href: "/en/campus" }, { label: "Practice quiz", href: "/en/practice-quiz" }, { label: "My dashboard (in French)", href: "/fr/tableau-de-bord" }] },
  { id: "benin", name: "Team in Benin", goal: "Find the bodies to approach for a research project.", steps: [{ label: "Benin and West Africa landmarks (in French)", href: "/fr/afrique-ouest" }, { label: "Dated sources", href: "/en/sources" }, { label: "Site limits", href: "/en/limits" }, GLOSS] },
  { id: "admin", name: "Site administrator", goal: "Follow what the site does and does not do today.", steps: [{ label: "The platform and its status (in French)", href: "/fr/plateforme" }, { label: "System diagnostics (in French)", href: "/fr/systeme" }, { label: "Privacy and stored data", href: "/en/privacy" }, { label: "Frequently asked questions (in French)", href: "/fr/faq" }] },
];

export default function RolesPageEn() {
  useEnglishMeta("roles", "Paths by role", "Paths by role in clinical research: investigator, CRA, project lead, data manager, trainer, learner, Benin team, and complementary professions, with dated sources. No account, nothing saved.");
  const [sel, setSel] = useState<string>("");
  const shown = sel ? roles.filter(r => r.id === sel) : roles;
  const [pole, setPole] = useState<string>("");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const extra = extraRoles.filter(r => (!pole || r.pole === pole) && (!needle || (r.name + " " + r.focus).toLowerCase().includes(needle)));
  return <EnShell current="roles"><div className="pf">
    <header className="pf-head"><div className="container"><p className="pf-eyebrow">Campus</p><h1>Paths by role</h1><p className="pf-intro">Choose your role: a sequence of site pages, in a useful order. Nothing is saved and no account is required.</p></div></header>
    <section className="container pf-section">
      <div role="group" aria-label="Choose a role" className="pf-chips">
        <button type="button" className={"pf-chip" + (sel === "" ? " is-on" : "")} aria-pressed={sel === ""} onClick={() => setSel("")}>All roles</button>
        {roles.map(r => <button key={r.id} type="button" className={"pf-chip" + (sel === r.id ? " is-on" : "")} aria-pressed={sel === r.id} onClick={() => setSel(r.id)}>{r.name}</button>)}
      </div>
      <div className="pf-grid" aria-live="polite">{shown.map(r => <article key={r.id} className="pf-card" id={r.id}><p className="pf-role">{r.name}</p><h3 aria-level={2}>{r.goal}</h3><ol className="pf-steps">{r.steps.map(s => <li key={s.href + s.label}><Link href={s.href}>{s.label} <ArrowRight size={14} aria-hidden="true" /></Link></li>)}</ol></article>)}</div>
    </section>
    <section className="container pf-section" id="metiers">
      <h2 className="pf-h2">Complementary professions</h2>
      <p className="pf-lead">{extraRoles.length} clinical research professions, by area. Each profile says only what an official text that was read allows, with the link. What is not verified is marked "to be confirmed". Sources consulted on 25 November 2026.</p>
      <div className="pf-search"><label htmlFor="metier-q">Search a profession</label><input id="metier-q" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. biostatistician, eTMF, MedDRA" /></div>
      <div role="group" aria-label="Choose an area" className="pf-chips">
        <button type="button" className={"pf-chip" + (pole === "" ? " is-on" : "")} aria-pressed={pole === ""} onClick={() => setPole("")}>All areas</button>
        {poles.map(p => <button key={p.id} type="button" className={"pf-chip" + (pole === p.id ? " is-on" : "")} aria-pressed={pole === p.id} onClick={() => setPole(p.id)}>{p.name}</button>)}
      </div>
      <p role="status" className="pf-count">{extra.length} profession{extra.length > 1 ? "s" : ""} shown.</p>
      <div className="pf-grid">{extra.map(r => <article key={r.id} className="pf-card" id={r.id}><p className="pf-role">{poles.find(p => p.id === r.pole)?.name}</p><h3 aria-level={2}>{r.name}</h3><p>{r.focus}</p>{r.refs.length > 0 ? <ul className="pf-steps">{r.refs.map(x => <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer">{x.label}</a></li>)}</ul> : null}<p className="pf-confirm"><strong>To be confirmed.</strong>  {(c => c.charAt(0).toUpperCase() + c.slice(1))(r.confirm.replace(/^To confirm: /, ""))}</p></article>)}</div>
    </section>
    <section className="pf-note"><div className="container"><ShieldCheck size={20} aria-hidden="true" /><p><strong>Fictional data only.</strong> These paths help you think and practise. The protocol, your organisation's procedures and the local texts in force always take precedence.</p></div></section>
  </div></EnShell>;
}
