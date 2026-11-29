import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ArrowUpRight, Building2, Flag, Globe2, Landmark, ScrollText, ShieldAlert } from "lucide-react";
import { Link } from "wouter";

// English copy of the Benin & West Africa page: each fact comes from the official pages cited. The French page is the reference.

const beninStructures = [
  {
    icon: ScrollText,
    name: "CNERS — National Ethics Committee for Health Research (Comité National d'Éthique pour la Recherche en Santé)",
    url: "https://ethique-sante.org/presentation/",
    urlLabel: "ethique-sante.org",
    facts: [
      "Created by Law No. 2010-40 of 8 December 2010 establishing the Code of Ethics and Conduct for health research in Benin.",
      "Reviews all health research protocols carried out on Beninese territory.",
      "Gives the Ministry of Health a reasoned ethics opinion, with a view to the issuance of the administrative authorisation.",
      "Supervises ongoing research and may issue a new opinion when needed.",
      "Has scientific evaluations conducted by two independent reviewers, with a template published on its site.",
      "Meets in ordinary session once per quarter, more often in practice according to its site.",
    ],
    contact: "contact@ethique-sante.org",
  },
  {
    icon: Landmark,
    name: "ABMed — Beninese Agency for Medicines and other Health Products (Agence béninoise du Médicament et des autres produits de Santé)",
    url: "https://abmed.bj/presentation",
    urlLabel: "abmed.bj",
    facts: [
      "Public establishment with legal personality and financial autonomy, under the supervision of the Ministry of Health.",
      "Created by Decree No. 2023-422 of 26 July 2023, succeeding the former DPMED, to coordinate national policy on medicines and health products.",
      "Includes a Directorate of Registrations and Clinical Trials (DHE); its site assigns it the registration of health products as well as clinical trials.",
      "Inspects pharmaceutical establishments and fights substandard or falsified medicines.",
    ],
    contact: "contact.abmed@gouv.bj",
    caveat: "The exact division of roles between ABMed and CNERS in the current trial authorisation chain is not demonstrated by these pages: the sequence of ethics opinion / authorisation must be confirmed in the texts in force before any prescriptive content.",
  },
  {
    icon: Building2,
    name: "FSS — Faculty of Health Sciences (UAC, Cotonou)",
    url: "https://www.fss-cotonou.com/presentation/",
    urlLabel: "fss-cotonou.com",
    facts: [
      "Medical studies in Benin since 1971; faculty created in 1977, with schools of pharmacy, physiotherapy and odonto-stomatology.",
      "Stated missions: university and continuing training of health personnel, promotion of medical research.",
    ],
    contact: "contact@fss-cotonou.com",
  },
];

const regionalStructures = [
  {
    icon: Globe2,
    name: "OOAS / WAHO — West African Health Organisation (Organisation Ouest-Africaine de la Santé)",
    url: "https://wahooas.org/web-ooas/about-us/who-we-are",
    urlLabel: "wahooas.org",
    facts: [
      "Specialised ECOWAS institution for health, created by Protocol A/P2/7/87 of 9 July 1987, headquartered in Bobo-Dioulasso (Burkina Faso).",
      "Political mandate to coordinate regional health interventions and to harmonise the policies of member states.",
    ],
    caveat: "Its institutional page mentions an assembly of fifteen health ministers: a figure that predates the withdrawal of Burkina Faso, Mali and Niger from ECOWAS, effective 29 January 2025 (ECOWAS communiqué). ECOWAS has had 12 states since then; whether or not the three Sahel states remain within WAHO's own statutory scope is not established by these sources and must be confirmed in its current texts.",
  },
  {
    icon: Flag,
    name: "Institut Pasteur de Dakar",
    url: "https://institutpasteurdakar.sn/",
    urlLabel: "institutpasteurdakar.sn",
    facts: [
      "Health research institution based in Dakar (Senegal), active on epidemics, diagnostics and scientific partnerships in West Africa.",
      "Developed with partners the first rapid diagnostic test for measles, usable without electricity, according to its site.",
    ],
  },
  {
    icon: Globe2,
    name: "EDCTP — European & Developing Countries Clinical Trials Partnership",
    url: "https://www.edctp.org/about-us/",
    urlLabel: "edctp.org",
    facts: [
      "Public-public partnership between European and sub-Saharan African countries, supported by the European Union.",
      "Mission: strengthen research capacity and accelerate the development of medical interventions against poverty-related infectious diseases, across all phases of clinical trials, with emphasis on phases II and III.",
      "Offices in The Hague (Netherlands) and Cape Town (South Africa).",
    ],
  },
];

function StructureCard({ structure }: { structure: { icon: any; name: string; url: string; urlLabel: string; facts: string[]; contact?: string; caveat?: string } }) {
  const Icon = structure.icon;
  return (
    <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f5ef] text-[#2c8271]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
        <div>
          <h3 className="font-serif text-xl font-bold leading-snug text-[#143c41]">{structure.name}</h3>
          <a href={structure.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#1c7566] hover:text-[#0d2b36]">
            {structure.urlLabel} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <ul className="mt-4 grid gap-2">
        {structure.facts.map(fact => <li key={fact.slice(0, 40)} className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">{fact}</li>)}
      </ul>
      {structure.contact ? <p className="mt-3 text-xs text-[#5e7671]">Public contact mentioned: {structure.contact}. A published address implies neither partnership nor availability.</p> : null}
      {structure.caveat ? (
        <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#f0e2c0] bg-[#fdf7ea] p-3 text-xs leading-5 text-[#6b4f1d]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {structure.caveat}
        </p>
      ) : null}
    </article>
  );
}

export default function WestAfricaPageEn() {
  useEnglishMeta("westafrica", "Benin & West Africa", "Verified regional landmarks for clinical research in Benin and West Africa: authorities, ethics, data protection and partnerships, with what is documented and what remains to be confirmed.");
  return <EnShell current="westafrica">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Verified regional landmarks</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Benin & West Africa</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">The structures that matter for clinical research in Benin and in the region, described from their official pages. Each box distinguishes what is documented from what remains to be confirmed: a stated mandate is not proof of a procedure in force.</p>
      </div>
    </section>
    <section className="container py-10">
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-[#0d2b36] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#b7e0cf]">Benin</span>
        <h2 className="font-serif text-2xl font-bold text-[#143c41]">Authorities and training</h2>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {beninStructures.map(structure => <StructureCard key={structure.name} structure={structure} />)}
      </div>
      <div className="mt-10 flex items-center gap-3">
        <span className="rounded-lg bg-[#0d2b36] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#b7e0cf]">Region</span>
        <h2 className="font-serif text-2xl font-bold text-[#143c41]">West Africa and partnerships</h2>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {regionalStructures.map(structure => <StructureCard key={structure.name} structure={structure} />)}
      </div>
      <div className="mt-10 flex items-center gap-3">
        <span className="rounded-lg bg-[#0d2b36] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#b7e0cf]">Patients</span>
        <h2 className="font-serif text-2xl font-bold text-[#143c41]">Explaining in the languages of Benin</h2>
      </div>
      <div className="mt-5">
        <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f5ef] text-[#2c8271]"><Flag className="h-5 w-5" aria-hidden="true" /></span>
            <div>
              <h3 className="font-serif text-xl font-bold leading-snug text-[#143c41]">J'aime Ma Langue — voice and translation in national languages</h3>
              <a href="https://www.jaimemalangue.bj/" target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#1c7566] hover:text-[#0d2b36]">jaimemalangue.bj <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </div>
          </div>
          <ul className="mt-4 grid gap-2">
            <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">Beninese public project for voice recognition, synthesis and translation of national languages, with health demonstrations and an open corpus.</li>
            <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">An accessibility lead for explaining research to a patient in the language they understand best; site and demos checked on 21 November 2026.</li>
          </ul>
          <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#f0e2c0] bg-[#fdf7ea] p-3 text-xs leading-5 text-[#6b4f1d]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            No automatic medical translation is validated: information and consent are conducted according to the study's approved process, with competent people. Audio helps understanding; it never replaces the study's own consent.
          </p>
          <Link href="/fr/consentement-audio" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">Listen to the site's audio explanation prototype (in French) <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </article>
        <p className="mt-6 rounded-xl border border-[#dbe8e3] bg-[#f7fbf9] p-4 text-sm leading-6 text-[#46605b]">The French / Fongbe term box (fifteen terms to explain to a participant) is available in French only: <Link href="/fr/afrique-ouest" className="font-bold text-[#1c7566] underline">open the French page</Link>.</p>
      </div>
      <aside className="mt-10 rounded-2xl bg-[#0d2b36] p-7 text-white">
        <h2 className="font-serif text-2xl font-bold">Before citing a structure</h2>
        <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#c9ded7]">
          <li>· Check the text in force, not only the presentation page: laws, decrees and orders take precedence.</li>
          <li>· Confirm the exact sequence of authorisations in the current texts before describing a procedure.</li>
          <li>· Do not infer a partnership, availability or a reply from a published address or form.</li>
          <li>· Date each consultation: these pages were checked on 23 November 2026.</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold">
          <Link href="/en/sources" className="inline-flex items-center gap-2 text-[#a9dac6] hover:text-white">See the site's sources <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/fr/consentement-cas" className="inline-flex items-center gap-2 text-[#a9dac6] hover:text-white">See consent in Benin, case by case (in French) <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </aside>
    </section>

    <section className="border-t border-[#dce9e4] bg-white" aria-labelledby="wa-dossier-title">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Ethics and data file · official pages consulted on 25 November 2026</p>
        <h2 id="wa-dossier-title" className="mt-2 font-serif text-3xl font-bold text-[#143c41]">What the official pages say about submitting a file</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4d6661]">Two procedures intersect when health research processes personal data: the CNERS ethics opinion and, for personal data, the APDP protection authority. This is what their pages publish. It is not a complete procedure: the texts in force and the secretariats remain the reference.</p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
            <h3 className="font-serif text-xl font-bold leading-snug text-[#143c41]">CNERS: submitting a protocol</h3>
            <a href="https://ethique-sante.org/soumission/" target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#1c7566] hover:text-[#0d2b36]">ethique-sante.org/soumission <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            <ul className="mt-4 grid gap-2">
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">CNERS checks that the documents are complete and that scientific quality is demonstrated; otherwise it may set up an ad hoc scientific committee.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">Submission is made through the CNERS online platform, after creating an account.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">A file is said to be complete if it has been validated by one or more scientific experts, corrected by the researcher with a certificate of correction, and if all its documents are available before the stated date.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">Published documents: applicant sheet with list of documents, scientific aspects taken into account, self-assessment grids for the information note and the consent form, CV template, re-approval sheet or progress report.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">Quorum of half plus one, with diversity of profiles and gender; decisions by simple majority, expressed as a favourable or unfavourable opinion.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">CNERS states on its submission page that its ethics opinion is directly enforceable, except in the case provided for in Article 36 of the law. What this article covers is not detailed on the page: to be read in the text of the law before any conclusion.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">A notice published on the CNERS home page asks for any application to be submitted at least three months before the planned start date. The notice is dated 2021: confirm that it is still applied.</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
            <h3 className="font-serif text-xl font-bold leading-snug text-[#143c41]">APDP: personal data</h3>
            <a href="https://apiprod.apdp.bj/storage/f330ebafae74b1ab250a44db1848c632/LISTE.PIECES-A-JOINDRE_FORMULAIRE-UNIQUE.pdf" target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#1c7566] hover:text-[#0d2b36]">apdp.bj, list of documents for the single form <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            <ul className="mt-4 grid gap-2">
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">The framework is the Digital Code (Law No. 2017-20 of 20 April 2018 according to APDP materials). The government texts page gives 28 April 2018 and specifies that only the texts of the Official Gazette are authoritative: the exact date is to be confirmed in the Official Gazette.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">The APDP single form asks, depending on the case, for a draft of the information given to individuals, proof of security measures, the technical sheet of the software, a model of proof of consent and a signed confidentiality undertaking.</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">Further documents are added where there are subcontractors (confidentiality contract) or a transfer of data abroad (standard contractual clauses of the APDP).</li>
              <li className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">The list also mentions documents specific to health research; read it in full in the official document.</li>
            </ul>
            <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#f0e2c0] bg-[#fdf7ea] p-3 text-xs leading-5 text-[#6b4f1d]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              These documents are published pages and forms, not legal texts. They may change, and nothing here says in which order to submit to CNERS and APDP: to be confirmed with both bodies.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section className="border-t border-[#dce9e4] bg-[#f7faf8]" aria-labelledby="wa-checklist-title">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">In practice</p>
        <h2 id="wa-checklist-title" className="mt-2 font-serif text-3xl font-bold text-[#143c41]">Before starting a project: five concrete checks</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#4d6661]">Beyond the structures to know, here are the checks that avoid false starts. This list is not an official procedure: each point is confirmed in the texts in force of the country concerned and with the structures themselves.</p>
        <ol className="mt-6 grid gap-3 lg:grid-cols-2">
          <li className="rounded-2xl border border-[#e2ece7] bg-white p-5">
            <p className="font-bold text-[#173f43]"><span className="mr-2 text-xs font-black uppercase tracking-wider text-[#6a8580]">1</span>The competent ethics committee</p>
            <p className="mt-2 text-sm leading-6 text-[#4d6661]">Identify which committee is competent for your type of project and your study site, then check in the text in force that it is indeed the body to apply to. In Benin, CNERS — created by Law No. 2010-40 of 8 December 2010 — states on its official site that it reviews all health research protocols carried out on the territory and gives the ethics opinion to the Ministry of Health; the exact referral for your project is confirmed in the texts.</p>
          </li>
          <li className="rounded-2xl border border-[#e2ece7] bg-white p-5">
            <p className="font-bold text-[#173f43]"><span className="mr-2 text-xs font-black uppercase tracking-wider text-[#6a8580]">2</span>The regulatory authorisation</p>
            <p className="mt-2 text-sm leading-6 text-[#4d6661]">Determine whether your project requires an authorisation from a national authority and which one. Do not infer the procedure from another country or from a European framework: requirements do not carry over by themselves.</p>
          </li>
          <li className="rounded-2xl border border-[#e2ece7] bg-white p-5">
            <p className="font-bold text-[#173f43]"><span className="mr-2 text-xs font-black uppercase tracking-wider text-[#6a8580]">3</span>Protocol registration</p>
            <p className="mt-2 text-sm leading-6 text-[#4d6661]">If your project is a trial — it prospectively assigns participants to a health-related intervention to evaluate its effects — plan for registration in a recognised public registry (WHO/ICTRP primary registry or ClinicalTrials.gov) no later than the consent of the first participant: ICMJE journals require it. For studies without an intervention decided by the researcher, ICMJE encourages registration without requiring it; check the rules that apply to your project.</p>
          </li>
          <li className="rounded-2xl border border-[#e2ece7] bg-white p-5">
            <p className="font-bold text-[#173f43]"><span className="mr-2 text-xs font-black uppercase tracking-wider text-[#6a8580]">4</span>Data protection</p>
            <p className="mt-2 text-sm leading-6 text-[#4d6661]">Identify the rules that apply to the country and to the body hosting the data: who is the data controller, where the data reside, which authorisations or declarations are required.</p>
          </li>
          <li className="rounded-2xl border border-[#e2ece7] bg-white p-5 lg:col-span-2">
            <p className="font-bold text-[#173f43]"><span className="mr-2 text-xs font-black uppercase tracking-wider text-[#6a8580]">5</span>A realistic timeline</p>
            <p className="mt-2 text-sm leading-6 text-[#4d6661]">Build the timeline from the delays actually observed: ask teams that have recently submitted about their review times, allow for document back-and-forth, and never promise a start date before the authorisations.</p>
          </li>
        </ol>
      </div>
    </section>
  </EnShell>;
}
