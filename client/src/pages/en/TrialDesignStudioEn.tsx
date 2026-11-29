import { readMigrated } from "@/lib/storageKeys";
import { DraftBackup } from "@/components/DraftBackup";
import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle, ArrowLeft, ArrowRight, BarChart3, BookOpenCheck, CheckCircle2, ClipboardCheck,
  Download, FlaskConical, GitBranch, Lightbulb, Save, ShieldCheck, Sparkles, Target, UsersRound,
} from "lucide-react";
import { Children, cloneElement, isValidElement, useEffect, useId, useMemo, useState } from "react";
import { Link } from "wouter";

type StudyState = {
  title: string;
  question: string;
  population: string;
  intervention: string;
  comparator: string;
  outcome: string;
  time: string;
  objective: string;
  design: string;
  endpointType: string;
  estimandStrategy: string;
  randomisation: string;
  blinding: string;
  alpha: string;
  power: string;
  pControl: string;
  pTreatment: string;
  meanDifference: string;
  sd: string;
  events: string;
  hazardRatio: string;
  attrition: string;
  clusters: string;
  clusterSize: string;
  icc: string;
  periods: string;
  sequenceNote: string;
  recruitmentCenters: string;
  monthlyPerCenter: string;
  followUp: string;
  visits: string;
  safety: string;
  quality: string;
  risks: string;
  analysis: string;
  missingData: string;
  references: string;
};

const initial: StudyState = {
  title: "", question: "", population: "", intervention: "", comparator: "", outcome: "", time: "",
  objective: "", design: "Randomised parallel groups", endpointType: "Binary", estimandStrategy: "To be defined",
  randomisation: "Stratified", blinding: "Open label", alpha: "0.05", power: "0.80", pControl: "0.30", pTreatment: "0.50",
  meanDifference: "5", sd: "10", events: "100", hazardRatio: "0.75", attrition: "0.10", clusters: "10", clusterSize: "20", icc: "0.05",
  periods: "5", sequenceNote: "", recruitmentCenters: "5", monthlyPerCenter: "5", followUp: "12 months", visits: "",
  safety: "", quality: "", risks: "", analysis: "", missingData: "", references: "",
};

const steps = [
  ["question", "Question", "Scientific question and PICO(T)"],
  ["objective", "Objectives", "Primary and secondary objectives and hypotheses"],
  ["population", "Population", "Target population and eligibility"],
  ["intervention", "Intervention", "Intervention and comparator"],
  ["outcome", "Endpoints", "Endpoint, timing and estimand"],
  ["design", "Design", "Design, randomisation and blinding"],
  ["sample", "Sample size", "Assumptions, calculation and sensitivity"],
  ["schedule", "Schedule", "Visits, windows and assessments"],
  ["operations", "Operations", "Sites, recruitment and workload"],
  ["statistics", "Statistics", "Analysis, missing data and sensitivity"],
  ["quality", "Quality", "CTQ, risks, QTL and monitoring"],
  ["protocol", "Protocol", "SPIRIT 2025, SAP and registration"],
  ["audit", "Audit", "Challenge, consistency and readiness score"],
] as const;

type StepId = typeof steps[number][0];

const spiritItems = [
  "Protocol title and identifier", "Version and dates", "Roles and responsibilities", "Structured summary",
  "Background and rationale", "Benefits/risks", "Specific objectives", "Study design",
  "Setting and sites", "Population and eligibility criteria", "Interventions", "Adherence strategy",
  "Outcomes and measurement methods", "Schedule of assessments", "Allocation and sequence", "Sequence generation",
  "Allocation concealment", "Blinding", "Sample size", "Main statistical analyses",
  "Secondary analyses", "Analysis sets", "Missing data", "Sensitivity analyses",
  "Interim analyses", "Stopping rules", "Safety monitoring", "Ethics and consent",
  "Confidentiality and data management", "Data access", "Governance and funding",
  "Registration and dissemination", "Amendments", "Publication plan",
];

const consortItems = [
  "Title identifying the randomised trial", "Structured abstract", "Registration", "Access to protocol/SAP and data", "Funding and conflicts of interest",
  "Role of patients/public", "Design", "Sites and investigators", "Randomisation", "Blinding", "Planned intervention", "Intervention actually delivered",
  "Outcomes", "Outcome measurement", "Harms", "Participants analysed", "Statistical methods", "Estimated effects", "Uncertainty", "Sensitivity analysis",
  "Missing data", "Deviations", "Loss to follow-up", "Concomitant treatments", "Flow diagram", "Interpretation", "Limitations", "Generalisability/contextualisation",
  "Open science", "Conclusion",
];

function normalCdfInverse(p: number) {
  const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924];
  const b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857];
  const c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878];
  const d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742];
  const pl = 0.02425;
  const ph = 1 - pl;
  if (p <= 0 || p >= 1) return NaN;
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p));
    const numerator = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q) + c[5];
    const denominator = ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q) + 1;
    return numerator / denominator;
  }
  if (p > ph) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    const numerator = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q) + c[5];
    const denominator = ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q) + 1;
    return -(numerator / denominator);
  }
  const q = p - 0.5;
  const r = q * q;
  const numerator = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q;
  const denominator = ((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1;
  return numerator / denominator;
}

function binarySampleSize(p1: number, p2: number, alpha: number, power: number) {
  if ([p1, p2, alpha, power].some(v => !Number.isFinite(v)) || p1 <= 0 || p1 >= 1 || p2 <= 0 || p2 >= 1 || p1 === p2) return null;
  const zA = normalCdfInverse(1 - alpha / 2); const zB = normalCdfInverse(power); const pbar = (p1 + p2) / 2;
  const n = Math.pow(zA * Math.sqrt(2 * pbar * (1 - pbar)) + zB * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)), 2) / Math.pow(p2 - p1, 2);
  return Math.ceil(n);
}

function continuousSampleSize(delta: number, sd: number, alpha: number, power: number) {
  if (![delta, sd, alpha, power].every(Number.isFinite) || delta <= 0 || sd <= 0) return null;
  const zA = normalCdfInverse(1 - alpha / 2); const zB = normalCdfInverse(power);
  return Math.ceil(2 * Math.pow((zA + zB) * sd / delta, 2));
}

function survivalEvents(hr: number, alpha: number, power: number) {
  if (![hr, alpha, power].every(Number.isFinite) || hr <= 0 || hr === 1) return null;
  const zA = normalCdfInverse(1 - alpha / 2); const zB = normalCdfInverse(power);
  return Math.ceil(Math.pow(zA + zB, 2) / Math.pow(Math.log(hr), 2));
}

function designEffect(m: number, icc: number) { return 1 + Math.max(0, m - 1) * Math.max(0, icc); }

function formatPct(v: number) { return `${(v * 100).toFixed(1)}%`; }

export default function TrialDesignStudioEn() {
  useEnglishMeta("design", "Design a trial end to end", "A guided, in-browser workshop to structure a clinical trial design: question, endpoints, estimand, design, sample size, schedule, statistics, quality, protocol and audit. Nothing is sent to a server.");
  const [study, setStudy] = useState<StudyState>(() => { try { return { ...initial, ...JSON.parse(readMigrated("kakelab-design-en", "clinical-navigator-design-en") || "{}") }; } catch { return initial; } });
  const [step, setStep] = useState<StepId>("question");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [challengeOpen, setChallengeOpen] = useState(false);

  useEffect(() => { localStorage.setItem("kakelab-design-en", JSON.stringify(study)); setSavedAt(new Date().toLocaleString("en-GB")); }, [study]);

  const update = <K extends keyof StudyState>(key: K, value: StudyState[K]) => setStudy(prev => ({ ...prev, [key]: value }));
  const alpha = Math.max(0.0001, Math.min(0.5, Number(study.alpha) || 0.05));
  const power = Math.max(0.5, Math.min(0.999, Number(study.power) || 0.8));
  const binaryN = binarySampleSize(Number(study.pControl), Number(study.pTreatment), alpha, power);
  const continuousN = continuousSampleSize(Number(study.meanDifference), Number(study.sd), alpha, power);
  const survivalD = survivalEvents(Number(study.hazardRatio) || 0.75, alpha, power);
  const clusterDE = designEffect(Number(study.clusterSize), Number(study.icc));
  const clusterN = binaryN ? Math.ceil(binaryN * clusterDE * (1 + Number(study.attrition || 0))) : null;
  const completeness = useMemo(() => {
    const checks = [study.title, study.question, study.population, study.intervention, study.comparator, study.outcome, study.objective, study.design, study.endpointType, study.analysis, study.quality, study.risks, study.references];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [study]);
  const challenge = useMemo(() => {
    const issues: Array<{ level: "CRITICAL" | "WARNING" | "INFO"; text: string }> = [];
    if (!study.question) issues.push({ level: "CRITICAL", text: "Scientific question not formulated." });
    if (!study.objective) issues.push({ level: "CRITICAL", text: "Primary objective missing." });
    if (!study.outcome) issues.push({ level: "CRITICAL", text: "Primary endpoint missing." });
    if (!study.estimandStrategy || study.estimandStrategy === "To be defined") issues.push({ level: "WARNING", text: "Estimand not finalised." });
    if (study.design.includes("Stepped-wedge") && !study.periods) issues.push({ level: "WARNING", text: "Stepped-wedge selected without a number of periods." });
    if (study.design.includes("cluster") && Number(study.icc) <= 0) issues.push({ level: "WARNING", text: "ICC to document for a cluster design." });
    if (study.endpointType === "Time to event" && !study.analysis) issues.push({ level: "WARNING", text: "Survival analysis not documented." });
    if (completeness < 70) issues.push({ level: "INFO", text: "The design is still incomplete; start with the critical elements." });
    if (!study.references) issues.push({ level: "WARNING", text: "No methodological reference entered in the project." });
    return issues;
  }, [study, completeness]);

  const exportDesign = () => {
    const payload = { application: "KAKÈLAB", version: "4.0", exportedAt: new Date().toISOString(), study, completeness, challenge };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `${(study.title || "clinical-trial-design").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`; a.click(); URL.revokeObjectURL(url);
  };

  const activeIndex = steps.findIndex(([id]) => id === step);
  const currentStep = steps[activeIndex];

  return <EnShell current="design">
    <DraftBackup lang="en" study={study as unknown as Record<string, unknown>} onImport={next => setStudy(prev => ({ ...prev, ...next }))} />
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-8"><Link href="/en" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566]"><ArrowLeft className="h-4 w-4" />Home</Link><div className="mt-6 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#365f56]">Clinical Trial Design Studio · v4.0</p><h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#0d2b36] sm:text-5xl">Design a trial end to end</h1><p className="mt-3 max-w-3xl text-lg leading-8 text-[#526b67]">A guided workshop that links question, endpoints, estimand, design, sample size, schedule, statistics, quality, protocol, registration and audit. The calculations are planning tools and require methodological validation.</p></div><div className="flex items-center gap-2"><Button onClick={exportDesign} variant="outline" className="border-[#b8d7cd]"><Download className="mr-2 h-4 w-4" />Export</Button><Button onClick={() => { localStorage.setItem("kakelab-design-en", JSON.stringify(study)); setSavedAt(new Date().toLocaleString("en-GB")); }} className="bg-[#0d2b36]"><Save className="mr-2 h-4 w-4" />Save</Button></div></div>{savedAt && <p className="mt-3 text-xs text-[#6a817c]">Local draft saved · {savedAt}</p>}</div></section>

    <section className="container py-8"><div className="grid gap-6 lg:grid-cols-[270px_1fr]">
      <aside className="h-fit rounded-2xl border border-[#dbe8e3] bg-white p-4 shadow-sm lg:sticky lg:top-24"><div className="mb-4 rounded-xl bg-[#0d2b36] p-4 text-white"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a6d6c6]">Design Health</p><p className="mt-2 text-3xl font-bold">{completeness}%</p><p className="mt-1 text-xs text-[#c7ddd7]">Indicative structural completeness</p></div><div className="grid gap-1">{steps.map(([id, label], index) => <button type="button" key={id} onClick={() => setStep(id)} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${step === id ? "bg-[#e7f3ed] font-bold text-[#0d5b52]" : "text-[#526d68] hover:bg-[#f3f7f5]"}`}><span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${index <= activeIndex ? "bg-[#2b8372] text-white" : "bg-[#eaf0ee] text-[#4f6660]"}`}>{index + 1}</span>{label}</button>)}</div></aside>
      <div><div className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm sm:p-8"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#365f56]">Step {activeIndex + 1} / {steps.length}</p><h2 className="mt-1 font-serif text-3xl font-bold text-[#0d2b36]">{currentStep[1]}</h2><p className="mt-1 text-sm text-[#657c77]">{currentStep[2]}</p></div><span className="rounded-full bg-[#eaf6ef] px-3 py-1.5 text-xs font-bold text-[#1d6e60]">Draft · human review required</span></div>
          <div className="mt-8">{step === "question" && <QuestionStep study={study} update={update} />}{step === "objective" && <ObjectiveStep study={study} update={update} />}{step === "population" && <PopulationStep study={study} update={update} />}{step === "intervention" && <InterventionStep study={study} update={update} />}{step === "outcome" && <OutcomeStep study={study} update={update} />}{step === "design" && <DesignStep study={study} update={update} />}{step === "sample" && <SampleStep study={study} update={update} binaryN={binaryN} continuousN={continuousN} survivalD={survivalD} clusterDE={clusterDE} clusterN={clusterN} />}{step === "schedule" && <ScheduleStep study={study} update={update} />}{step === "operations" && <OperationsStep study={study} update={update} />}{step === "statistics" && <StatisticsStep study={study} update={update} />}{step === "quality" && <QualityStep study={study} update={update} />}{step === "protocol" && <ProtocolStep study={study} spiritItems={spiritItems} consortItems={consortItems} />}{step === "audit" && <AuditStep completeness={completeness} challenge={challenge} open={challengeOpen} setOpen={setChallengeOpen} />}</div>
          <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-[#e3ece8] pt-5"><Button variant="outline" disabled={activeIndex === 0} onClick={() => setStep(steps[Math.max(0, activeIndex - 1)][0])}><ArrowLeft className="mr-2 h-4 w-4" />Previous</Button><Button className="bg-[#0d2b36]" onClick={() => setStep(steps[Math.min(steps.length - 1, activeIndex + 1)][0])}>{activeIndex === steps.length - 1 ? "Stay on the audit" : "Continue"}<ArrowRight className="ml-2 h-4 w-4" /></Button></div>
        </div></div>
      </div></section>
  </EnShell>;
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) { const id = useId(); return <div className="grid gap-2"><Label htmlFor={id} className="font-semibold text-[#29484a]">{label}</Label>{Children.map(children, c => isValidElement(c) ? cloneElement(c as any, { id }) : c)}{hint && <p className="text-xs leading-5 text-[#5b6f69]">{hint}</p>}</div>; }
function Text({ value, onChange, placeholder, id }: { value: string; onChange: (v: string) => void; placeholder?: string; id?: string }) { return <Input id={id} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />; }
function Area({ value, onChange, placeholder, id }: { value: string; onChange: (v: string) => void; placeholder?: string; id?: string }) { return <Textarea id={id} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="min-h-28" />; }

function QuestionStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"> <Field label="Working title"><Text value={study.title} onChange={v => update("title", v)} placeholder="E.g. Multicentre randomised trial…" /></Field><Field label="Scientific question" hint="A clear question must link population, intervention, comparator, outcome and time horizon."><Area value={study.question} onChange={v => update("question", v)} /></Field><div className="grid gap-5 md:grid-cols-2"><Field label="Population"><Text value={study.population} onChange={v => update("population", v)} /></Field><Field label="Intervention / exposure"><Text value={study.intervention} onChange={v => update("intervention", v)} /></Field><Field label="Comparator"><Text value={study.comparator} onChange={v => update("comparator", v)} /></Field><Field label="Time horizon"><Text value={study.time} onChange={v => update("time", v)} placeholder="E.g. 12 months" /></Field></div></div>; }
function ObjectiveStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Primary objective"><Area value={study.objective} onChange={v => update("objective", v)} /></Field><div className="rounded-xl border border-[#dbe8e3] bg-[#f7fbf9] p-5"><p className="flex items-center gap-2 font-bold text-[#173f43]"><Target className="h-4 w-4 text-[#2a8171]" />Quality question</p><p className="mt-2 text-sm leading-6 text-[#365f56]">The primary objective must be traceable to a primary endpoint, an estimand, a primary analysis and a sample size calculation.</p></div></div>; }
function PopulationStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Study population"><Area value={study.population} onChange={v => update("population", v)} placeholder="Target population, setting, disease, stage, age…" /></Field><div className="grid gap-5 md:grid-cols-2"><Field label="Inclusion criteria"><Area value={study.quality} onChange={v => update("quality", v)} placeholder="Operational criteria…" /></Field><Field label="Exclusion criteria"><Area value={study.risks} onChange={v => update("risks", v)} placeholder="Exclusion criteria…" /></Field></div></div>; }
function InterventionStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Intervention"><Area value={study.intervention} onChange={v => update("intervention", v)} /></Field><Field label="Comparator"><Area value={study.comparator} onChange={v => update("comparator", v)} /></Field><div className="grid gap-5 md:grid-cols-2"><Field label="Follow-up / adherence"><Text value={study.followUp} onChange={v => update("followUp", v)} /></Field><Field label="Safety"><Area value={study.safety} onChange={v => update("safety", v)} /></Field></div></div>; }
function OutcomeStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Primary endpoint"><Area value={study.outcome} onChange={v => update("outcome", v)} /></Field><div className="grid gap-5 md:grid-cols-2"><Field label="Endpoint type"><select className="h-10 w-full max-w-full rounded-md border border-[#cbded7] bg-white px-3 text-sm" value={study.endpointType} onChange={e => update("endpointType", e.target.value)}><option>Binary</option><option>Continuous</option><option>Time to event</option><option>Composite</option><option>Ordinal</option><option>Repeated / longitudinal</option></select></Field><Field label="Assessment time"><Text value={study.time} onChange={v => update("time", v)} /></Field><Field label="Estimand strategy"><select className="h-10 w-full max-w-full rounded-md border border-[#cbded7] bg-white px-3 text-sm" value={study.estimandStrategy} onChange={e => update("estimandStrategy", e.target.value)}><option>To be defined</option><option>Treatment policy</option><option>Hypothetical</option><option>Composite</option><option>While on treatment</option><option>Principal stratum</option></select></Field></div><div className="rounded-xl bg-[#fff9ed] p-4 text-sm text-[#725725]"><strong>ICH E9(R1):</strong> document intercurrent events and their analysis strategy before freezing the estimand.</div></div>; }
function DesignStep({ study, update }: { study: StudyState; update: any }) { const designs = ["Randomised parallel groups", "Superiority", "Non-inferiority", "Equivalence", "Cross-over", "Cluster randomised", "Stepped-wedge", "Factorial", "Adaptive", "Single arm", "Master protocol / Basket / Umbrella / Platform", "Pragmatic / Decentralised / Hybrid"]; return <div className="grid gap-5"><Field label="Design"><select className="h-10 w-full max-w-full rounded-md border border-[#cbded7] bg-white px-3 text-sm" value={study.design} onChange={e => update("design", e.target.value)}>{designs.map(d => <option key={d}>{d}</option>)}</select></Field><div className="grid gap-5 md:grid-cols-2"><Field label="Randomisation"><select className="h-10 w-full max-w-full rounded-md border border-[#cbded7] bg-white px-3 text-sm" value={study.randomisation} onChange={e => update("randomisation", e.target.value)}><option>Simple</option><option>Blocks</option><option>Stratified</option><option>Stratified by site</option><option>Minimisation</option><option>Cluster</option><option>Covariate-adaptive</option></select></Field><Field label="Blinding"><select className="h-10 w-full max-w-full rounded-md border border-[#cbded7] bg-white px-3 text-sm" value={study.blinding} onChange={e => update("blinding", e.target.value)}><option>Open label</option><option>Single blind</option><option>Double blind</option><option>Blinded endpoint assessment</option><option>Blinded statistician</option></select></Field></div><div className="grid gap-5 md:grid-cols-2"><Field label="Design: conceptual rationale"><Area value={study.sequenceNote} onChange={v => update("sequenceNote", v)} placeholder="Why is this design compatible with the question, the intervention, the comparator and the setting?" /></Field><Field label="Sequence / strata note"><Area value={study.sequenceNote} onChange={v => update("sequenceNote", v)} /></Field></div></div>; }
function SampleStep({ study, update, binaryN, continuousN, survivalD, clusterDE, clusterN }: { study: StudyState; update: any; binaryN: number | null; continuousN: number | null; survivalD: number | null; clusterDE: number; clusterN: number | null }) { return <div className="grid gap-6"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Binary" value={binaryN ? `${binaryN}/groupe` : "—"} /><Metric label="Continuous" value={continuousN ? `${continuousN} total` : "—"} /><Metric label="Events" value={survivalD ? `${survivalD}` : "—"} /><Metric label="Cluster design effect" value={clusterDE.toFixed(2)} /></div><div className="grid gap-5 md:grid-cols-2"><Field label="Alpha"><Input value={study.alpha} onChange={e => update("alpha", e.target.value)} /></Field><Field label="Power"><Input value={study.power} onChange={e => update("power", e.target.value)} /></Field><Field label="Attrition"><Input value={study.attrition} onChange={e => update("attrition", e.target.value)} /></Field><Field label="Hazard ratio (time-to-event)"><Input value={study.hazardRatio} onChange={e => update("hazardRatio", e.target.value)} /></Field><Field label="Control risk (binary)"><Input value={study.pControl} onChange={e => update("pControl", e.target.value)} /></Field><Field label="Intervention risk (binary)"><Input value={study.pTreatment} onChange={e => update("pTreatment", e.target.value)} /></Field><Field label="Mean difference"><Input value={study.meanDifference} onChange={e => update("meanDifference", e.target.value)} /></Field><Field label="Standard deviation"><Input value={study.sd} onChange={e => update("sd", e.target.value)} /></Field><Field label="ICC"><Input value={study.icc} onChange={e => update("icc", e.target.value)} /></Field><Field label="Cluster size"><Input value={study.clusterSize} onChange={e => update("clusterSize", e.target.value)} /></Field><Field label="Target events"><Input value={study.events} onChange={e => update("events", e.target.value)} /></Field><Field label="Adjusted total for clusters (indicative)"><Input value={clusterN ? String(clusterN) : "—"} readOnly /></Field></div><section className="rounded-xl border border-[#edd8aa] bg-[#fffaf0] p-5"><p className="font-bold text-[#704c1b]">Statistical warning</p><p className="mt-2 text-sm leading-6 text-[#765d35]">These formulas are generic planning tools. Stepped-wedge, adaptive designs, non-inferiority, equivalence, longitudinal analyses and complex settings require a specific method and, often, a simulation or a specialised calculation by a biostatistician.</p></section></div>; }
function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-xl border border-[#dbe8e3] bg-[#f7fbf9] p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#6e8580]">{label}</p><p className="mt-2 text-xl font-bold text-[#0d2b36]">{value}</p></div>; }
function ScheduleStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Follow-up duration"><Text value={study.followUp} onChange={v => update("followUp", v)} /></Field><Field label="Visits and windows"><Area value={study.visits} onChange={v => update("visits", v)} placeholder="E.g. Screening D-28 to D0; Baseline D0; M3 ±14d; M6 ±14d; M12 ±30d" /></Field><div className="rounded-xl border border-[#dbe8e3] p-5"><div className="flex items-center gap-2 font-bold text-[#173f43]"><GitBranch className="h-4 w-4 text-[#2a8171]" />Consistency rule</div><p className="mt-2 text-sm leading-6 text-[#365f56]">Each endpoint must have a measurement time point and each critical procedure must appear in the Schedule of Assessments.</p></div></div>; }
function OperationsStep({ study, update }: { study: StudyState; update: any }) { const n = Math.max(0, Number(study.recruitmentCenters) || 0) * Math.max(0, Number(study.monthlyPerCenter) || 0); return <div className="grid gap-5"><div className="grid gap-5 md:grid-cols-2"><Field label="Number of sites"><Input type="number" value={study.recruitmentCenters} onChange={e => update("recruitmentCenters", e.target.value)} /></Field><Field label="Patients / site / month"><Input type="number" value={study.monthlyPerCenter} onChange={e => update("monthlyPerCenter", e.target.value)} /></Field></div><div className="rounded-xl bg-[#edf7f2] p-5"><div className="flex items-center gap-2 font-bold text-[#174b46]"><UsersRound className="h-4 w-4" />Indicative capacity: {n} enrolments / month</div><p className="mt-2 text-sm text-[#5c746e]">This estimate does not replace a site-by-site feasibility study.</p></div><Field label="Operational constraints"><Area value={study.risks} onChange={v => update("risks", v)} /></Field></div>; }
function StatisticsStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Primary analysis"><Area value={study.analysis} onChange={v => update("analysis", v)} placeholder="Describe estimand → estimator → model → covariates → analysis population." /></Field><Field label="Missing data"><Area value={study.missingData} onChange={v => update("missingData", v)} /></Field><Field label="Sensitivity analyses"><Area value={study.references} onChange={v => update("references", v)} /></Field></div>; }
function QualityStep({ study, update }: { study: StudyState; update: any }) { return <div className="grid gap-5"><Field label="Critical-to-quality factors"><Area value={study.quality} onChange={v => update("quality", v)} /></Field><Field label="Risks and mitigations"><Area value={study.risks} onChange={v => update("risks", v)} /></Field><Field label="Safety and stopping"><Area value={study.safety} onChange={v => update("safety", v)} /></Field><div className="grid gap-3 rounded-xl bg-[#f7fbf9] p-5 sm:grid-cols-3"><MiniStat label="CTQ" value={study.quality ? "Documented" : "To be defined"} /><MiniStat label="Risks" value={study.risks ? "Documented" : "To be defined"} /><MiniStat label="Safety" value={study.safety ? "Documented" : "To be defined"} /></div></div>; }
function MiniStat({ label, value }: { label: string; value: string }) { return <div><p className="text-xs uppercase tracking-wide text-[#566a64]">{label}</p><p className="mt-1 font-bold text-[#1a4143]">{value}</p></div>; }
function ProtocolStep({ study, spiritItems, consortItems }: { study: StudyState; spiritItems: string[]; consortItems: string[] }) { const doneSpirit = [study.title, study.objective, study.population, study.intervention, study.outcome, study.design, study.analysis].filter(Boolean).length; const doneConsort = [study.title, study.objective, study.population, study.intervention, study.outcome, study.analysis].filter(Boolean).length; return <div className="grid gap-6"><div className="grid gap-4 md:grid-cols-2"><ChecklistCard title="SPIRIT 2025" total={34} done={doneSpirit} items={spiritItems.slice(0, 10)} href="/fr/veille" /><ChecklistCard title="CONSORT 2025" total={30} done={doneConsort} items={consortItems.slice(0, 10)} href="/fr/veille" /></div><div className="rounded-xl border border-[#dbe8e3] bg-[#f8fbfa] p-5"><p className="font-bold text-[#173f43]">Deliverables to prepare</p><div className="mt-3 grid gap-2 sm:grid-cols-2"><Tag text="Protocol synopsis" /><Tag text="Schedule of Assessments" /><Tag text="SAP draft" /><Tag text="Registration dataset" /><Tag text="Risk register" /><Tag text="Reference report" /></div></div></div>; }
function ChecklistCard({ title, total, done, items, href }: { title: string; total: number; done: number; items: string[]; href: string }) { return <article className="rounded-2xl border border-[#dbe8e3] p-5"><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wide text-[#365f56]">Checklist</p><h3 className="mt-1 font-serif text-xl font-bold text-[#173e43]">{title}</h3></div><div className="text-right"><p className="text-2xl font-bold text-[#0d2b36]">{Math.min(done, total)}/{total}</p><p className="text-xs text-[#6b827c]">indicative</p></div></div><div className="mt-4 grid gap-2">{items.map((x, i) => <div className="flex items-start gap-2 text-sm text-[#536e68]" key={`${title}-${i}`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2b8372]" />{x}</div>)}</div><Link href={href} className="mt-4 inline-flex text-sm font-bold text-[#1c7566]">See the references (in French) <ArrowRight className="ml-1 h-4 w-4" /></Link></article>; }
function Tag({ text }: { text: string }) { return <span className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-[#315652] shadow-sm ring-1 ring-[#dbe8e3]">{text}</span>; }
function AuditStep({ completeness, challenge, open, setOpen }: { completeness: number; challenge: Array<{ level: string; text: string }>; open: boolean; setOpen: (v: boolean) => void }) { return <div className="grid gap-6"><div className="rounded-2xl bg-[#0d2b36] p-6 text-white"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a6d6c6]">Design Health</p><p className="mt-2 text-5xl font-bold">{completeness}%</p><p className="mt-2 max-w-xl text-sm leading-6 text-[#c6ddd6]">Indicative project completeness score. It is not a scientific, statistical or regulatory validation.</p></div><Sparkles className="h-9 w-9 text-[#9fd7c4]" /></div></div><section className="rounded-2xl border border-[#dbe8e3] bg-white p-6"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-serif text-2xl font-bold text-[#153e43]">Challenge My Design</h3><Button variant="outline" onClick={() => setOpen(!open)}>{open ? "Hide" : "Analyse"}</Button></div>{open && <div className="mt-5 grid gap-3">{challenge.length ? challenge.map((x, i) => <div key={i} className={`rounded-xl p-4 ${x.level === "CRITICAL" ? "bg-rose-50 text-rose-900" : x.level === "WARNING" ? "bg-[#fff9ed] text-[#735522]" : "bg-[#f2f7f5] text-[#4f6b66]"}`}><strong>{x.level}</strong> — {x.text}</div>) : <div className="rounded-xl bg-[#edf7f2] p-4 text-[#195f53]">No structural alert under the current rules. This does not replace an expert review.</div>}</div>}</section><div className="grid gap-4 sm:grid-cols-3"><Metric label="References" value="ICH / WHO / EMA / FDA / SPIRIT / CONSORT" /><Metric label="Patient data" value="Not required" /><Metric label="Status" value="For human review" /></div></div>; }
