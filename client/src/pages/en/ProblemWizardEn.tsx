import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpenCheck, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { S, SCENARIOS } from "@/pages/en/ScenariosPageEn";

// English copy of the local "I have a problem" path. Same rules as the French one: keyword match on the
// description, general verification path otherwise. The scenarios are the English copy of the French library.
const roles = ["Principal investigator", "Medical investigator", "Co-investigator", "CRA", "Clinical research technician (CRC)", "Clinical research coordinator", "Project manager", "Data Manager", "Biostatistician", "Pharmacovigilance", "QA", "Regulatory affairs", "Pharmacist", "Laboratory", "Sponsor", "CRO", "Researcher", "Student", "Other"];
const studyTypes = ["Interventional", "Randomised", "Controlled", "Parallel", "Open-label", "Single-blind", "Double-blind", "Multicentre", "Single-centre", "Cross-over", "Factorial", "Cluster randomised", "Step-wedge", "Adaptive", "Pragmatic", "Superiority", "Non-inferiority", "Equivalence", "Master protocol", "Basket trial", "Umbrella trial", "Platform trial", "Drug", "Vaccine", "Medical device", "Behavioural intervention", "Digital intervention", "Other"];
const phases = ["Design", "Feasibility", "Regulatory preparation", "Site selection", "Set-up", "Training", "Activation", "Pre-screening", "Screening", "Inclusion", "Randomisation", "Intervention", "Follow-up", "Monitoring", "Data management", "Pharmacovigilance", "Quality", "Close-out", "Analysis", "Archiving", "Publication"];
const jurisdictions = ["Benin", "France", "Senegal", "Côte d’Ivoire", "Togo", "Ghana", "Nigeria", "South Africa", "European Union", "International / to be specified"];
const steps = ["Your role", "Study type", "Phase", "Situation", "Problem", "Immediate risk", "Jurisdiction", "Answer"] as const;
const initial = { role: roles[3], studyType: studyTypes[0], phase: phases[5], situation: "", problem: "", immediateRisk: false, jurisdiction: jurisdictions[jurisdictions.length - 1], mode: "Detailed" };
const general = {
  actions: ["Protect the rights, safety and well-being of participants first.", "Document the facts, relative dates and known elements without changing them afterwards.", "Check the applicable version of the protocol, the site procedures and the sponsor SOPs before reaching any conclusion.", "Inform the roles named in the applicable procedures and keep a trace of the exchange.", "Assess the impact with the competent people, then define the appropriate corrective and preventive actions."],
  actors: [{ role: "Professional who identifies the situation", responsibility: "Documents the observed facts without changing them afterwards." }, { role: "Investigator / competent lead", responsibility: "Assesses the clinical consequences and the actions that fall under their responsibility." }, { role: "Sponsor / designated team", responsibility: "Coordinates the assessment and the decisions set out in the protocol and the SOPs." }],
  documents: ["Applicable protocol and amendments", "Applicable SOPs", "Factual elements of the file", "Reference texts of the jurisdiction concerned"],
};

export default function ProblemWizardEn() {
  useEnglishMeta("problem", "I have a problem", "Describe a general situation in clinical research and get a general verification path. Runs in your browser, nothing is sent.");
  const [step, setStep] = useState(0), [form, setForm] = useState(initial), [done, setDone] = useState(false);
  const result = useMemo(() => {
    const situation = form.situation.trim(), problem = form.problem.trim();
    const text = `${situation} ${problem}`.toLowerCase();
    const described = text.trim().length > 0;
    const matches = described ? SCENARIOS.filter(s => s.kw.some(k => S[k].trim() && text.includes(S[k].toLowerCase()))) : [];
    const state = !described ? "empty" : (matches.length > 0 ? "matched" : "unmatched");
    const missing = [...(!situation ? ["the general situation"] : []), ...(!problem ? ["the problem encountered"] : [])];
    const branches = SCENARIOS.filter(s => s.ro.some(r => S[r] === form.role) && !matches.includes(s)).slice(0, 4);
    return { state, matched: matches[0] || null, missing, branches };
  }, [form]);
  if (done) {
    const m = result.matched;
    const shown = result.state === "matched" && m
      ? { title: S[m.t], description: S[m.d], actions: m.a.map(i => S[i]), actors: m.ac.map(a => ({ role: S[a[0]], responsibility: `${S[a[1]]} (${S[a[2]]})` })), documents: [...m.do.map(i => S[i]), ...m.ck.map(i => S[i])] }
      : { title: "Verification path in clinical research", description: "The essential checks common to any clinical research situation, independent of a particular case.", actions: general.actions, actors: general.actors, documents: general.documents };
    return <EnShell current="problem"><section className="container max-w-5xl py-12">
      <Link href="/en/problem" onClick={() => setDone(false)} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566]"><ArrowLeft className="h-4 w-4" />Start again</Link>
      <div className="mt-6 rounded-2xl bg-[#0d2b36] p-7 text-white"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a7d7c6]">{result.state === "matched" ? "Guidance matched to your description" : result.state === "unmatched" ? "Reference guidance for this role" : "General guidance"}</p><h1 className="mt-2 font-serif text-4xl font-bold">{shown.title}</h1><p className="mt-3 max-w-3xl text-[#c7ddd7]">{shown.description}</p></div>
      {form.immediateRisk && <Alert className="mt-6 border-rose-200 bg-rose-50 text-rose-950"><ShieldAlert className="h-5 w-5" /><AlertTitle>Immediate risk declared</AlertTitle><AlertDescription>Do not wait for this tool. Call the competent professionals, procedures and safety channels immediately.</AlertDescription></Alert>}
      {result.missing.length > 0 && <Alert className="mt-6 border-[#f0d9b5] bg-[#fdf6e9] text-[#6b4a1b]"><AlertTriangle className="h-5 w-5" /><AlertTitle>Information not provided</AlertTitle><AlertDescription>{result.state === "matched" ? <>You did not describe {result.missing.join(" or ")}. The guidance below takes your description of the problem into account; fill in these elements to refine it.</> : <>You did not describe {result.missing.join(" or ")}. The guidance below is a general verification path, not a recommendation for your specific case: complete the path for a tailored answer.</>}</AlertDescription></Alert>}
      {result.state === "unmatched" && <Alert className="mt-6 border-[#c9d7e8] bg-[#eef4fb] text-[#2c4a6b]"><AlertTriangle className="h-5 w-5" /><AlertTitle>Description outside the covered cases</AlertTitle><AlertDescription>Your description does not match a case covered by the versioned scenarios yet. Here is the general verification path and, below, the existing cases for this role. This is not a recommendation for your specific case.</AlertDescription></Alert>}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Panel title="Actions to check">{shown.actions.map((x, i) => <Item key={i} text={x} />)}</Panel>
        <Panel title="People to involve">{shown.actors.map((x, i) => <Item key={i} text={`${x.role} \u2014 ${x.responsibility}`} />)}</Panel>
        <Panel title="Documents / checks">{shown.documents.map((x, i) => <Item key={i} text={x} />)}</Panel>
        <Panel title="Limits & references"><p className="text-sm leading-6 text-[#526d67]">This guidance does not replace the assessment of the competent people. Check the protocol, the SOPs, the jurisdiction, the local procedures and the real responsibilities.</p><Link href="/en/watch" className="mt-4 inline-flex items-center text-sm font-bold text-[#1c7566]"><BookOpenCheck className="mr-2 h-4 w-4" />See the references</Link></Panel>
      </div>
      {result.state !== "matched" && result.branches.length > 0 && <div className="mt-6 rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm"><h2 className="font-serif text-xl font-bold text-[#173e43]">Depending on the case</h2><p className="mt-2 text-sm leading-6 text-[#526d67]">Each situation changes the priorities. These are the cases covered for this role, as described in the versioned library:</p><div className="mt-4 grid gap-2">{result.branches.map((b, i) => <div key={i} className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#536d67]"><strong className="text-[#1d5250]">If “{S[b.t]}”:</strong> {S[b.d]}</div>)}</div><Link href="/en/scenarios" className="mt-4 inline-flex items-center text-sm font-bold text-[#1c7566]"><BookOpenCheck className="mr-2 h-4 w-4" />Explore the full catalogue of cases</Link></div>}
      <Button className="mt-7 bg-[#0d2b36]" onClick={() => setDone(false)}>New situation</Button>
    </section></EnShell>;
  }
  return <EnShell current="problem"><section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-10"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Guided path · runs in your browser</p><h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">I have a problem</h1><p className="mt-3 max-w-3xl leading-7 text-[#526b67]">Describe a general situation without any data that could identify a participant. The path runs locally from versioned rules and scenarios.</p></div></section>
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6"><Alert className="mb-6 border-[#c9e2d6] bg-[#eff9f4] text-[#1b4a43]"><ShieldAlert className="h-5 w-5" /><AlertTitle>Privacy</AlertTitle><AlertDescription>Names, identifiers, file numbers, contact details, exact birth dates and source documents are not allowed.</AlertDescription></Alert>
      <div className="rounded-3xl border border-[#d8e7e1] bg-white p-6 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#365f56]">Step {step + 1} / {steps.length}</p><h2 className="mt-1 font-serif text-2xl font-bold text-[#11373d]">{steps[step]}</h2></div><span className="rounded-full bg-[#e5f3ec] px-3 py-1.5 text-xs font-bold text-[#207666]">{Math.round(((step + 1) / steps.length) * 100)}%</span></div>
        <Progress value={((step + 1) / steps.length) * 100} className="mt-5 h-2 bg-[#e4eeea]" />
        <div className="mt-8 min-h-64">
          {step === 0 && <Options label="Role" value={form.role} values={roles} set={v => setForm({ ...form, role: v })} />}
          {step === 1 && <Options label="Study type" value={form.studyType} values={studyTypes} set={v => setForm({ ...form, studyType: v })} />}
          {step === 2 && <Options label="Phase" value={form.phase} values={phases} set={v => setForm({ ...form, phase: v })} />}
          {step === 3 && <FreeText label="General situation" value={form.situation} set={v => setForm({ ...form, situation: v })} />}
          {step === 4 && <div><FreeText label="Problem encountered" value={form.problem} set={v => setForm({ ...form, problem: v })} /><p className="mt-2 text-sm text-[#365f56]">The more precise your description, the better the guidance fits. You can also continue without filling it in: you will get general guidance and the existing cases.</p></div>}
          {step === 5 && <div><Label className="text-base font-bold text-[#264b4c]">Immediate risk for a participant?</Label><div className="mt-4 grid gap-3 sm:grid-cols-2"><button type="button" onClick={() => setForm({ ...form, immediateRisk: true })} className={`rounded-xl border p-5 text-left ${form.immediateRisk ? "border-rose-400 bg-rose-50" : "border-[#dce9e4]"}`}><strong>Yes / possibly</strong><p className="mt-1 text-sm">Priority to safety and emergency channels.</p></button><button type="button" onClick={() => setForm({ ...form, immediateRisk: false })} className={`rounded-xl border p-5 text-left ${!form.immediateRisk ? "border-[#2c8777] bg-[#e9f7f0]" : "border-[#dce9e4]"}`}><strong>No / to be confirmed</strong><p className="mt-1 text-sm">Continue with the documentary guidance.</p></button></div></div>}
          {step === 6 && <Options label="Jurisdiction" value={form.jurisdiction} values={jurisdictions} set={v => setForm({ ...form, jurisdiction: v })} />}
          {step === 7 && <div className="grid gap-3 sm:grid-cols-3">{["Quick", "Detailed", "Expert"].map(m => <button type="button" key={m} onClick={() => setForm({ ...form, mode: m })} className={`rounded-xl border p-5 text-left ${form.mode === m ? "border-[#2c8777] bg-[#e9f7f0]" : "border-[#dce9e4]"}`}><strong>{m}</strong><p className="mt-1 text-sm text-[#627a75]">{m === "Quick" ? "The essential checks." : m === "Detailed" ? "Actions, people, documents and checks." : "Nuances, limits and references shown."}</p></button>)}</div>}
        </div>
        <div className="mt-8 flex justify-between border-t border-[#e5efeb] pt-5"><Button variant="ghost" disabled={step === 0} onClick={() => setStep(v => Math.max(0, v - 1))}><ArrowLeft className="mr-2 h-4 w-4" />Back</Button>{step < steps.length - 1 ? <Button className="bg-[#0d2b36]" onClick={() => setStep(v => Math.min(steps.length - 1, v + 1))}>Continue<ArrowRight className="ml-2 h-4 w-4" /></Button> : <Button className="bg-[#0d2b36]" onClick={() => setDone(true)}>See the action plan<ArrowRight className="ml-2 h-4 w-4" /></Button>}</div>
      </div></section></EnShell>;
}
function Options({ label, value, values, set }: { label: string; value: string; values: string[]; set: (v: string) => void }) { return <div><Label className="text-base font-bold text-[#264b4c]">{label}</Label><div className="mt-4 grid gap-2 sm:grid-cols-2">{values.map(x => <button key={x} type="button" onClick={() => set(x)} className={`rounded-xl border p-4 text-left text-sm font-medium ${value === x ? "border-[#2c8777] bg-[#e9f7f0] text-[#155f54]" : "border-[#dce9e4] text-[#49625f]"}`}>{x}</button>)}</div></div>; }
function FreeText({ label, value, set }: { label: string; value: string; set: (v: string) => void }) { return <div><Label className="text-base font-bold text-[#264b4c]">{label}</Label><Textarea className="mt-4 min-h-40" maxLength={1200} value={value} onChange={e => set(e.target.value)} placeholder="Describe only general, non-identifying elements…" /><p className="mt-2 text-right text-xs text-[#566a66]">{value.length}/1200</p></div>; }
function Panel({ title, children }: { title: string; children: React.ReactNode }) { return <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm"><h2 className="font-serif text-xl font-bold text-[#173e43]">{title}</h2><div className="mt-4 grid gap-2">{children}</div></article>; }
function Item({ text }: { text: string }) { return <div className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#536d67]">{text}</div>; }
