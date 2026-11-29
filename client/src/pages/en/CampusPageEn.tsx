import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ArrowRight, BookOpenCheck, CheckCircle2, Circle, Compass, FlaskConical, GraduationCap, Hammer, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

// English copy of the campus hub. Progress stays on the device (no account),
// the exercises are fictional and the path awards no certification. Links to pages not yet translated point to the French version.

const PROGRESS_KEY = "cn_campus_progress_v1";

const wings = [
  {
    icon: GraduationCap,
    title: "Learn",
    text: "Understand the concepts level by level, from beginner to expert, with the built-in bilingual guide.",
    href: "/en/training",
    action: "Follow the training",
  },
  {
    icon: FlaskConical,
    title: "Practise",
    text: "Train on fictional cases: quizzes, role-plays and versioned scenarios, with no real data.",
    href: "/en/campus-workshops",
    action: "Open the practical workshops",
  },
  {
    icon: Hammer,
    title: "Build",
    text: "Put a project together step by step: question, design, documents and checks, in the guided workshop.",
    href: "/fr/concevoir-un-essai",
    action: "Enter the workshop",
  },
];

// Fictional guided case: shows how the tools chain together, with no real data.
const guidedCase = [
  {
    title: "Clarify the question",
    does: "The workshop helps move from 'patients do not come back' to a structured question: population, intervention, comparison, outcome.",
    doesNot: "It judges neither the scientific relevance nor the real feasibility on the ground.",
    href: "/fr/concevoir-un-essai",
    action: "Open the workshop",
  },
  {
    title: "Choose a suitable design",
    does: "The training content explains the trade-offs between a randomised trial, cluster randomisation and a before/after study, with their limits.",
    doesNot: "The final choice belongs to a statistician and a methodologist, not to the site.",
    href: "/fr/essais-complexes",
    action: "Compare the designs",
  },
  {
    title: "Check the applicable framework",
    does: "The Benin & West Africa page lists the structures to know and what must be confirmed in the texts in force.",
    doesNot: "It replaces neither the opinion of the ethics committee nor the current official procedure.",
    href: "/fr/afrique-ouest",
    action: "See the regional landmarks",
  },
  {
    title: "Prepare the documents",
    does: "The templates provide outlines to adapt: information sheet, consent, follow-up grids.",
    doesNot: "Each document must be reviewed and adapted to the real protocol; a template is never valid as it stands.",
    href: "/fr/modeles",
    action: "Adapt a template",
  },
  {
    title: "Have it reviewed before any submission",
    does: "The file assembled in the workshop gives a competent reviewer a clear basis: question, design, documents, sources.",
    doesNot: "No online review is equivalent to validation by a committee or an authorised authority.",
    href: "/fr/concevoir-un-essai",
    action: "Assemble my file",
  },
];

const pathSteps = [
  { id: "bases", title: "Lay the foundations", text: "Core concepts: phases, roles, participant safety.", href: "/en/training", action: "Training · Beginner level" },
  { id: "reflexes", title: "Check your reflexes", text: "Starting quiz, role-play, a different second quiz, explained review.", href: "/en/practice-quiz", action: "Test yourself" },
  { id: "question", title: "Define your question", text: "Turn an idea into a structured question, with objectives and outcome measures.", href: "/fr/concevoir-un-essai", action: "Design workshop" },
  { id: "cas", title: "Explore the scenarios", text: "See how concrete situations are handled: visits, consent, deviations, safety.", href: "/fr/explorer", action: "Explore the scenarios" },
  { id: "cadre", title: "Place the Benin & regional framework", text: "Authorities, ethics, consent: identify the structures and what remains to be confirmed in the texts.", href: "/fr/afrique-ouest", action: "Benin & West Africa" },
  { id: "documents", title: "Prepare the documents", text: "Ready-to-adapt templates: letters, grids and outlines, with a filled-in example.", href: "/fr/modeles", action: "Document templates" },
  { id: "revue", title: "Have it checked by competent people", text: "Assemble what a reviewer expects: a project structured in the workshop, prepared documents, cited sources and precise questions. The online audit prepares this review without replacing it; it is inactive on this instance.", href: "/fr/concevoir-un-essai", action: "Review my project in the workshop" },
];

function loadProgress(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(id => pathSteps.some(step => step.id === id)) : [];
  } catch {
    return [];
  }
}

export default function CampusPageEn() {
  useEnglishMeta("campus", "Clinical research campus", "A free campus without accounts: learn by level, practise on fictional cases and build a project step by step, for Benin and West Africa. No certification is awarded.");
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDone(loadProgress());
    setReady(true);
  }, []);

  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter(item => item !== id) : [...done, id];
    setDone(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // Storage unavailable: progress stays valid for the session shown.
      }
    }
  };

  const percent = Math.round((done.length / pathSteps.length) * 100);

  return <EnShell current="campus">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Campus · learn, practise, build</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">The clinical research campus</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">One place to make progress: understand by level, train on fictional cases, then build a project step by step. Free, no account, and designed for Benin and West Africa.</p>
      </div>
    </section>

    <section className="container py-10" aria-labelledby="campus-wings-title">
      <h2 id="campus-wings-title" className="sr-only">The three wings of the campus</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {wings.map(wing => (
          <article key={wing.title} className="flex flex-col rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f5ef] text-[#2c8271]"><wing.icon className="h-5 w-5" aria-hidden="true" /></span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#143c41]">{wing.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-[#4d6661]">{wing.text}</p>
            <Link href={wing.href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{wing.action}{wing.href.startsWith("/fr/") ? " (in French)" : ""} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </section>

    <section className="container pb-10" aria-labelledby="campus-path-title">
      <div className="rounded-3xl border border-[#d8e7e1] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Guided path</p>
            <h2 id="campus-path-title" className="mt-2 font-serif text-3xl font-bold text-[#143c41]">Build a project, from A to Z</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#4d6661]">Seven steps that chain the site's tools in the right order. Tick what is done: progress stays on your device, with no account and no data sent.</p>
          </div>
          <span className="rounded-full bg-[#e5f3ec] px-3 py-1.5 text-xs font-bold text-[#207666]">{done.length} / {pathSteps.length} steps · {percent}%</span>
        </div>
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#e4eeea]" role="progressbar" aria-label="Campus path progress" aria-valuenow={ready ? percent : 0} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-[#2c8777] transition-all" style={{ width: `${ready ? percent : 0}%` }} />
        </div>
        <ol className="mt-7 grid gap-3">
          {pathSteps.map((step, index) => {
            const checked = done.includes(step.id);
            return (
              <li key={step.id} className={`flex flex-wrap items-start gap-4 rounded-2xl border p-4 sm:p-5 ${checked ? "border-[#9dcabb] bg-[#f0f8f3]" : "border-[#e2ece7] bg-[#fbfcfc]"}`}>
                <button type="button" onClick={() => toggle(step.id)} aria-pressed={checked} aria-label={`${checked ? "Untick" : "Tick"} step ${index + 1}: ${step.title}`} className="mt-0.5 text-[#2c8777]">
                  {checked ? <CheckCircle2 className="h-6 w-6" aria-hidden="true" /> : <Circle className="h-6 w-6 text-[#9db8b0]" aria-hidden="true" />}
                </button>
                <div className="min-w-0 flex-1 basis-60">
                  <p className="flex flex-wrap items-center gap-2 font-bold text-[#173f43]">
                    <span className="text-xs font-black uppercase tracking-wider text-[#52706b]">Step {index + 1}</span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#4d6661]">{step.text}</p>
                </div>
                <Link href={step.href} className="inline-flex items-center gap-2 self-center text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{step.action}{step.href.startsWith("/fr/") ? " (in French)" : ""} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>

    <section className="container pb-10" aria-labelledby="campus-case-title">
      <div className="rounded-3xl border border-[#d8e7e1] bg-[#f7faf8] p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Guided case · entirely fictional</p>
        <h2 id="campus-case-title" className="mt-2 font-serif text-3xl font-bold text-[#143c41]">The case of Awa: from the idea to the file to be reviewed</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4d6661]">Awa, a midwife (fictional character, imaginary situation), wonders whether a phone reminder improves attendance at postnatal consultations. This case shows the order of the steps and the exact role of each tool on the site, with no real data and without claiming to lead to a protocol.</p>
        <ol className="mt-6 grid gap-3">
          {guidedCase.map((item, index) => (
            <li key={item.title} className="rounded-2xl border border-[#e2ece7] bg-white p-4 sm:p-5">
              <p className="flex flex-wrap items-center gap-2 font-bold text-[#173f43]">
                <span className="text-xs font-black uppercase tracking-wider text-[#52706b]">Moment {index + 1}</span>
                {item.title}
              </p>
              <div className="mt-2 grid gap-2 md:grid-cols-2">
                <p className="rounded-lg bg-[#f0f8f3] p-3 text-sm leading-6 text-[#33524c]"><span className="font-bold text-[#207666]">What the site does: </span>{item.does}</p>
                <p className="rounded-lg bg-[#fdf7ea] p-3 text-sm leading-6 text-[#6b4f1d]"><span className="font-bold">What it does not do: </span>{item.doesNot}</p>
              </div>
              <Link href={item.href} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{item.action}{item.href.startsWith("/fr/") ? " (in French)" : ""} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-xs leading-5 text-[#5e7671]">The decision to start, change or abandon a project belongs to competent people, ethics committees and authorised authorities, never to an online tool.</p>
      </div>
    </section>

    <section className="container pb-12" aria-labelledby="campus-rules-title">
      <div className="grid gap-5 lg:grid-cols-2">
        <aside className="rounded-2xl bg-[#0d2b36] p-7 text-white">
          <div className="flex items-center gap-3"><ShieldAlert className="h-5 w-5 text-[#a9dac6]" aria-hidden="true" /><h2 id="campus-rules-title" className="font-serif text-2xl font-bold">Campus rules</h2></div>
          <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#c9ded7]">
            <li>· All exercises use fictional cases; no patient data must be entered.</li>
            <li>· The campus awards no diploma or certification: it prepares you for real training and real reviews.</li>
            <li>· Real decisions require competent people, the protocol, the SOPs and the authorities of the jurisdiction.</li>
            <li>· Ticked progress stays in the device's browser; it can be erased at any time from the My data page.</li>
          </ul>
        </aside>
        <aside className="flex flex-col rounded-2xl border border-[#dbe8e3] bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3"><Compass className="h-5 w-5 text-[#2c8271]" aria-hidden="true" /><h2 className="font-serif text-2xl font-bold text-[#143c41]">Lost along the way?</h2></div>
          <p className="mt-3 flex-1 text-sm leading-6 text-[#4d6661]">If a step raises a concrete question, describe the situation in the guided path: it points to the checks to prepare, in plain language.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/fr/probleme" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]"><BookOpenCheck className="h-4 w-4" aria-hidden="true" />Describe my situation (in French)</Link>
            <Link href="/en/glossary" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Glossary<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/en/scenarios" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Scenarios<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/en/modules" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Thematic modules<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/en/trial-standards" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Trial standards<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/en/roles" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Paths by role<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/fr/plan-du-site" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">See the site map (in French)<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </aside>
      </div>
    </section>
  </EnShell>;
}
