import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";

// English copy of the glossary part of the resources page. Definitions are short teaching definitions and
// say nothing normative. The role filter is a reading aid, as in the French page. The resource catalogue and
// the initial sources list of the French page are not translated yet.
const roleFilters = [
  { id: "investigateur", label: "Investigator" },
  { id: "arc", label: "CRA" },
  { id: "chef-projet", label: "Project lead" },
  { id: "data-manager", label: "Data manager" },
  { id: "formateur", label: "Trainer" },
  { id: "apprenant", label: "Learner" },
  { id: "benin", label: "Team in Benin" },
  { id: "admin", label: "Site administrator" },
];

const glossary: { term: string; definition: string; roles: string[] }[] = [
  {"term": "AE", "definition": "Adverse event reported or observed during a study; how it is classified depends on the applicable context.", "roles": ["investigateur", "arc", "apprenant", "benin"]},
  {"term": "SAE", "definition": "Serious adverse event: the classification and the reporting channels must be confirmed by the applicable procedures.", "roles": ["investigateur", "arc", "apprenant", "benin"]},
  {"term": "SUSAR", "definition": "Pharmacovigilance term whose application needs specialist assessment and the relevant rules.", "roles": ["investigateur", "arc", "chef-projet", "apprenant"]},
  {"term": "ARC (French term for CRA)", "definition": "French term for a clinical research associate; the scope of their activities depends on their organisation and delegation.", "roles": ["arc", "chef-projet", "apprenant"]},
  {"term": "CRA", "definition": "Clinical Research Associate; often used as the equivalent of the French ARC.", "roles": ["arc", "chef-projet", "apprenant"]},
  {"term": "CRC", "definition": "Clinical Research Coordinator; operational coordination of the site according to the assigned role.", "roles": ["investigateur", "arc", "apprenant", "benin"]},
  {"term": "TEC (French term)", "definition": "French term for a clinical study technician.", "roles": ["arc", "chef-projet", "apprenant"]},
  {"term": "GCP", "definition": "Good clinical practice: the ethical, scientific and quality framework for trials involving human participants.", "roles": ["investigateur", "arc", "chef-projet", "data-manager", "formateur", "apprenant", "benin", "admin"]},
  {"term": "CAPA", "definition": "Corrective and preventive action resulting from a root cause analysis and an effectiveness follow-up.", "roles": ["investigateur", "arc", "chef-projet", "formateur"]},
  {"term": "CRF", "definition": "Case Report Form, the medium for collecting the data planned by the protocol.", "roles": ["investigateur", "arc", "data-manager", "apprenant"]},
  {"term": "eCRF", "definition": "Electronic CRF; corrections must preserve an audit trail.", "roles": ["investigateur", "arc", "data-manager"]},
  {"term": "DCF", "definition": "Data Clarification Form, or data clarification request.", "roles": ["arc", "data-manager"]},
  {"term": "IWRS", "definition": "Interactive web response system used in some studies, notably for randomisation and product supply.", "roles": ["chef-projet", "data-manager"]},
  {"term": "IVRS", "definition": "Interactive voice response system used in some studies.", "roles": ["chef-projet", "data-manager"]},
  {"term": "SDV", "definition": "Source Data Verification, checking data against their source.", "roles": ["arc", "data-manager", "apprenant"]},
  {"term": "SDR", "definition": "Source Data Review, review of source data.", "roles": ["arc", "apprenant"]},
  {"term": "RBM", "definition": "Risk-Based Monitoring, a monitoring approach based on risks.", "roles": ["arc", "chef-projet", "data-manager"]},
  {"term": "QTL", "definition": "Quality Tolerance Limit, a limit defined to monitor quality factors.", "roles": ["chef-projet", "data-manager"]},
  {"term": "IRB", "definition": "Institutional Review Board, an ethics review committee in some contexts.", "roles": ["investigateur", "chef-projet", "benin", "apprenant"]},
  {"term": "IEC", "definition": "Independent Ethics Committee.", "roles": ["investigateur", "chef-projet", "benin", "apprenant"]},
  {"term": "SOP", "definition": "Standard Operating Procedure.", "roles": ["investigateur", "arc", "chef-projet", "formateur", "admin"]},
  {"term": "Sponsor", "definition": "Entity that assumes the regulatory and governance responsibilities assigned to it.", "roles": ["investigateur", "arc", "chef-projet", "apprenant", "benin"]},
  {"term": "Investigator", "definition": "Professional responsible for the conduct of the trial at the site, according to the applicable rules.", "roles": ["investigateur", "arc", "apprenant", "benin"]},
  {"term": "Monitoring", "definition": "Oversight activity of the trial following a defined and proportionate approach.", "roles": ["investigateur", "arc", "chef-projet", "apprenant"]},
  {"term": "Audit", "definition": "Independent and systematic examination of the activities and documents related to the trial.", "roles": ["investigateur", "arc", "chef-projet", "admin"]},
  {"term": "Inspection", "definition": "Official examination conducted by a competent authority or an authorised body.", "roles": ["investigateur", "arc", "chef-projet", "benin"]},
  {"term": "Deviation", "definition": "Departure from the protocol or from a procedure; the applicable definition and classification must be checked.", "roles": ["investigateur", "arc", "chef-projet", "formateur", "apprenant"]},
  {"term": "Randomisation", "definition": "Allocation following a predefined method to limit certain biases.", "roles": ["investigateur", "data-manager", "apprenant"]},
  {"term": "Blinding", "definition": "Arrangement intended to limit knowledge of an allocation or of information that could introduce bias.", "roles": ["investigateur", "data-manager", "apprenant"]},
  {"term": "Washout", "definition": "Elimination period, or period without intervention, provided for in some crossover trials.", "roles": ["investigateur", "apprenant"]},
  {"term": "Endpoint", "definition": "Outcome measure used to answer an objective of the study.", "roles": ["chef-projet", "data-manager", "apprenant"]},
  {"term": "Screening", "definition": "Verification steps before inclusion.", "roles": ["investigateur", "arc", "apprenant"]},
  {"term": "Inclusion", "definition": "Entry of a participant into the study according to the applicable criteria and procedures.", "roles": ["investigateur", "arc", "chef-projet", "apprenant", "benin"]},
  {"term": "Follow-up", "definition": "Following up participants or actions after a given step.", "roles": ["investigateur", "arc", "apprenant"]},
  {"term": "Data lock", "definition": "Controlled finalisation of the database before certain analyses; the procedure varies depending on the study.", "roles": ["data-manager", "chef-projet"]},
  {"term": "Audit trail", "definition": "Traceability of the creations, modifications and operations on a data point or a system.", "roles": ["arc", "data-manager", "admin"]},
  {"term": "Amendment", "definition": "Formalised modification of a protocol or study document.", "roles": ["investigateur", "arc", "chef-projet", "benin"]},
  {"term": "Version", "definition": "Identified and dated state of a document or content.", "roles": ["arc", "chef-projet", "data-manager", "admin"]},
  {"term": "Reconciliation", "definition": "Controlled comparison of sources or datasets to resolve discrepancies.", "roles": ["data-manager", "arc"]},
  {"term": "Accountability", "definition": "Traceability and reconciliation of investigational products according to the applicable procedure.", "roles": ["investigateur", "arc"]},
  {"term": "Excursion", "definition": "Departure from a specified storage or transport condition.", "roles": ["investigateur", "arc"]},
  {"term": "Cluster", "definition": "Group, site or unit that can be the unit of allocation in a cluster trial.", "roles": ["chef-projet", "data-manager", "apprenant"]},
  {"term": "Stepped-wedge", "definition": "Design in which clusters switch condition progressively following a predefined schedule.", "roles": ["chef-projet", "data-manager", "apprenant"]},
  {"term": "Master protocol", "definition": "Master framework that can organise several sub-studies or cohorts under a common governance.", "roles": ["chef-projet", "apprenant"]},
  {"term": "Basket trial", "definition": "Design that generally groups several cohorts around a shared characteristic.", "roles": ["chef-projet", "apprenant"]},
  {"term": "Umbrella trial", "definition": "Design covering several interventions or sub-studies within a defined population or disease.", "roles": ["chef-projet", "apprenant"]},
  {"term": "Platform trial", "definition": "Trial infrastructure that can add or remove interventions following a defined governance.", "roles": ["chef-projet", "apprenant"]},
  {"term": "Pseudonymisation", "definition": "Processing that reduces the direct link with an identity, without necessarily being equivalent to anonymisation.", "roles": ["data-manager", "admin", "benin", "chef-projet"]},
  {"term": "Data minimisation", "definition": "Principle of collecting only the information needed for a defined purpose.", "roles": ["data-manager", "admin", "benin", "chef-projet"]},
  {"term": "Jurisdiction", "definition": "Territorial and regulatory framework to be confirmed before any normative conclusion.", "roles": ["chef-projet", "benin", "admin", "investigateur"]},
];

export default function GlossaryPageEn() {
  useEnglishMeta("glossary", "Glossary of clinical research", "A short glossary of clinical research terms (AE, SAE, CRA, GCP, CAPA, eCRF, randomisation, audit trail and more), with a reading filter by role. Teaching definitions only, nothing normative.");
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const terms = useMemo(() => glossary.filter(e => (!role || e.roles.includes(role)) && `${e.term} ${e.definition}`.toLowerCase().includes(query.toLowerCase())), [query, role]);
  const chip = (on: boolean) => "rounded-full border px-3 py-1 text-sm " + (on ? "bg-[#0d2b36] text-white border-[#0d2b36]" : "bg-white border-[#bcd0cb]");
  return <EnShell current="glossary">
    <section className="border-b border-[#d8e7e1] bg-[#eef6f2]"><div className="container max-w-5xl py-10"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#365f56]">References and learning</p><h1 className="mt-2 text-3xl font-black text-[#0d2b36] md:text-4xl">Glossary</h1><p className="mt-3 max-w-3xl text-base leading-7 text-[#3f5753]">Short teaching definitions of common clinical research terms. They are never a rule that applies: the protocol, your organisation's procedures and the texts in force take precedence. The resource catalogue and the source list are available in French only for now (<Link href="/fr/ressources" className="font-bold text-[#1c7566] underline">open the French page</Link>).</p></div></section>
    <section className="container max-w-5xl py-8">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-black text-[#0d2b36]">Terms</h2><p className="text-sm text-[#4d6661]">Teaching and concise definitions.</p></div><span className="text-sm font-bold text-[#365f56]">{terms.length} terms</span></div>
      <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#bcd0cb] bg-white px-3"><Search className="h-4 w-4 text-[#536d67]" aria-hidden="true" /><input type="search" className="h-11 w-full bg-transparent text-sm outline-none" aria-label="Search the glossary" value={query} onChange={e => setQuery(e.target.value)} placeholder="Estimand, protocol, audit, CAPA..." /></div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter the glossary by role">
        <button type="button" aria-pressed={role === ""} onClick={() => setRole("")} className={chip(role === "")}>All</button>
        {roleFilters.map(f => <button key={f.id} type="button" aria-pressed={role === f.id} onClick={() => setRole(f.id)} className={chip(role === f.id)}>{f.label}</button>)}
      </div>
      <p className="mt-3 text-sm text-[#4d6661]">The filter is a reading aid: it shows where a term is most often useful, not who must know it.</p>
      <dl className="mt-5 grid gap-3 md:grid-cols-2">{terms.map(e => <div key={e.term} className="rounded-xl border border-[#d8e7e1] bg-white p-4"><dt className="font-black text-[#0d2b36]">{e.term}</dt><dd className="mt-1 text-sm leading-6 text-[#3f5753]">{e.definition}</dd></div>)}</dl>
      {terms.length === 0 && <p className="mt-4 text-sm text-[#4d6661]">No term matches.</p>}
    </section>
  </EnShell>;
}
