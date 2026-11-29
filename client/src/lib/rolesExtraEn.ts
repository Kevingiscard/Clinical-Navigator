// Complementary clinical research professions (English copy).
// Writing rule: each profile says only what an official text that was read allows, (subject of the text),
// then marks everything else "to confirm". Exact titles and scope vary between organisations.
// Sources consulted on 25 November 2026. No profile is regulatory advice.

export type Ref = { label: string; url: string };
export type ExtraRole = { id: string; pole: string; name: string; focus: string; refs: Ref[]; confirm: string };

export const poles = [
  { id: "p1", name: "Safety and vigilance" },
  { id: "p2", name: "Biometrics and data" },
  { id: "p3", name: "Operations" },
  { id: "p4", name: "Pharmacy and logistics" },
  { id: "p5", name: "Epidemiology and access" },
  { id: "p6", name: "Leadership and partners" },
];

const E2A: Ref = { label: "ICH E2A, clinical safety data management (EMA)", url: "https://www.ema.europa.eu/en/scientific-guidelines/ich-e2a-clinical-safety-data-management-definitions-standards-expedited-reporting" };
const E2B: Ref = { label: "ICH E2B(R3), electronic transmission of case reports (EMA)", url: "https://www.ema.europa.eu/en/scientific-guidelines/ich-e2b-r3-electronic-transmission-individual-case-safety-reports-icsrs-data-elements-message-specification-implementation-guide" };
const GVP: Ref = { label: "Good pharmacovigilance practices, GVP (EMA)", url: "https://www.ema.europa.eu/en/human-regulatory-overview/post-authorisation/pharmacovigilance-post-authorisation/good-pharmacovigilance-practices-gvp" };
const E6: Ref = { label: "ICH E6(R3), good clinical practice (final text)", url: "https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106_ErrorCorrections_2025_1024.pdf" };
const MDR: Ref = { label: "Regulation (EU) 2017/745 on medical devices (EUR-Lex)", url: "https://eur-lex.europa.eu/legal-content/ENG/ALL/?uri=CELEX%3A32017R0745" };
const MDCG: Ref = { label: "MDCG 2020-10/1, safety reporting in clinical investigations", url: "https://health.ec.europa.eu/system/files/2022-11/md_mdcg_2020-10-1_guidance_safety_reporting_en.pdf" };
const ISO: Ref = { label: "ISO 14155:2026, clinical investigation of medical devices", url: "https://www.iso.org/standard/14155" };
const E9: Ref = { label: "ICH E9, statistical principles (EMA)", url: "https://www.ema.europa.eu/en/scientific-guidelines/ich-e9-statistical-principles-clinical-trials" };
const E9R1: Ref = { label: "ICH E9(R1), addendum on estimands", url: "https://database.ich.org/sites/default/files/E9-R1_Step4_Guideline_2019_1203.pdf" };
const SDTM: Ref = { label: "CDISC, SDTM standard", url: "https://www.cdisc.org/standards/foundational/sdtm" };
const ADAM: Ref = { label: "CDISC, ADaM standard", url: "https://www.cdisc.org/standards/foundational/adam" };
const CDASH: Ref = { label: "CDISC, SDTM and CDASH: why you need both", url: "https://www.cdisc.org/kb/articles/sdtm-and-cdash-why-you-need-both" };
const MEDDRA: Ref = { label: "MedDRA (ICH)", url: "https://www.ich.org/page/meddra" };
const COMP: Ref = { label: "Compassionate use (EMA)", url: "https://www.ema.europa.eu/en/human-regulatory-overview/research-development/compassionate-use" };
const EARLY: Ref = { label: "Support for early access (EMA)", url: "https://www.ema.europa.eu/en/human-regulatory-overview/support-early-access" };
const DARWIN: Ref = { label: "DARWIN EU, real-world data analysis network (EMA)", url: "https://www.ema.europa.eu/en/about-us/how-we-work/data-regulation-big-data-other-sources/real-world-evidence/data-analysis-real-world-interrogation-network-darwin-eu" };

const NOSRC = "No official source was read for this profession: all content is to be confirmed.";

export const extraRoles: ExtraRole[] = [
  { id: "charge-pv", pole: "p1", name: "Pharmacovigilance officer", focus: "Works on managing safety cases: event definitions, expedited reporting, electronic case transmission, MedDRA terminology.", refs: [E2A, E2B, MEDDRA, GVP], confirm: "To confirm: the exact deadlines and workflow depending on the country, the sponsor and the type of study." },
  { id: "medecin-pv", pole: "p1", name: "Pharmacovigilance physician", focus: "Medically assesses safety events. The reference framework is the same as for the pharmacovigilance officer.", refs: [E2A, GVP], confirm: "To confirm: the split of tasks between physician and pharmacovigilance officer varies between organisations; no text read sets it." },
  { id: "materiovigilant", pole: "p1", name: "Materiovigilance officer (medical devices)", focus: "Concerns safety reporting in clinical investigations of medical devices, under the European medical devices regulation and its guidance.", refs: [MDR, MDCG, ISO], confirm: "To confirm: applicability outside the European Union, including Benin, and precise deadlines (not recorded here)." },
  { id: "medecin-moniteur", pole: "p1", name: "Medical monitor", focus: "Involved in the medical assessment of participant safety. ICH E6(R3) covers safety assessment and reporting by the sponsor.", refs: [E6, E2A], confirm: "To confirm: the title \"medical monitor\" is not defined in the texts read; its scope depends on the sponsor." },
  { id: "msl", pole: "p1", name: "Medical Science Liaison", focus: "A role of scientific exchange with healthcare professionals.", refs: [], confirm: NOSRC },
  { id: "biostatisticien", pole: "p2", name: "Biostatisticien", focus: "Takes part in the design, conduct, analysis and evaluation of trials (ICH E9). The E9(R1) addendum frames estimands and sensitivity analyses.", refs: [E9, E9R1], confirm: "To confirm: tools and software used (not covered by the texts read)." },
  { id: "programmeur-cdisc", pole: "p2", name: "CDISC statistical programmer", focus: "Formats data with CDISC standards: SDTM for study data, ADaM for analysis datasets and their traceability.", refs: [SDTM, ADAM], confirm: "To confirm: versions required by each authority, programming languages." },
  { id: "concepteur-ecrf", pole: "p2", name: "eCRF / EDC designer", focus: "Designs the electronic case report form. CDASH frames data collection, linked to SDTM. ICH E6(R3) covers computerised systems (section 4.3).", refs: [CDASH, E6], confirm: "To confirm: EDC validation requirements according to the local authority." },
  { id: "bioinfo", pole: "p2", name: "Biomarker bioinformatician", focus: "Analyses biomarker data.", refs: [], confirm: NOSRC },
  { id: "cta-etmf", pole: "p3", name: "Clinical Trial Assistant / eTMF", focus: "Keeps the trial file. ICH E6(R3) has an Appendix C on essential records and their management.", refs: [E6], confirm: "To confirm: exact list of documents required locally, and rules specific to an eTMF." },
  { id: "faisabilite", pole: "p3", name: "Feasibility and site selection", focus: "ICH E6(R3) has a section on investigator selection (3.7) and on resources (3.2).", refs: [E6], confirm: "To confirm: feasibility methods and criteria used in practice." },
  { id: "contrats-budgets", pole: "p3", name: "Contracts and budgets", focus: "ICH E6(R3) covers financing (3.5) and agreements (3.6) between the sponsor, the investigator and service providers.", refs: [E6], confirm: "To confirm: contract templates and remuneration rules at national level." },
  { id: "infirmier-recherche", pole: "p3", name: "Clinical research nurse", focus: "Works with the investigator. ICH E6(R3) section 2 covers consent, care, safety and the investigator's records.", refs: [E6], confirm: "To confirm: what can be delegated to a nurse, according to the country's law and the study delegation." },
  { id: "rbqm", pole: "p3", name: "Central monitor / RBQM", focus: "ICH E6(R3) covers quality management (3.10) and quality control (3.11), with a risk-based approach.", refs: [E6], confirm: "To confirm: the term \"central monitor\" and remote monitoring methods are not defined in the part read." },
  { id: "pharmacien-essais", pole: "p4", name: "Clinical trial pharmacist", focus: "ICH E6(R3) covers management of the investigational product at the investigator site (2.10) and on the sponsor side (3.15).", refs: [E6], confirm: "To confirm: national pharmaceutical rules and the exact role of the pharmacist at each site." },
  { id: "clinical-supply", pole: "p4", name: "Clinical supply", focus: "ICH E6(R3) has a section on supply and handling of investigational products (3.15.3).", refs: [E6], confirm: "To confirm: cold chain, import and labelling depending on the country." },
  { id: "biobanque", pole: "p4", name: "Sample coordinator / biobank", focus: "Manages the biological samples of a study.", refs: [], confirm: NOSRC },
  { id: "epidemio-rwe", pole: "p5", name: "RWE epidemiologist", focus: "Works on real-world data. The EMA describes DARWIN EU as a network that produces data on the use, safety and effectiveness of medicines.", refs: [DARWIN], confirm: "To confirm: analysis methods and data sources usable in West Africa." },
  { id: "acces-precoce", pole: "p5", name: "Early access and compassionate use", focus: "The EMA describes compassionate use as an option that allows an unauthorised medicine to be used under strict conditions.", refs: [COMP, EARLY], confirm: "To confirm: everything concerning Benin and France (national authorities and procedures not read)." },
  { id: "heor", pole: "p5", name: "HEOR / market access", focus: "Economic evaluation and market access.", refs: [], confirm: NOSRC },
  { id: "dir-ops", pole: "p6", name: "Director of clinical operations", focus: "ICH E6(R3) places trial oversight and quality management under the sponsor's responsibility (3.9 and 3.10).", refs: [E6], confirm: "To confirm: internal organisation, who is accountable for what in each organisation." },
  { id: "cro", pole: "p6", name: "Outsourcing / CRO", focus: "ICH E6(R3) covers the allocation of activities (3.3), agreements (3.6) and oversight (3.9) when the sponsor entrusts tasks to a service provider.", refs: [E6], confirm: "To confirm: outsourcing model, beyond the ICH principles." },
  { id: "engagement-patient", pole: "p6", name: "Patient engagement and diversity", focus: "ICH E6(R3) talks about involving interested parties in designing the quality of a trial.", refs: [E6], confirm: "To confirm: patient engagement methods and diversity requirements; not covered by the part read." },
];
