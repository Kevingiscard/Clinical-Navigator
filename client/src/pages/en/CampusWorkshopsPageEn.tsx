import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ArrowRight, CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

// English copy of the practical workshops: entirely fictional cases. The answers rest on the general principles of good clinical practice
// (ICH E6) and ethics; no national procedure is asserted here. The protocol, the SOPs and the
// local texts in force always take precedence.

type Choice = { label: string; ok: boolean; why: string };
type Workshop = { id: string; role: string; title: string; story: string; question: string; choices: Choice[]; retain: string };

const workshops: Workshop[] = [
  {
    id: "eig",
    role: "Investigator · research nurse",
    title: "A serious event discovered late",
    story: "In a fictional study at the Parakou centre, a participant was hospitalised on Saturday. The study nurse learns of it on Tuesday while reading the file. The protocol requires every serious adverse event to be reported to the sponsor within a short deadline.",
    question: "What do you do first?",
    choices: [
      { label: "Wait for the next follow-up visit and report everything at once", ok: false, why: "The deadline runs from the moment the team becomes aware of the event. Waiting increases the delay and exposes the participant and the study." },
      { label: "Inform the investigator immediately, then report the event to the sponsor within the protocol deadline, recording the real date of awareness", ok: true, why: "The delay already incurred cannot be erased, but it is documented honestly. The investigator assesses the seriousness and the possible link with the intervention, and the report goes out without waiting." },
      { label: "Write that the team knew on Saturday to stay within the deadline", ok: false, why: "Changing a date to look compliant is falsification. A deviation is declared and explained, not hidden." },
      { label: "Report nothing because the hospitalisation probably has another cause", ok: false, why: "The link with the study is not judged by the nurse alone. Every serious event is reported, then the investigator assesses it." },
    ],
    retain: "Report quickly, date honestly, let the investigator assess the link.",
  },
  {
    id: "consentement",
    role: "Investigator · coordinator",
    title: "A participant who cannot read",
    story: "A 52-year-old woman agrees to take part in a fictional hypertension study. She speaks Fon and does not read French. Her son offers to read the information sheet and to sign in her place.",
    question: "Which course of action respects consent?",
    choices: [
      { label: "Let the son sign, he knows his mother well", ok: false, why: "A relative has no right to consent in place of a capable adult. Consent is personal." },
      { label: "Explain orally in her language, with an impartial witness present throughout, then obtain her agreement following the process approved by the ethics committee", ok: true, why: "The general principle is that a witness independent of the team attends the whole discussion and attests that the information was understood and freely given. The exact form (fingerprint, witness signature) follows what the committee approved." },
      { label: "Have her sign now, explain later", ok: false, why: "Information comes before agreement, never after." },
      { label: "Exclude her because she cannot read", ok: false, why: "Illiteracy is not an exclusion criterion in itself. It calls for an adapted procedure so that people are not unfairly left out." },
    ],
    retain: "Adapted oral information, impartial witness, personal agreement, approved procedure.",
  },
  {
    id: "deviation",
    role: "Coordinator · clinical research assistant",
    title: "A participant enrolled although a criterion was not met",
    story: "While reviewing fictional files, the team discovers that a participant enrolled last week had a laboratory value outside the protocol limits. The result was in the file but had not been read before enrolment.",
    question: "Which answer is right?",
    choices: [
      { label: "Edit the file so the value appears within the limits", ok: false, why: "Altering a source data point is serious. Data must stay faithful to what happened." },
      { label: "Report the deviation to the investigator and the sponsor, document it, ensure the participant's safety, then look for the cause so it does not happen again", ok: true, why: "The participant is protected first, the deviation is reported, the next steps are decided with the sponsor, and the process is corrected, for example with a checklist before enrolment." },
      { label: "Say nothing, the participant is fine", ok: false, why: "The participant being well does not solve the protocol compliance problem or the risk for the next participants." },
      { label: "Withdraw the participant silently and delete the file", ok: false, why: "Deleting documents is forbidden. The participant keeps their rights and the data remain traceable." },
    ],
    retain: "Safety first, reporting, documentation, correction of the process.",
  },
  {
    id: "source",
    role: "Any team member",
    title: "An error in the paper record",
    story: "A nurse writes a blood pressure of 148/90 instead of 138/90 in a fictional participant's paper file. She notices the next day.",
    question: "How do you correct it?",
    choices: [
      { label: "Erase with correction fluid and rewrite", ok: false, why: "The original value must stay legible. Correction fluid hides it, which makes the correction suspect." },
      { label: "Strike through with a single line keeping the value legible, write the right value, date, initial and briefly state the reason", ok: true, why: "This is the source data traceability principle: who corrected, when, why, without erasing the old value." },
      { label: "Tear out the page and redo it", ok: false, why: "A page of a source file is never destroyed." },
      { label: "Leave the error, nobody will notice", ok: false, why: "A known wrong value must be corrected in a traceable way, because it can distort the analysis." },
    ],
    retain: "One line, the right value, the date, the initials, the reason.",
  },
  {
    id: "pression",
    role: "Investigator · project lead",
    title: "Recruiting students from one's own department",
    story: "A fictional head of department wants to enrol participants quickly. He proposes to recruit the students and staff of his department, whom he is responsible for grading and evaluating.",
    question: "What is the main ethical risk?",
    choices: [
      { label: "None, they are adults", ok: false, why: "Being an adult is not enough: a subordination link can prevent people from refusing freely." },
      { label: "Implicit pressure: refusing might seem risky for their grades or career, so consent may not be free", ok: true, why: "This is called hierarchical dependence. The ethics committee must examine the situation, and the information must be given by someone who has no power over the person." },
      { label: "The only risk is going too slowly", ok: false, why: "Speed never justifies bypassing the freedom to consent." },
      { label: "The risk is purely administrative", ok: false, why: "It is first a risk to people's freedom and rights." },
    ],
    retain: "Consent is only valid if it can be refused without consequence.",
  },
  {
    id: "audit-trail",
    role: "Data manager · CRA",
    title: "A value corrected without leaving a trace",
    story: "In a fictional study, a data manager sees that a blood pressure was entered as 1800 instead of 180. A colleague proposes overwriting the value directly in the database to save time, without noting anything.",
    question: "What do you do?",
    choices: [
      { label: "Overwrite the value: the error is obvious", ok: false, why: "Even when obvious, a correction must be traceable: who changed what, when and why." },
      { label: "Send a query to the site, have it corrected by the authorised person, with a record of the change and its justification", ok: true, why: "A data change follows the study procedure and stays traceable (audit trail). The original value remains viewable." },
      { label: "Delete the row to avoid confusion", ok: false, why: "Deleting erases the history. A data point is not erased to avoid a question." },
      { label: "Leave the value as it is and say nothing", ok: false, why: "A known, unaddressed anomaly can distort the analyses. It must be flagged." },
    ],
    retain: "Never correct silently: query, authorised correction, trace and justification.",
  },
  {
    id: "amendement",
    role: "Project lead · investigator",
    title: "Applying a change before it is approved",
    story: "In a fictional study, the team wants to add an extra blood test at visit 2. The sponsor says the amended text is still being drafted and that work can start already so no time is lost.",
    question: "What is the right course of action?",
    choices: [
      { label: "Start right away: it is a small test", ok: false, why: "A protocol change follows the amendment procedure and the required approvals before being applied, except for the particular case provided for the immediate safety of participants." },
      { label: "Wait for the amendment approved by the relevant bodies and the up-to-date protocol version, then inform and train the team before applying it", ok: true, why: "Participants and team work on the approved version. Depending on the case, new consent may be needed: to be checked with the ethics committee and the sponsor." },
      { label: "Apply it without recording it in the study file", ok: false, why: "An undocumented departure is a deviation and makes it impossible to justify what was done." },
      { label: "Let each centre decide alone", ok: false, why: "A common protocol must be applied the same way in all centres." },
    ],
    retain: "No application before approval: up-to-date version, informed team, file kept.",
  },
];

function WorkshopCard({ item, index }: { item: Workshop; index: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  return (
    <article className="rounded-3xl border border-[#d8e7e1] bg-white p-6 shadow-sm sm:p-8" aria-labelledby={`ws-${item.id}`}>
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Workshop {index + 1} · {item.role}</p>
      <h2 id={`ws-${item.id}`} className="mt-2 font-serif text-2xl font-bold text-[#143c41]">{item.title}</h2>
      <p className="mt-3 text-sm leading-6 text-[#4d6661]">{item.story}</p>
      <p className="mt-4 font-bold text-[#173f43]">{item.question}</p>
      <ul className="mt-3 grid gap-2">
        {item.choices.map((choice, i) => {
          const isPicked = picked === i;
          const show = answered && (isPicked || choice.ok);
          return (
            <li key={choice.label}>
              <button
                type="button"
                disabled={answered}
                onClick={() => setPicked(i)}
                className={`w-full rounded-xl border p-3 text-left text-sm leading-6 transition ${show ? (choice.ok ? "border-[#9dcabb] bg-[#f0f8f3] text-[#1d4d44]" : "border-[#e8c9c0] bg-[#fdf3f0] text-[#6b3a2d]") : "border-[#e2ece7] bg-[#fbfcfc] text-[#33524c] hover:border-[#9dcabb]"}`}
              >
                <span className="flex items-start gap-2">
                  {show ? (choice.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />) : <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-[#9db8b0]" aria-hidden="true" />}
                  <span>{choice.label}</span>
                </span>
                {show ? <span className="mt-2 block pl-6 text-xs leading-5">{choice.why}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
      {answered ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="rounded-lg bg-[#edf5f1] px-3 py-2 text-sm font-bold text-[#207666]">Key takeaway:  {item.retain}</p>
          <button type="button" onClick={() => setPicked(null)} className="text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Redo this workshop</button>
        </div>
      ) : null}
    </article>
  );
}

export default function CampusWorkshopsPageEn() {
  useEnglishMeta("workshops", "Practical workshops: seven fictional cases", "Seven fictional workshops for clinical research roles: serious event reporting, consent, deviations, source data, traceable corrections and amendments. No account, no data saved, no certification.");
  return <EnShell current="workshops">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Campus · practise</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Practical workshops: seven fictional cases</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">Each workshop puts you in a clinical research role: serious event reporting, consent, deviation, correcting a record, independence of consent, traceable data correction, amendment. Pick an answer, read why, then redo it if you like. No account, no data saved.</p>
      </div>
    </section>
    <section className="container grid gap-6 py-10">
      {workshops.map((item, index) => <WorkshopCard key={item.id} item={item} index={index} />)}
    </section>
    <section className="container pb-12">
      <aside className="rounded-2xl bg-[#0d2b36] p-7 text-white">
        <div className="flex items-center gap-3"><ShieldAlert className="h-5 w-5 text-[#a9dac6]" aria-hidden="true" /><h2 className="font-serif text-2xl font-bold">What these workshops are not</h2></div>
        <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#c9ded7]">
          <li>· All cases are invented; they illustrate general principles of good clinical practice and ethics.</li>
          <li>· In a real study, the protocol, the centre's procedures and the texts in force in the country set the exact deadlines and forms.</li>
          <li>· No certification is awarded; never enter real patient data.</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold">
          <Link href="/en/campus" className="inline-flex items-center gap-2 text-[#a9dac6] hover:text-white">Back to the campus <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/fr/afrique-ouest" className="inline-flex items-center gap-2 text-[#a9dac6] hover:text-white">Benin and regional landmarks (in French) <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </aside>
    </section>
  </EnShell>;
}
