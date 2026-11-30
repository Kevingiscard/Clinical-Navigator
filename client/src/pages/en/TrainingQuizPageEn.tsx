import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { composeSession } from "@/lib/quizComposer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle, GraduationCap, RotateCcw, CheckCircle2, XCircle, Users, Stethoscope, Hammer } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

type Question = { q: string; options: string[]; answer: number; explain: string; source: string | null };
type Topic = { id: string; title: string; validated: boolean; note: string; questions: Question[]; questionsB: Question[] };
type Audience = { id: string; title: string; icon: typeof Users; intro: string; topics: Topic[] };

const SRC_2010_40 = "Law no. 2010-40 (sgg.gouv.bj), checked on 21 Nov 2026";
const SRC_ABMED = "ABMed guidelines EC-LD-0001 v1 (abmed.bj), checked on 21 Nov 2026";

const audiences: Audience[] = [
  {
    id: "patients",
    title: "I am a patient or a relative",
    icon: Users,
    intro: "Simple questions to check that the explanations are well understood. The result belongs to you: it is not saved under your name, and it never decides for you.",
    topics: [
      {
        id: "droits",
        title: "Consent and participants' rights",
        validated: true,
        note: "Quiz built from primary sources checked on 21 Nov 2026 (law 2010-40, ABMed guidelines); its design (choice and wording of the questions) has not yet been validated by a medical or legal expert.",
        questions: [
          { q: "Someone asks you to take part in a research study. Do you have the right to refuse?", options: ["No, if the doctor suggests it you must accept", "Yes, and without having to justify myself", "Yes, but only with my family's agreement"], answer: 1, explain: "Refusal is free and must be respected. Nobody can force you, and your refusal changes nothing about your usual care.", source: SRC_2010_40 + " (art. 21 and 26)" },
          { q: "You said yes to a study. Can you change your mind later?", options: ["Yes, at any time and without threat", "No, once the form is signed it is final", "Yes, but only during the first week"], answer: 0, explain: "You can withdraw your participation at any time, without giving a reason and without facing any threat.", source: SRC_2010_40 + " (art. 26)" },
          { q: "Before you decide, what must the research team explain to you?", options: ["Only the benefits", "The objective, what will be done, the duration, the constraints, the risks and the expected results", "Nothing, it is up to me to find out"], answer: 1, explain: "The researcher must tell you the objective, the methodology, the duration, the expected results, the constraints and the foreseeable risks, as well as the opinion of the ethics committee.", source: SRC_2010_40 + " (art. 26)" },
          { q: "You do not read French. How can your agreement be confirmed?", options: ["It cannot be", "In writing or, if writing is impossible, by the attestation of a person independent of the team", "By a team member who signs for me"], answer: 1, explain: "Consent is given in writing or, where that is impossible, attested by a third party completely independent of the researcher and the sponsor. You can also ask for an explanation in a language you understand.", source: SRC_2010_40 + " (art. 26) ; " + SRC_ABMED + " (§1.9.1)" },
          { q: "Can you be paid to take part in a study?", options: ["Yes, a salary is provided", "No, only your expenses can be reimbursed", "Yes, if the study is long"], answer: 1, explain: "Research gives rise to no direct or indirect financial compensation, apart from reimbursement of your expenses.", source: SRC_2010_40 + " (art. 30)" },
          { q: "Can a child take part in a study?", options: ["Yes, in the cases provided by law, with the consent of the parents or legal representative", "No, never", "Yes, with the child's agreement alone"], answer: 0, explain: "For a minor, consent is given by the holders of parental authority or the legal representative, and the study must in principle aim at a direct benefit to the child's health.", source: SRC_2010_40 + " (art. 27 and 28)" },
        ],
        questionsB: [
          { q: "Is a medical examination planned before your decision?", options: ["No, never", "Yes, done by a doctor chosen among those approved by the ethics committee, and the results are given to you before your decision", "Only if I ask"], answer: 1, explain: "The study must be preceded by a medical examination, and its results are given to you by the doctor of your choice before you express your consent.", source: SRC_2010_40 + " (art. 31)" },
          { q: "Can you be enrolled at the same time in two studies that bring you no direct benefit?", options: ["Yes, if both teams agree", "No, it is not allowed", "Yes, if I sign two forms"], answer: 1, explain: "Nobody may take part simultaneously in several clinical or biomedical studies without direct individual benefit.", source: SRC_2010_40 + " (art. 32)" },
          { q: "An adult relative cannot decide alone. Who gives consent for them?", options: ["Their legal representative", "Their treating doctor", "The head of the hospital department"], answer: 0, explain: "For adults under legal protection, consent is given by the legal representative or the authorised guardian, with the same protections as for minors.", source: SRC_2010_40 + " (art. 27 and 28)" },
          { q: "Who checks the research project before it starts?", options: ["Nobody, the researcher decides", "A national ethics committee, whose opinion must be communicated to you", "Only the hospital where they work"], answer: 1, explain: "The researcher must tell you the opinion of the National Ethics Committee for Health Research (CNERS) before collecting your consent.", source: SRC_2010_40 + " (art. 26 and 43 onward)" },
          { q: "If the study causes you a problem, who is insured for it?", options: ["Nobody", "The study sponsor, who must have taken out civil liability insurance", "Only the State"], answer: 1, explain: "The sponsor must take out insurance covering their civil liability and that of any person involved.", source: SRC_2010_40 + " (art. 29)" },
        ],
      },
      {
        id: "visite",
        title: "How a study visit goes (example)",
        validated: false,
        note: "Example content, not validated: real visits depend on each study's protocol. Only one quiz for now.",
        questions: [
          { q: "Example: what is the first visit of a study for?", options: ["To sign without explanation", "To receive the explanations, ask questions and check that the study applies to you", "To receive the treatment directly"], answer: 1, explain: "In practice, the first step is to understand the study and check eligibility before any decision. Teaching example, to be validated by the study team.", source: SRC_2010_40 + " (art. 26)" },
        ],
        questionsB: [],
      },
    ],
  },
  {
    id: "pros",
    title: "I am a professional",
    icon: Stethoscope,
    intro: "A self-test on the checked framework for consent in Benin. It is neither a certification nor an accreditation: real practice is checked under supervision, not by a quiz.",
    topics: [
      {
        id: "cadre",
        title: "Consent framework in Benin",
        validated: true,
        note: "Quiz built from primary sources checked on 21 Nov 2026; its design has not yet been validated by a medical or legal expert. It is not a certification or a qualification.",
        questions: [
          { q: "According to law 2010-40, what information must come before consent?", options: ["Objective, methodology, duration, expected results, constraints, foreseeable risks, CNERS opinion", "Only the major risks", "The full protocol, article by article"], answer: 0, explain: "Art. 26: information on objective, methodology, duration, expected results, constraints and foreseeable risks (even in case of early termination), and CNERS opinion.", source: SRC_2010_40 + " (art. 26)" },
          { q: "A participant cannot write. What form does consent take?", options: ["Simple verbal consent in front of the team", "Attestation by a third party completely independent of the researcher and the sponsor", "Signature of a family member"], answer: 1, explain: "Art. 26: writing is the rule; where impossible, attestation by a completely independent third party. Using a third party is not a free form of oral consent.", source: SRC_2010_40 + " (art. 26)" },
          { q: "For a trial under ABMed, is an information document in a national language enough on its own in the file?", options: ["Yes, the participant's language takes precedence", "No: documents in French; any document in another language is supplied with a certified French translation", "No, only English is accepted"], answer: 1, explain: "EC-LD-0001 §1.2.2: applications and annexes (including information sheets and informed consent forms) in French; a document not written in French = original + certified French translation. Scope: applications submitted to ABMed.", source: SRC_ABMED + " (§1.2.2)" },
          { q: "Who directs a clinical or biomedical study?", options: ["Any motivated carer", "A qualified researcher, assisted by an experienced doctor if not a doctor themselves", "The sponsor alone"], answer: 1, explain: "Art. 24: directed by a qualified researcher; if not a doctor, assisted by a doctor with at least five years of experience in the field.", source: SRC_2010_40 + " (art. 24)" },
          { q: "In which cases can minors be included without direct individual benefit?", options: ["Never", "If no serious foreseeable risk, usefulness for people with the same characteristics, and no other way to proceed", "If the parents agree, with no other condition"], answer: 1, explain: "Art. 27: three cumulative conditions; and art. 28 sets who gives consent depending on the case.", source: SRC_2010_40 + " (art. 27 and 28)" },
          { q: "A person who is illiterate takes part in a trial. What measures apply?", options: ["No particular measure", "Reinforced measures: adapted information, impartial witness for the consent procedure, withdrawal without consequence", "Automatic exclusion"], answer: 1, explain: "EC-LD-0001 §1.9.1: illiteracy and language barrier = vulnerability; reinforced measures and justification of inclusion.", source: SRC_ABMED + " (§1.9.1)" },
        ],
        questionsB: [
          { q: "Who takes out civil liability insurance and who does it cover?", options: ["The participant, for themselves", "The sponsor, for their liability and that of anyone involved", "The participant's health insurance"], answer: 1, explain: "Art. 29: prior subscription by the sponsor of insurance covering their civil liability and that of anyone involved, regardless of the links between them.", source: SRC_2010_40 + " (art. 29)" },
          { q: "When are the results of the prior medical examination given to the participant?", options: ["After consent is signed", "Before they express their informed consent, through the doctor of their choice", "Only at the end of the study"], answer: 1, explain: "Art. 31: examination by a doctor approved by CNERS; results given before informed consent is expressed.", source: SRC_2010_40 + " (art. 31)" },
          { q: "Who can attest consent when writing is impossible?", options: ["The study nurse", "A third party completely independent of the researcher and the sponsor", "The sponsor themselves"], answer: 1, explain: "Art. 26: the third party must be completely independent of the researcher and the sponsor. A team member does not meet this condition.", source: SRC_2010_40 + " (art. 26)" },
          { q: "What obligations apply to including vulnerable people in a trial under ABMed?", options: ["Justify the inclusion, minimise risks, reinforced protection measures, no coercion or retaliation, legal representative's authorisation if capacity is limited", "A simple note in the protocol", "A verbal authorisation from the site director"], answer: 0, explain: "EC-LD-0001 §1.9.1 lists these obligations and refers to the Declaration of Helsinki and the CIOMS guidelines.", source: SRC_ABMED + " (§1.9.1)" },
          { q: "Is financial compensation for taking part possible?", options: ["Yes, freely negotiated", "No: no direct or indirect compensation apart from reimbursement of expenses, subject to particular provisions of CNERS", "Yes, if the trial is phase I"], answer: 1, explain: "Art. 30: no direct or indirect financial compensation, apart from reimbursement of expenses and subject to particular provisions made by CNERS.", source: SRC_2010_40 + " (art. 30)" },
        ],
      },
      {
        id: "dossier",
        title: "Building a submission file (example)",
        validated: false,
        note: "Example content, not validated: file requirements depend on the body and the type of study. Only one quiz for now.",
        questions: [
          { q: "Example: which document shows that the participant understood and accepted?", options: ["The protocol", "The informed consent form (and its applicable translations)", "The study invoice"], answer: 1, explain: "The informed consent form and all its applicable translations are essential documents. Teaching example, to be validated depending on the body.", source: SRC_2010_40 + " (art. 26); " + SRC_ABMED + " (§1.2.2)" },
        ],
        questionsB: [],
      },
    ],
  },
];

const scenario = {
  title: "Role-play",
  text: "An elderly person who does not read French is asked to join a trial. The team reads the information letter to her in French, then asks her to sign.",
  q: "What is wrong with this procedure?",
  options: ["Nothing, reading aloud is enough", "The explanation must be given in a language she understands, with an impartial witness, and writing is not possible for her: attestation by an independent third party is provided for", "She must be excluded from the trial"],
  answer: 1,
  explain: "Understanding is required (law 2010-40 art. 21), reinforced measures for illiteracy and language barrier (ABMed §1.9.1), attestation by an independent third party where writing is impossible (art. 26).",
  source: SRC_2010_40 + " (art. 21 and 26); " + SRC_ABMED + " (§1.9.1)",
};

type Phase = "audience" | "topics" | "quiz1" | "scenario" | "quiz2" | "done";

export default function TrainingQuizPageEn() {
  useEnglishMeta("quiz", "Test yourself and practise", "A starting quiz, a role-play and a second quiz on consent and participants' rights, for patients and professionals. Sourced corrections, no account, no certification, nothing sent.");
  const [phase, setPhase] = useState<Phase>("audience");
  const [ai, setAi] = useState(0);
  const [ti, setTi] = useState(0);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score1, setScore1] = useState(0);
  const [missed1, setMissed1] = useState<number[]>([]);
  const [score2, setScore2] = useState(0);
  const [missed2, setMissed2] = useState<number[]>([]);
  const [scenarioPicked, setScenarioPicked] = useState<number | null>(null);
  const [custom, setCustom] = useState<{ q1: Question[]; q2: Question[] } | null>(null);


  const topic = audiences[ai]?.topics[ti];
  const pool1 = custom?.q1 ?? topic?.questions;
  const pool2 = custom?.q2 ?? topic?.questionsB;
  const hasSecond = (pool2?.length ?? 0) > 0;
  const activeQuestions = phase === "quiz2" ? pool2 : pool1;

  const startQuiz = (a: number, t: number) => {
    setAi(a); setTi(t); setPhase("quiz1"); setQi(0); setPicked(null);
    setScore1(0); setMissed1([]); setScore2(0); setMissed2([]); setScenarioPicked(null); setCustom(null);
  };

  const startComposed = (a: number, t: number) => {
    const topicSel = audiences[a]?.topics[t];
    if (!topicSel) return;
    const q1 = composeSession(topicSel.questions);
    const q2 = topicSel.questionsB.length > 0 ? composeSession(topicSel.questionsB) : composeSession(topicSel.questions);
    setCustom({ q1, q2 });
    setAi(a); setTi(t); setPhase("quiz1"); setQi(0); setPicked(null);
    setScore1(0); setMissed1([]); setScore2(0); setMissed2([]); setScenarioPicked(null);
  };

  const pick = (i: number) => {
    if (picked !== null || !topic || !activeQuestions) return;
    setPicked(i);
    const good = i === activeQuestions[qi].answer;
    if (phase === "quiz2") { if (good) setScore2(s => s + 1); else setMissed2(m => [...m, qi]); }
    else { if (good) setScore1(s => s + 1); else setMissed1(m => [...m, qi]); }
  };

  const next = () => {
    if (!topic || !activeQuestions) return;
    if (qi + 1 < activeQuestions.length) { setQi(qi + 1); setPicked(null); }
    else if (phase === "quiz1") { setPhase("scenario"); setQi(0); setPicked(null); }
    else setPhase("done");
  };

  const pickScenario = (i: number) => { if (scenarioPicked !== null) return; setScenarioPicked(i); };
  const scenarioOk = scenarioPicked !== null ? scenarioPicked === scenario.answer : null;

  const afterScenario = () => {
    if (hasSecond) { setPhase("quiz2"); setQi(0); setPicked(null); }
    else setPhase("done");
  };

  const quizBlock = (label: string, questions: Question[]) => (
    <div className="rounded-2xl border border-[#d8e7e1] bg-white p-6 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-wide text-[#365f56]">{topic?.title} — {label}, question {qi + 1} /  {questions.length}</p>
      <h2 className="mt-3 font-serif text-xl font-bold text-[#11373d]">{questions[qi].q}</h2>
      <div className="mt-4 grid gap-2">
        {questions[qi].options.map((opt, oi) => {
          const isPicked = picked === oi;
          const isAnswer = questions[qi].answer === oi;
          const cls = picked === null ? "border-[#d8e7e1] hover:border-[#207666]" : isAnswer ? "border-[#2f8f5b] bg-[#eef7f1]" : isPicked ? "border-[#c25b4e] bg-[#fdf0ee]" : "border-[#e2ebe7] opacity-70";
          return <button key={oi} onClick={() => pick(oi)} className={`flex items-start gap-2 rounded-xl border p-4 text-left text-sm leading-6 text-[#264b4c] transition ${cls}`}>
            {picked !== null && (isAnswer ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f5b]" /> : isPicked ? <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#c25b4e]" /> : null)}
            <span>{opt}</span>
          </button>;
        })}
      </div>
      {picked !== null && (
        <div className="mt-4 rounded-xl bg-[#edf5f1] p-4 text-sm leading-6 text-[#264b4c]">
          <p><strong>{picked === questions[qi].answer ? "Correct. " : "Not quite. "}</strong>{questions[qi].explain}</p>
          {questions[qi].source && <p className="mt-1 text-xs text-[#536d67]">Source: {questions[qi].source}</p>}
          <Button className="mt-3 bg-[#0d2b36]" onClick={next}>{qi + 1 < questions.length ? "Next question" : phase === "quiz1" ? "Go to the role-play" : "See the summary"}</Button>
        </div>
      )}
    </div>
  );

  const missedList = (missed: number[], questions: Question[]) => missed.map(mi => (
    <li key={mi} className="rounded-xl bg-[#fdf6e9] p-4 text-sm leading-6 text-[#6b4a1b]">
      <strong>{questions[mi].q}</strong><br />{questions[mi].explain}
      {questions[mi].source && <span className="mt-1 block text-xs">Source: {questions[mi].source}</span>}
    </li>
  ));

  return <EnShell current="quiz">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
      <div className="container max-w-4xl py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Training · private mock-up</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Test yourself and practise</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">A starting quiz to spot what you already know, sourced explanations for every mistake, a role-play, then a second quiz with different questions to check what you learned. Patients and professionals have separate paths.</p>
      </div>
    </section>
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Alert className="mb-6 border-[#f0d9b5] bg-[#fdf6e9] text-[#6b4a1b]">
        <AlertTriangle className="h-5 w-5" />
        <AlertTitle>Mock-up in preparation, not a certificate</AlertTitle>
        <AlertDescription>No account, no identifying data: your result stays on this page and disappears when you leave it. A score is neither a professional certification nor consent: for a patient it is never used to push a decision; for a professional, practice is checked under supervision. Topics marked "verified content" rely on dated primary sources, although the design of the quizzes (choice and wording of the questions) has not yet been validated by a medical or legal expert; the other topics are examples to be validated.</AlertDescription>
      </Alert>
      <div className="mb-8 rounded-2xl border border-[#d8e7e1] bg-white p-5 shadow-sm">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#365f56]"><Hammer className="h-4 w-4" />What works here, what is still a mock-up</p>
        <p className="mt-2 text-sm leading-6 text-[#536d67]"><strong className="text-[#264b4c]">Works:</strong> starting quiz, explained and sourced corrections, role-play, different second quiz, summary of mistakes shown locally on the page (nothing is sent on this English page).</p>
        <p className="mt-1 text-sm leading-6 text-[#536d67]"><strong className="text-[#264b4c]">Still a mock-up:</strong> only two topics per profile (one of them an unvalidated example), no complete question banks per topic, no progress tracking between visits (deliberate, since it would require accounts or storage), no automatic adaptation of the path.</p>
      </div>

      {phase === "audience" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {audiences.map((a, i) => (
            <button key={a.id} onClick={() => { setAi(i); setPhase("topics"); }} className="rounded-2xl border border-[#d8e7e1] bg-white p-6 text-left shadow-sm transition hover:border-[#207666]">
              <a.icon className="h-6 w-6 text-[#207666]" />
              <h2 className="mt-3 font-serif text-xl font-bold text-[#11373d]">{a.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#536d67]">{a.intro}</p>
            </button>
          ))}
        </div>
      )}

      {phase === "topics" && (
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#11373d]">{audiences[ai].title}</h2>
          <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#d8e7e1] bg-white p-3 text-xs leading-5 text-[#536d67]">Nothing is sent from this page: your answers and score stay in your browser.</p>
          <div className="mt-4 grid gap-4">
            {audiences[ai].topics.map((t, tix) => (
              <div key={t.id} className="rounded-2xl border border-[#d8e7e1] bg-white p-6 text-left shadow-sm transition hover:border-[#207666]">
                <button onClick={() => startQuiz(ai, tix)} className="block w-full text-left">
                  <p className={`text-xs font-bold uppercase tracking-wide ${t.validated ? "text-[#207666]" : "text-[#b07a2a]"}`}>{t.validated ? "Verified content, dated sources" : "Example to be validated"}</p>
                  <h3 className="mt-2 font-serif text-lg font-bold text-[#11373d]">{t.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#536d67]">{t.note}</p>
                  <p className="mt-2 text-xs text-[#566a66]">Starting quiz ({t.questions.length} questions) + role-play{t.questionsB.length > 0 ? ` + second quiz (${t.questionsB.length} different questions)` : ""}</p>
                </button>
                <button onClick={() => startComposed(ai, tix)} className="mt-3 inline-block rounded-lg border border-[#b9d6ca] px-3 py-2 text-xs font-bold text-[#17645c] hover:bg-[#eef6f2]">New shuffled session: same questions from the bank, order and options shuffled; no question is generated automatically.</button>
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-4" onClick={() => setPhase("audience")}>Change profile</Button>
        </div>
      )}

      {phase === "quiz1" && topic && quizBlock("Step 1 · starting quiz", topic.questions)}

      {phase === "scenario" && topic && (
        <div className="rounded-2xl border border-[#d8e7e1] bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-[#365f56]">Step 2 · {scenario.title}</p>
          <p className="mt-3 text-sm leading-6 text-[#536d67]">{scenario.text}</p>
          <h2 className="mt-3 font-serif text-xl font-bold text-[#11373d]">{scenario.q}</h2>
          <div className="mt-4 grid gap-2">
            {scenario.options.map((opt, oi) => {
              const isPicked = scenarioPicked === oi;
              const isAnswer = scenario.answer === oi;
              const cls = scenarioPicked === null ? "border-[#d8e7e1] hover:border-[#207666]" : isAnswer ? "border-[#2f8f5b] bg-[#eef7f1]" : isPicked ? "border-[#c25b4e] bg-[#fdf0ee]" : "border-[#e2ebe7] opacity-70";
              return <button key={oi} onClick={() => pickScenario(oi)} className={`flex items-start gap-2 rounded-xl border p-4 text-left text-sm leading-6 text-[#264b4c] transition ${cls}`}>
                {scenarioPicked !== null && (isAnswer ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f5b]" /> : isPicked ? <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#c25b4e]" /> : null)}
                <span>{opt}</span>
              </button>;
            })}
          </div>
          {scenarioPicked !== null && (
            <div className="mt-4 rounded-xl bg-[#edf5f1] p-4 text-sm leading-6 text-[#264b4c]">
              <p><strong>{scenarioOk ? "Good analysis.  " : "To review. "}</strong>{scenario.explain}</p>
              <p className="mt-1 text-xs text-[#536d67]">Source: {scenario.source}</p>
              <Button className="mt-3 bg-[#0d2b36]" onClick={afterScenario}>{hasSecond ? "Go to the second quiz" : "See the summary"}</Button>
            </div>
          )}
        </div>
      )}

      {phase === "quiz2" && topic && quizBlock("Step 3 · second quiz, different questions", topic.questionsB)}

      {phase === "done" && topic && (
        <div className="rounded-2xl border border-[#d8e7e1] bg-white p-6 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#365f56]"><GraduationCap className="h-4 w-4" />Session summary</p>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#11373d]">
            Starting quiz: {score1} / {topic.questions.length}
            {hasSecond ? ` · second quiz: ${score2} / ${topic.questionsB.length}` : ""}
            {scenarioOk === true ? " · role-play passed" : scenarioOk === false ? " · role-play to review" : ""}
          </h2>
          {hasSecond && missed1.length > 0 && missed2.length === 0 && (
            <p className="mt-3 rounded-xl bg-[#eef7f1] p-4 text-sm leading-6 text-[#1e5c3a]">The points missed in the starting quiz were answered correctly in the second quiz: the explanations worked. Real understanding is always confirmed in conversation, not by a score.</p>
          )}
          {hasSecond && missed2.length > 0 && (
            <p className="mt-3 rounded-xl bg-[#fdf6e9] p-4 text-sm leading-6 text-[#6b4a1b]">Some difficulties remain in the second quiz: go over the explanations below, then redo the session.</p>
          )}
          {(missed1.length > 0 || missed2.length > 0) ? (
            <div className="mt-4">
              <p className="text-sm font-semibold text-[#264b4c]">Points to work on:</p>
              <ul className="mt-2 grid gap-3">
                {missedList(missed1, topic.questions)}
                {missedList(missed2, topic.questionsB)}
              </ul>
            </div>
          ) : <p className="mt-3 text-sm leading-6 text-[#536d67]">No mistakes. Real understanding is confirmed in conversation, not by a score.</p>}
          <p className="mt-4 text-xs leading-5 text-[#566a66]">Your summary is not saved and disappears when you leave the page. It is not a certification, a qualification or consent.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button className="bg-[#0d2b36]" onClick={() => startQuiz(ai, ti)}><RotateCcw className="mr-2 h-4 w-4" />Redo the session</Button>
            <Button variant="outline" onClick={() => setPhase("topics")}>Other topic</Button>
          </div>
        </div>
      )}

      <p className="mt-8 text-xs [overflow-wrap:anywhere] leading-5 text-[#566a66]">Ideas for later, not included: question banks per topic, new role-plays in each session, progress tracking (would require accounts or storage, with its own safeguards). See also:  <Link className="underline" href="/fr/consentement-cas">each consent case (in French)</Link>.</p>
    </section>
  </EnShell>;
}
