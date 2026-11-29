// English version of the entry pages. Faithful translation of the French pages; nothing is added that the French pages do not say.
export type EnPage = { eyebrow: string; title: string; intro: string; sections: Array<{ title: string; text: string }>; description: string };

export const enInfo: Record<string, EnPage> = {
  status: { eyebrow: "Transparency", title: "Status and versions", description: "Current version of KAKÈLAB and a dated list of published changes.", intro: "Current version: 0.1, prepared on 21 November 2026. This page lists the published changes, with their date.", sections: [
    { title: "What the statuses mean", text: "\"Verified\": the content was checked against its source on the date shown. \"To verify\": the content has not been checked yet, read it with care. A status does not replace an analysis of whether the content applies to your study." },
    { title: "29 November 2026", text: "The site is published under the name KAKÈLAB at https://labkake-africa.pages.dev. Each page has its own title, description and canonical address. Menus no longer show inactive pages. Statuses are shown with a legend. The workshop forms have accessible labels. The content is released under the CC BY 4.0 licence. The hosting provider named in the privacy page and the legal notice was corrected: the site is hosted on Cloudflare Pages. The entry pages are available in English." },
    { title: "21 November 2026", text: "Version 0.1: first prepared version of the educational content." },
    { title: "Report an error", text: "Each page offers \"Report an error on this page\". Accepted corrections are added to this list with their date." } ] },
  method: { eyebrow: "Transparency", title: "Editorial method", description: "How KAKÈLAB content is written, sourced and corrected.", intro: "How KAKÈLAB content is written, sourced and corrected.", sections: [
    { title: "Sources", text: "Critical content relies first on primary sources: ICH texts, WHO, national authorities, ethics committees. Each reference states, when possible, the version, the date and the section. See also the page \"How sources are selected\"." },
    { title: "What is not confirmed", text: "Information that could not be checked against its source is marked \"To verify\" or \"not confirmed\". The site does not invent sources, figures or legal texts." },
    { title: "Updates", text: "No update frequency is promised. Each piece of content carries its date, and the page \"Status and versions\" lists the changes." },
    { title: "Corrections", text: "Any error can be reported from the page concerned. A correction is checked against its source before publication, then dated in the change log." },
    { title: "Limits", text: "KAKÈLAB is a tool that supports reflection. It gives no individual medical advice and no regulatory authorisation, and it contains no patient data." } ] },
  cite: { eyebrow: "Transparency", title: "How to cite KAKÈLAB", description: "Suggested citation, licence and permanent identifier for KAKÈLAB.", intro: "To cite the site in a document, give the version and the date you consulted it.", sections: [
    { title: "Suggested citation", text: "HOUNSINOU GK. KAKÈLAB: landmarks and method in clinical research [website]. Version 0.1. https://labkake-africa.pages.dev/. Accessed [date of consultation]." },
    { title: "Licence", text: "KAKÈLAB content is released under the Creative Commons Attribution 4.0 International licence (CC BY 4.0): you may reuse and adapt it by crediting the author and the source, and by indicating changes. Licence text: https://creativecommons.org/licenses/by/4.0/deed.en" },
    { title: "Permanent identifier", text: "KAKÈLAB does not have a DOI yet. This page will be updated if a DOI is assigned." },
    { title: "Citing a specific page", text: "For a given page, add its full address and the date you consulted it. If the page shows a date or a status, include them." } ] },
  sources: { eyebrow: "Transparency", title: "How sources are selected", description: "How KAKÈLAB selects sources and shows their status.", intro: "KAKÈLAB favours primary sources and makes their status visible. An official source does not replace an analysis of whether it applies to the study and its jurisdiction.", sections: [
    { title: "Document hierarchy", text: "Critical content favours ICH principles, WHO, national authorities, ethics committees and relevant official documents. Secondary sources give context, not the only basis for an obligation." },
    { title: "Status and review date", text: "Each reference shows a content status, a scope, a verification date and a next review date. Unverified or outdated content must not be presented as an established rule." },
    { title: "Icon credits", text: "The site icons come from Lucide (https://lucide.dev), under the ISC licence; some derive from the Feather project (Cole Bemis), under the MIT licence. They are inlined as SVG, with no external service. Copyright (c) Lucide Icons and Contributors." } ] },
  limits: { eyebrow: "Limits", title: "What KAKÈLAB can and cannot do", description: "What KAKÈLAB can and cannot do: a support for reflection, not a decision.", intro: "KAKÈLAB helps structure reflection and find the documents to check. It does not decide for the user and cannot guarantee compliance in any particular situation.", sections: [
    { title: "Does not replace those in charge", text: "The platform does not replace the protocol, the SOPs, the investigator, the sponsor, the CRO, the quality and pharmacovigilance functions, the ethics committee or the competent authority." },
    { title: "Conditional answers", text: "Any recommendation depends on the facts, the protocol version, the type of study, the procedures, the jurisdiction and the real responsibilities. When these are missing, the tool asks for clarification or flags a required check." },
    { title: "No clinical or regulatory decision", text: "The tool makes no diagnosis, prescribes no care, does not classify a regulatory event on its own and makes no report to an authority." } ] },
  privacy: { eyebrow: "Privacy", title: "No patient data is needed", description: "Privacy at KAKÈLAB: no patient data, no cookies, no third-party services.", intro: "KAKÈLAB is designed to work from general descriptions of a situation. Do not enter any data that could directly or indirectly identify a participant.", sections: [
    { title: "Forbidden information", text: "Names, first names, contact details, file numbers, participant identifiers, exact dates of birth, screenshots, source documents or combinations of details that could identify a person must never be entered." },
    { title: "Minimisation", text: "Only the information needed for a feature to work is requested. Saved cases must stay generic, non-identifying and limited to the role, the phase, the scenario and a safe note." },
    { title: "Preventive detection", text: "The flow applies an indicative detection of some direct identifiers and asks you to remove them. This check is not an absolute guarantee: the first protection is not to enter such information." },
    { title: "Anonymous features (free, no cookie)", text: "Four optional features send small pieces of data without identity: the missed questions of a quiz (only if the box is ticked), the \"useful / not useful\" vote on a sheet, an error report that you write (read before any correction, never published), and progress backup with a random personal code (can be deleted at any time with that code). No name, e-mail, cookie, account or visitor identifier is recorded, and the IP address is not kept. Downloadable files are served without recording anything about you." },
    { title: "Storage on your device", text: "The site keeps in your browser (local storage, never sent): theme, medical notice already read, last 8 pages viewed, campus progress, checklist boxes and the trial design workshop draft. You can see and delete these items on the page My data." },
    { title: "Cookies, audience measurement, third parties", text: "The site sets no cookie, has no audience measurement or advertising, and loads no script or font from a third-party service. It is hosted on Cloudflare Pages, which may technically process visitors' IP addresses to serve the pages (see the legal notice)." },
    { title: "Your rights and contact", text: "You can ask for access, correction or deletion of any data about you, in particular a sent report or a code backup, by writing to the contact address in the footer. For a code backup, deletion is immediate with that code. You can also contact the CNIL (cnil.fr) or the data protection authority of your country. Last updated: 29 November 2026." } ] },
  terms: { eyebrow: "Terms of use", title: "Terms of use", description: "Terms of use of KAKÈLAB: a documentation and operational assistant, not an autonomous decision system.", intro: "Using the platform means accepting its role as a documentation and operational assistant, not an autonomous decision system.", sections: [
    { title: "Appropriate use", text: "Use the tool to prepare a check, organise information, discover a resource or follow a suitable checklist. Do not use it as a substitute for procedures or responsible people." },
    { title: "Responsibility", text: "The user remains responsible for checking the protocol, the SOPs, local requirements and the decisions that belong to their role and organisation." },
    { title: "Access and availability", text: "The site is free and provided without any guarantee of permanent availability. A page or a tool may be corrected, suspended or withdrawn." },
    { title: "Value of the information", text: "Information is dated and sourced as far as possible, but may be incomplete or out of date. A \"not confirmed\" status means no primary source has been verified yet. Tool calculations are indicative and must be validated by a methodologist. Official texts and your protocol always prevail." },
    { title: "Intellectual property and links", text: "Content specific to the site is protected; third-party content keeps its licences and is cited with its source. External links lead to third-party resources that the site does not control." },
    { title: "Reports", text: "A report must be accurate and contain no personal data or patient data. It may be refused, and is never published." },
    { title: "Publisher and applicable law", text: "Publisher: see the legal notice. The site is not a commercial service; no paid offer is active. These terms are written for non-professional use and may change; the update date is shown on this page. Updated: 28 November 2026." } ] },
  how: { eyebrow: "Method", title: "How KAKÈLAB works", description: "How KAKÈLAB works: a reliability hierarchy from explicit rules to help with wording.", intro: "The platform applies a reliability hierarchy: explicit rules, official sources, verified content, educational content, then help with wording.", sections: [
    { title: "1. Describe without identifying", text: "You select a role, a context and a problem, without data about the identity of any participant." },
    { title: "2. Structure", text: "The engine matches the situation to versioned scenarios and shows the missing information." },
    { title: "3. Check", text: "The answer presents general actions, actors, documents, sources, limits and items to confirm." },
    { title: "4. Act within the right framework", text: "The platform always points back to the protocol, the SOPs, the jurisdiction and the competent people." } ] },
  about: { eyebrow: "About", title: "Making clinical research easier to navigate", description: "About KAKÈLAB: making operational knowledge in clinical research easier to reach.", intro: "KAKÈLAB aims to make operational knowledge more accessible, especially when teams must handle a rare, complex or ambiguous situation.", sections: [
    { title: "A practical mission", text: "Help a professional understand what to check, whom to inform, what to document and when to escalate, without over-simplifying the reality of clinical trials." },
    { title: "A step-by-step build", text: "Content is versioned, categorised and given a status. Extension to new jurisdictions or procedures depends on documented validation." } ] },
};

export const enHome = {
  eyebrow: "Clinical research · Landmarks & method",
  title1: "Design with method.", title2: "Understand at every step.",
  intro: "From the scientific question to protocol checks, a place to learn, structure and document your thinking.",
  cta: "Design a trial", ctaNote: "(French)",
  reassurance: ["Sources within reach", "No patient data", "Assumptions to verify"],
  scope: "A support for reflection, not a validation.", scopeText: "No individual medical advice and no regulatory authorisation. Critical decisions need a competent review.", scopeLink: "Read the limits",
  doorsTitle: "What brings you here?", doorsIntro: "The tools and learning content are written in French. The pages that explain the project, its method and its limits are available in English.",
  doors: [
    { title: "I am new to clinical research", text: "Understand the notions, progress by level, test yourself.", href: "/en/campus", label: "Enter the campus" },
    { title: "I have a concrete situation", text: "Be guided step by step, in plain language, with no patient data.", href: "/fr/probleme", label: "Describe my situation (French)" },
    { title: "I am preparing or checking a trial", text: "Guided workshop, planning tools, consistency review.", href: "/fr/concevoir-un-essai", label: "Open the workshop (French)" },
    { title: "I am looking for a document or a reference", text: "Free resources, templates, sources and regional structures.", href: "/fr/ressources", label: "Explore resources (French)" },
  ],
  readTitle: "Read in English", readItems: ["status", "method", "cite", "sources", "limits", "privacy", "terms", "how", "about", "author", "contact"],
  frOnlyTitle: "Available in French only for now", frOnlyText: "Tools, campus, training, quizzes, scenarios, modules, templates and resources. Each of these pages opens in French.",
};

export const enLabels: Record<string, string> = {
  status: "Status and versions", method: "Editorial method", cite: "How to cite", sources: "Sources", limits: "Limits", privacy: "Privacy", terms: "Terms of use", how: "How it works", about: "About", author: "Author", contact: "Contact", tools: "Practical tools", extended: "Extended tools", trialtools: "Trial design tools", campus: "Campus", workshops: "Practical workshops", quiz: "Test yourself", roles: "Paths by role", glossary: "Glossary", standards: "Trial standards", scenarios: "Scenarios", modules: "Modules", learning: "Training", home: "Home",
};

export const enAuthor = {
  name: "Giscard Kevin HOUNSINOU",
  intro: "From the faculty of medicine in Jiamusi to coordinating a multicentre trial in Bordeaux, by way of Cotonou: the path of Giscard Kevin HOUNSINOU, physician and author of KAKÈLAB.",
  alt: "Illustration: a compass placed on a stylised map of West Africa, surrounded by a checklist, a stethoscope, a magnifying glass over a file and a mortar.",
  story: [
    "It all starts at Jiamusi University, in China. Giscard Kevin HOUNSINOU follows his medical training there: a bachelor of medicine and surgery in 2019, then a master of clinical medicine, oncology track, in 2022.",
    "Back in Benin, he puts this training at the service of palliative care. At CNHU-HKM in Cotonou, in the internal medicine department, he works in oncology and palliative care, and trains caregivers in the psychological support of patients. From August 2022 to January 2023, he is also project manager at ENABEL Benin: coordinating the team of a palliative care project and organising the 2022 palliative care congress.",
  ],
  turn: [
    "In 2023, the course turns to France and clinical research: an internship as a clinical research associate at CLINACT, during which he monitors four clinical trials, and a clinical research associate training course at Sup Santé the same year.",
    "From January 2024 to January 2026, the University of Bordeaux entrusts him with the operational coordination of the GERONTE-FRONE study: twelve investigator centres in France, with partners in Ireland and the Netherlands. Follow-up of inclusions, data entry in the eCRF (MACRO v4), follow-up of serious adverse events: the daily reality of a multicentre trial.",
  ],
  stats: [["12", "investigator centres coordinated for the GERONTE-FRONE study"], ["4", "clinical trials monitored during his CLINACT internship"], ["3", "countries involved in GERONTE-FRONE: France, Ireland, the Netherlands"]],
  route: [["2019 · Jiamusi, China", "Bachelor of medicine and surgery"], ["2022 · Jiamusi, China", "Master of clinical medicine, oncology track"], ["2022-2023 · Cotonou, Benin", "ENABEL: project manager, palliative care"], ["2023 · France", "Clinical research associate internship, CLINACT; CRA training, Sup Santé"], ["2024-2026 · Bordeaux, France", "Coordination of the GERONTE-FRONE study, University of Bordeaux"]],
  quote: "\"Bring Europe's resources to West Africa.\"",
  project: [
    "KAKÈLAB is a free site that brings together, in one place, the tools, training and resources of clinical research, adapted to Benin and West Africa. It is meant for all levels and all roles, patients included.",
    "He is also the sole author of Café Bénin, a complete site about coffee, designed and written by himself.",
  ],
  quality: ["Clinical research associate training, Sup Santé (2023).", "FORMATIS certificates: good clinical practice (GCP), European Regulation 536/2014, GDPR.", "ICH-GCP, revision R2."],
};
