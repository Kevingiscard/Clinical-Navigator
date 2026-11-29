import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { Link } from "wouter";
import { JurisdictionCoverageCardEn } from "@/components/en/JurisdictionCoverageCardEn";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
const catEn: Record<string, string> = { "Afrique de l’Ouest": "West Africa", "Données": "Data", "Fondamentaux": "Fundamentals", "Glossaire": "Glossary", "Méthodologie": "Methodology", "Opérations": "Operations", "Qualité": "Quality", "Réglementaire": "Regulatory", "Soumissions": "Submissions", "Statistiques": "Statistics", "Sécurité": "Safety", "Éthique": "Ethics" };
const scopeEn: Record<string, string> = { "International / à préciser": "International / to be specified", "Afrique de l’Ouest": "West Africa", "Afrique subsaharienne": "Sub-Saharan Africa" };
const levelEn: Record<string, string> = { "Débutant": "Beginner", "Intermédiaire": "Intermediate", "Avancé": "Advanced", "Expert": "Expert" };
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { bilingualGlossary, clinicalKnowledgeBase, type ClinicalKnowledgeEntry } from "@shared/clinicalKnowledgeBase";
import { CheckCircle2, ChevronRight, GraduationCap, Languages, LockKeyhole, Sparkles, XCircle } from "lucide-react";

type Level = "Débutant" | "Intermédiaire" | "Avancé" | "Expert";
const levels: Array<{ name: Level; description: string; minCategory: string }> = [
  { name: "Débutant", description: "Understand the phases, the roles and the safety principles.", minCategory: "Fondamentaux" },
  { name: "Intermédiaire", description: "Structure a question, data and an analysis.", minCategory: "Méthodologie" },
  { name: "Avancé", description: "Link statistics, quality, operations and governance.", minCategory: "Opérations" },
  { name: "Expert", description: "Compare international frameworks and their local limits.", minCategory: "Réglementaire" },
];
const quiz = [
  { question: "What is a participant's first protection when a deviation is suspected?", options: ["Change the data to correct the deviation", "Preserve safety, the facts and traceability", "Wait for the next audit"], correct: 1 },
  { question: "What does ITT mean?", options: ["An analysis by assigned group", "An analysis of adherent participants only", "An international registry"], correct: 0 },
  { question: "A local source with no human review must be presented as:", options: ["VERIFIED", "A universal obligation", "To be verified or under construction"], correct: 2 },
];

function levelFor(index: number): Level {
  if (index < 35) return "Débutant";
  if (index < 75) return "Intermédiaire";
  if (index < 115) return "Avancé";
  return "Expert";
}

export default function LearningPageEn() {
  useEnglishMeta("learning", "Training by level", "Free training from beginner to expert: knowledge cards with bilingual answers, a self-marked quiz and a glossary. Educational content, not a protocol, SOP or regulatory decision.");
  // The French-only assistant is replaced by a link on this English page.
  const [assistantReady, setAssistantReady] = useState(false);
  useEffect(() => setAssistantReady(true), []);
  const assistantPlaceholder = <div className="rounded-xl bg-[#f5faf7] p-5 text-sm text-[#365f56]">Loading the assistant…</div>;
  const [level, setLevel] = useState<Level>("Débutant");
  const [language, setLanguage] = useState<"fr" | "en">("en");
  const [selected, setSelected] = useState<ClinicalKnowledgeEntry | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState<Level[]>([]);
  const available = useMemo(() => clinicalKnowledgeBase.filter((_, index) => levelFor(index) === level).slice(0, 12), [level]);
  const currentQuiz = quiz[quizIndex];
  const chooseLevel = (next: Level) => { setLevel(next); setSelected(null); setAnswer(null); };
  const submitAnswer = (option: number) => { setAnswer(option); if (option === currentQuiz.correct && !completed.includes(level)) setCompleted([...completed, level]); };

  return <EnShell current="learning">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-10"><div className="flex flex-wrap items-start justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Training · {clinicalKnowledgeBase.length} entries</p><h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Learn by situation, from beginner to expert.</h1><p className="mt-3 max-w-3xl leading-7 text-[#526b67]">A progressive path fed by the built-in bilingual guide. The answers are educational and sourced, and replace neither a protocol, nor an SOP, nor an authorised decision.</p></div><Button variant="outline" onClick={() => setLanguage(language === "fr" ? "en" : "fr")} className="border-[#bcd8ce] text-[#1c6659]"><Languages className="mr-2 h-4 w-4" />{language === "fr" ? "English" : "Français"}</Button></div></div></section>
    <section className="container py-10"><div className="grid gap-4 md:grid-cols-4">{levels.map(item => <button type="button" key={item.name} onClick={() => chooseLevel(item.name)} className={`rounded-2xl border p-5 text-left transition ${level === item.name ? "border-[#2d8878] bg-[#eaf7f1] shadow-sm" : "border-[#dbe8e3] bg-white hover:border-[#9bcab9]"}`}>{completed.includes(item.name) ? <CheckCircle2 className="h-5 w-5 text-[#227766]" /> : level === item.name ? <Sparkles className="h-5 w-5 text-[#2c8271]" /> : <LockKeyhole className="h-5 w-5 text-[#829a94]" />}<p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#365f56]">{levelEn[item.name]}</p><p className="mt-2 text-sm leading-6 text-[#526b67]">{item.description}</p></button>)}</div>
      <div className="mt-8 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm"><div className="flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Module {levelEn[level]}</p><h2 className="mt-2 font-serif text-2xl font-bold text-[#143c41]">Recommended entries</h2></div><span className="text-sm text-[#365f56]">{available.length} cards</span></div><div className="mt-5 grid gap-3">{available.map(entry => <button type="button" key={entry.id} onClick={() => setSelected(entry)} className={`rounded-xl border p-4 text-left ${selected?.id === entry.id ? "border-[#2d8878] bg-[#eef9f4]" : "border-[#e0ece7] hover:bg-[#f6fbf8]"}`}><div className="flex items-start justify-between gap-3"><div><p className="font-bold text-[#1b4547]">{language === "fr" ? entry.question.fr : entry.question.en}</p><p className="mt-1 text-xs text-[#365f56]">{catEn[entry.category] ?? entry.category} · indicative evidence {entry.evidenceLevel}</p></div><ChevronRight className="h-4 w-4 shrink-0 text-[#365f56]" /></div></button>)}</div>{selected && <article className="mt-6 rounded-2xl bg-[#0d2b36] p-6 text-white"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#a7dac7]">Guided answer · {catEn[selected.category] ?? selected.category}</p><p className="mt-4 leading-7 text-[#e2f1eb]">{language === "fr" ? selected.answer.fr : selected.answer.en}</p><p className="mt-5 border-t border-white/15 pt-4 text-xs leading-5 text-[#b8d4ca]">Sources: {selected.sources.join(", ")} · Scope: {selected.geographicScope.map(s => scopeEn[s] ?? s).join(", ")}</p></article>}</section>
        <aside className="rounded-2xl bg-[#f5f8f6] p-6"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Self-marked quiz</p><h2 className="mt-3 font-serif text-2xl font-bold text-[#143c41]">Check your understanding</h2><p className="mt-3 text-sm leading-6 text-[#365f56]">Question {quizIndex + 1} of {quiz.length}. Results are kept only in this session.</p><h3 className="mt-6 font-semibold leading-6 text-[#21484a]">{currentQuiz.question}</h3><div className="mt-4 grid gap-2">{currentQuiz.options.map((option, index) => <button type="button" key={option} onClick={() => submitAnswer(index)} className={`flex items-start gap-2 rounded-xl border p-3 text-left text-sm ${answer === index ? index === currentQuiz.correct ? "border-[#2d8878] bg-[#e7f6ef]" : "border-rose-300 bg-rose-50" : "border-[#dbe8e3] bg-white hover:bg-[#f7fbf9]"}`}>{answer === index && (index === currentQuiz.correct ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#227766]" /> : <XCircle className="mt-0.5 h-4 w-4 text-rose-700" />)}<span>{option}</span></button>)}</div>{answer !== null && <div className="mt-4 flex items-center justify-between gap-3"><p className="text-sm font-semibold text-[#365a55]">{answer === currentQuiz.correct ? "Correct answer." : "Review it in the guide."}</p><Button size="sm" onClick={() => { setQuizIndex((quizIndex + 1) % quiz.length); setAnswer(null); }} className="bg-[#0d2b36]">Next</Button></div>}</aside>
      </div>
      <div className="mt-8"><JurisdictionCoverageCardEn /></div>
      <section className="mt-8 rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Educational assistant</p><h2 className="mt-2 font-serif text-3xl font-bold text-[#143c41]">Ask the built-in guide a question</h2></div><span className="text-xs font-semibold text-[#365f56]">Built-in local guide, not a generative AI; answers cite their sources and abstain when there is no reliable match.</span></div><div className="mt-5"><p>The question box of the guide is available in French only for now. <Link href="/fr/formation" className="font-semibold underline underline-offset-4">Open the French training page</Link>. The knowledge cards above can already be read in English.</p></div></section>
      <div className="mt-8 rounded-2xl bg-[#0d2b36] p-7 text-white"><div className="flex items-center gap-3"><GraduationCap className="h-6 w-6 text-[#a9dac6]" /><h2 className="font-serif text-2xl font-bold">Bilingual glossary</h2></div><p className="mt-3 max-w-3xl text-sm leading-6 text-[#c9ded7]">{bilingualGlossary.length} FR/EN terms are linked to the guide entries. A translation does not change the legal scope of a local rule.</p><Accordion type="single" collapsible className="mt-4 text-[#d5e8e1]"><AccordionItem value="method" className="border-white/10"><AccordionTrigger>How to use this path?</AccordionTrigger><AccordionContent>Start with the fundamentals, answer the quiz, then read the methodological and regulatory entries that match your study and your jurisdiction.</AccordionContent></AccordionItem><AccordionItem value="evidence" className="border-white/10"><AccordionTrigger>What does the evidence level mean?</AccordionTrigger><AccordionContent>A indicates a strongly established framework or source, B a methodological landmark that needs contextualising, and C a glossary or educational definition. This ranking is not a regulatory decision.</AccordionContent></AccordionItem></Accordion></div>
    </section>
  </EnShell>;
}
