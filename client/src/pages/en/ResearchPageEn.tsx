import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { AlertTriangle, ArrowRight, BadgeCheck, BookOpenCheck, CalendarClock, Clock3, ExternalLink, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "wouter";

// English copy of the Scientific, statistical and regulatory watch page. Same sources, same URLs, same dates and statuses as the French page (shared/clinicalContent.ts); text translated word for word.
const currentDate = "16 August 2026";

type Src = { id: string; title: string; publisher: string; jurisdiction: string; url: string; status: "VERIFIED" | "NEEDS_REVIEW"; scope: string };
const S: Src[] = [
  { id: "ich-e6r3-principles", title: "ICH E6(R3), Principles & Annex 1", publisher: "ICH / EMA", url: "https://www.ema.europa.eu/en/ich-e6-good-clinical-practice-scientific-guideline", jurisdiction: "International / EU", status: "VERIFIED", scope: "Version currently applicable of the principles and of Annex 1 of ICH E6(R3), in force since 23 July 2025. Quality by design approach, critical-to-quality factors, proportionality and risk management." },
  { id: "ich-e6r3-consolidated", title: "ICH E6(R3), Consolidated Guideline", publisher: "ICH / EMA", url: "https://www.ema.europa.eu/en/ich-e6-good-clinical-practice-scientific-guideline", jurisdiction: "International / EU", status: "NEEDS_REVIEW", scope: "Consolidated version published in July 2026. Its entry into force is announced for 15 January 2027: it must therefore be distinguished from the version currently in effect." },
  { id: "ich-e6r3-annex2", title: "ICH E6(R3), Annex 2", publisher: "ICH / EMA", url: "https://www.ema.europa.eu/en/ich-e6-good-clinical-practice-scientific-guideline", jurisdiction: "International / EU", status: "NEEDS_REVIEW", scope: "Annex 2 covering in particular certain pragmatic and decentralised designs and the use of real-world data sources. Effective date announced for 15 January 2027." },
  { id: "spirit-2025", title: "SPIRIT 2025, randomised trial protocols", publisher: "SPIRIT / BMJ", url: "https://www.consort-spirit.org/published-statements", jurisdiction: "International", status: "VERIFIED", scope: "Updated methodological reference for writing and checking randomised trial protocols. Use as a preparation checklist, without turning it into a universal regulatory requirement." },
  { id: "consort-2025", title: "CONSORT 2025, reporting of randomised trials", publisher: "CONSORT / EQUATOR", url: "https://www.equator-network.org/reporting-guidelines/consort/", jurisdiction: "International", status: "VERIFIED", scope: "Reporting guideline for randomised trials. To be used to prepare reporting transparency, without confusing a publication guideline with a regulatory obligation." },
  { id: "ich-e9-r1", title: "ICH E9 / E9(R1), Statistical Principles & Estimands", publisher: "ICH / EMA", url: "https://www.ema.europa.eu/en/ich-e9-statistical-principles-clinical-trials-scientific-guideline", jurisdiction: "International / EU", status: "VERIFIED", scope: "Statistical principles for the design, conduct and analysis of trials, supplemented by E9(R1) on estimands and sensitivity analyses." },
  { id: "who-best-practices", title: "Guidance for best practices for clinical trials", publisher: "World Health Organization", url: "https://www.who.int/publications/i/item/9789240097711", jurisdiction: "International", status: "VERIFIED", scope: "Global framework for well-designed and well-implemented trials, with emphasis on quality, efficiency, equity, stakeholder participation and strengthening of research ecosystems." },
  { id: "eu-ctr-536-2014", title: "Regulation (EU) No 536/2014, Clinical Trials Regulation", publisher: "European Union / EUR-Lex", url: "https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32014R0536", jurisdiction: "European Union / EEA", status: "VERIFIED", scope: "European legal framework for clinical trials of medicinal products, with authorisation, scientific and ethical assessment and transparency obligations." },
  { id: "ema-ctis", title: "Clinical Trials Information System (CTIS)", publisher: "European Medicines Agency", url: "https://www.ema.europa.eu/en/human-regulatory-overview/research-development/clinical-trials-human-medicines/clinical-trials-information-system", jurisdiction: "European Union / EEA", status: "VERIFIED", scope: "Central portal and information system for trials under the CTR. New applications and information covered by the regulation go through CTIS." },
  { id: "ema-ctis-handbook", title: "CTIS Sponsor Handbook", publisher: "European Medicines Agency", url: "https://www.ema.europa.eu/en/human-regulatory-overview/research-development/clinical-trials-human-medicines/clinical-trials-information-system-ctis-training-support", jurisdiction: "European Union / EEA", status: "NEEDS_REVIEW", scope: "Operational reference for sponsors using CTIS; the EMA page indicates a last update of the handbook on 17 July 2026 and regular updates, check the current version before use." },
  { id: "cnil-mr001-2026", title: "MR-001, Health research with collection of consent", publisher: "CNIL", url: "https://www.cnil.fr/fr/methodologie-de-reference-mr-001-recherches-sante-avec-recueil-du-consentement", jurisdiction: "France", status: "VERIFIED", scope: "French reference methodology updated in 2026 for certain data processing in health research requiring the collection of consent. (Source page in French.)" },
  { id: "cnil-mr003-2026", title: "MR-003, Health research without collection of consent", publisher: "CNIL", url: "https://www.cnil.fr/fr/methodologies-de-reference-pour-les-recherches-en-sante-verifier-sa-conformite-aux-mr-001-et-mr-003", jurisdiction: "France", status: "VERIFIED", scope: "2026 CNIL resource presenting the MR-003 compliance grid and the verification logic before a declaration or an authorisation request. (Source page in French.)" },
];
const pick = (ids: string[]) => ids.map(id => S.find(s => s.id === id)!);
const lanes = [
  { title: "Currently applicable", tone: "border-[#b9ddce] bg-[#f0faf5]", icon: ShieldCheck, description: "References that the product can present as the current basis, subject to scope and jurisdiction.", items: pick(["ich-e6r3-principles", "ich-e9-r1", "spirit-2025", "consort-2025", "who-best-practices", "eu-ctr-536-2014", "ema-ctis", "ema-ctis-handbook", "cnil-mr001-2026", "cnil-mr003-2026"]) },
  { title: "To anticipate / effective date to monitor", tone: "border-[#ead8ad] bg-[#fffaf0]", icon: CalendarClock, description: "Documents already published but whose announced entry into force is at a later date.", items: pick(["ich-e6r3-consolidated", "ich-e6r3-annex2"]) },
];

export default function ResearchPageEn() {
  useEnglishMeta("watch", "Scientific, statistical and regulatory watch", "Reference layer separating currently applicable texts, upcoming documents and resources needing a jurisdiction review. Watch closed on 16 August 2026.");
  return (
    <EnShell current="watch">
      <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
        <div className="container py-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c9e0d6] bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1f6558]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> In-depth research
            </span>
            <span className="text-xs font-semibold text-[#4f6a65]">Watch closed on {currentDate}</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl font-bold leading-tight tracking-tight text-[#0d2b36]">Scientific, statistical and regulatory watch</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#526b67]">A reference layer that distinguishes currently applicable texts, upcoming documents and resources requiring a jurisdiction review. KAKÈLAB does not turn a source into an automatic decision.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/en/trial-design" className="inline-flex items-center gap-2 rounded-xl bg-[#0d2b36] px-5 py-3 text-sm font-bold text-white hover:bg-[#164451]">Design a trial <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/en/glossary" className="inline-flex items-center gap-2 rounded-xl border border-[#b9d7cd] bg-white px-5 py-3 text-sm font-bold text-[#1e4c4e] hover:bg-[#eff8f4]">See all resources</Link>
          </div>
        </div>
      </section>

      <section className="container py-10">
        <div className="grid gap-5 lg:grid-cols-2">
          {lanes.map(({ title, tone, icon: Icon, description, items }) => (
            <article key={title} className={`rounded-2xl border p-6 ${tone}`}>
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#1f6558]" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#173e43]">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#365f56]">{description}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">{items.map(source => <SourceCard key={source.id} source={source} />)}</div>
            </article>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1f6558]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#143c41]">Reading by jurisdiction</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#365f56]">The international basis can help structure a design, but local obligations remain decisive. For France, the site distinguishes in particular the CTR/CTIS and the 2026 CNIL reference methodologies. For Benin and other countries, no local rule is invented: the pathway must refer to the applicable authorities and texts before any conclusion.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl bg-[#f2f8f5] p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#3f635c]">International</p><p className="mt-1 font-bold text-[#173e43]">ICH + WHO</p><p className="mt-1 text-sm text-[#365f56]">Methodological and quality basis.</p></div>
            <div className="rounded-xl bg-[#f2f8f5] p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#3f635c]">European Union</p><p className="mt-1 font-bold text-[#173e43]">CTR + CTIS</p><p className="mt-1 text-sm text-[#365f56]">Framework for trials of medicinal products.</p></div>
            <div className="rounded-xl bg-[#f2f8f5] p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#3f635c]">France</p><p className="mt-1 font-bold text-[#173e43]">ANSM + CNIL</p><p className="mt-1 text-sm text-[#365f56]">Regulation and research data.</p></div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#ead8ad] bg-[#fffaf0] p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#8a5712]" aria-hidden="true" />
            <div>
              <h2 className="font-bold text-[#6f4b1b]">Rule of caution</h2>
              <p className="mt-2 text-sm leading-6 text-[#765d34]">A source can be official without applying to your study. Always check the health product, the type of study, the country, the effective date, the protocol version and the sponsor's procedures. Power calculations and consistency checks remain preparatory aids and must be reviewed by the appropriate expertise.</p>
            </div>
          </div>
        </section>
      </section>
    </EnShell>
  );
}

function SourceCard({ source }: { source: Src }) {
  const ok = source.status === "VERIFIED";
  return (
    <a href={source.url} target="_blank" rel="noreferrer" className="block rounded-xl border border-[#d8e7e1] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#9ecdbd] hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <BookOpenCheck className="h-4 w-4 shrink-0 text-[#1f6558]" aria-hidden="true" />
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"}`}>{ok ? <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> : <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />}{ok ? "Verified" : "To verify"}</span>
      </div>
      <h3 className="mt-3 font-bold leading-6 text-[#1a4245]">{source.title}</h3>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#4f6a65]">{source.publisher} · {source.jurisdiction}</p>
      <p className="mt-2 text-sm leading-6 text-[#546a65]">{source.scope}</p>
      <p className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#17695b]">Open the reference <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></p>
    </a>
  );
}
