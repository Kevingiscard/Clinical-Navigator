import type React from "react";
import { Link } from "wouter";
import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ProtectedMail } from "@/components/ProtectedMail";

// English version of the transparency pages about support, offers, sources and data.
// The French pages are the reference; same structure, no sale, no hidden payment.

type Section = { title: string; body: React.ReactNode };

function MonPageEn({ meta, en, fr, eyebrow, title, intro, sections }: { meta: string; en: string; fr: string; eyebrow: string; title: string; intro: string; sections: Section[] }) {
  useEnglishMeta(meta, title, intro, { en, fr });
  return (
    <EnShell current={meta} frHref={fr}>
      <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
        <div className="container py-12">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-[#0d2b36]">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#526b67]">{intro}</p>
        </div>
      </section>
      <section className="container max-w-4xl space-y-5 py-10">
        {sections.map(s => (
          <article key={s.title} style={{ overflowWrap: "anywhere" }} className="min-w-0 break-words rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="font-serif text-2xl font-bold text-[#153e43]">{s.title}</h2>
            <div className="mt-3 space-y-3 leading-7 text-[#506965]">{s.body}</div>
          </article>
        ))}
        <p className="rounded-2xl bg-[#0d2b36] p-5 text-sm leading-6 text-[#c9ded7]">
          This page describes how the site actually works. It is neither legal advice nor a certification. Any commercial feature stays disabled until it has been reviewed by a professional in digital law and data protection. Updated: 30 November 2026.
        </p>
      </section>
    </EnShell>
  );
}

const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-1 pl-5">{items.map(i => <li key={i}>{i}</li>)}</ul>;

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead><tr>{head.map(h => <th key={h} className="border-b border-[#dbe8e3] p-2 font-bold text-[#153e43]">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-[#eaf1ee] p-2 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function SupportPageEn() {
  return (
    <MonPageEn meta="support" en="/en/support" fr="/fr/soutenir" eyebrow="Voluntary contribution" title="Support the project" intro="Your support can contribute to the platform's development, to the creation of accessible resources, to documentary research and to the spread of knowledge. Every contribution is voluntary."
      sections={[
        { title: "Current status: one voluntary channel", body: <p>KAKÈLAB now offers one voluntary contribution channel via PayPal. No amount is required and nothing is promised in return. All site content remains free, with no account. <a className="underline" href="https://www.paypal.me/Giscardkevin" target="_blank" rel="noopener noreferrer">Support via PayPal</a>. Payment, confirmation and refunds are handled by PayPal under its own terms.</p> },
        { title: "What a contribution does not give", body: <List items={["No Premium access or restricted content.", "No automatic service and nothing in return.", "No tax receipt and no tax reduction: the publisher is not an organisation eligible for sponsorship tax schemes."]} /> },
        { title: "Three things not to confuse", body: <Table head={["Type", "Nature", "Status"]} rows={[["Voluntary support", "Voluntary contribution with nothing in return", "Active via PayPal"], ["Support subscription", "Recurring contribution, cancellable", "Not offered"], ["Sponsorship", "Visibility in return, commercial contract", "Not offered"]]} /> },
        { title: "To propose support or a partnership", body: <p>Write to <ProtectedMail lang="en" />. This message commits no one. See also <Link className="underline" href="/en/offers">Offers and services</Link> and the <Link className="underline" href="/en/contribution-policy">contribution policy</Link>.</p> },
      ]} />
  );
}

export function OffersPageEn() {
  return (
    <MonPageEn meta="offers" en="/en/offers" fr="/fr/offres" eyebrow="Catalogue · nothing is for sale" title="Offers and services" intro="KAKÈLAB remains free to read and to use. The offers below are services under consideration. None is for sale, no price is displayed, no payment is possible."
      sections={[
        { title: "Services under consideration", body: <Table head={["Offer", "Content", "Status"]} rows={[
          ["Documentary reports", "Sourced summaries on a clinical research topic", "Coming soon"],
          ["Custom documentary research", "Targeted monitoring or review, on request", "On quotation"],
          ["Training and workshops", "Sessions on good practices and method", "Coming soon"],
          ["Diagram production", "Custom educational diagrams", "On quotation"],
          ["Professional tools, subscriptions, API", "Not defined", "Not launched"],
          ["Institutional offers, partnerships, sponsorship, affiliation", "Any announcement would be labelled as such", "Not launched"],
        ]} /> },
        { title: "What remains free", body: <p>Content published under the CC BY 4.0 licence remains freely reusable with attribution. No free content is placed behind a payment and no exclusivity is claimed over it. Only separate services (custom analysis, training, support) could be paid one day.</p> },
        { title: "Request a quotation", body: <p>Write to <ProtectedMail lang="en" /> describing the need. No sale will start before: a displayed price, terms of sale, a refund policy and an appropriate publisher status.</p> },
        { title: "Commitments", body: <List items={["No sale of personal data, e-mail lists or phone numbers.", "No patient data, no medical records.", "No intrusive advertising, no mandatory sign-up to read.", "No product built on a source whose licence is not verified."]} /> },
      ]} />
  );
}

const regEn: string[][] = [
  ["DATA-K01", "ICH (E6(R3) and other guidelines)", "https://www.ich.org/page/legal-mentions", "ICH legal notice: reuse possible under conditions (logo excluded), to be re-read before any commercial use", "ALLOWED UNDER CONDITIONS"],
  ["DATA-K02", "EMA (European Medicines Agency)", "https://www.ema.europa.eu/en/about-us/about-website/legal-notice", "Reproduction allowed with source acknowledgement, per the EMA legal notice", "ALLOWED UNDER CONDITIONS"],
  ["DATA-K03", "WHO (publications and data)", "https://www.who.int/about/policies/publishing/copyright", "CC BY-NC-SA 3.0 IGO for WHO publications: non-commercial use", "NOT FOR SALE"],
  ["DATA-K04", "PubMed Central (open access articles)", "https://pmc.ncbi.nlm.nih.gov/about/copyright/", "Licence specific to each article; bulk download prohibited", "PENDING LEGAL REVIEW"],
  ["DATA-K05", "ClinicalTrials.gov, trial registries", "https://clinicaltrials.gov/about-site/terms-conditions", "Terms to be re-read; licence not recorded here", "PENDING LEGAL REVIEW"],
  ["DATA-K06", "EUR-Lex, Légifrance, official texts of Benin", "", "Not verified in this register", "PENDING LEGAL REVIEW"],
  ["DATA-K07", "This site's statistics (on-device calculations)", "", "No data is sent: everything stays on the device", "ALLOWED"],
  ["DATA-K08", "Partner or survey data", "", "No such data exists to date", "AUTHORISATION REQUIRED"],
];

export function DataRegisterPageEn() {
  return (
    <MonPageEn meta="data-register" en="/en/data-register" fr="/fr/registre-donnees" eyebrow="Provenance · licences · statuses" title="Data and source register" intro="A dataset without verified provenance and licence is neither published nor sold. No source in this register feeds a sold product."
      sections={[
        { title: "Register", body: <Table head={["ID", "Source", "Link", "Recorded licence", "Status"]} rows={regEn.map(r => [r[0], r[1], r[2] ? <a className="underline" href={r[2]} target="_blank" rel="noopener noreferrer">source</a> : "-", r[3], <strong key={r[0]}>{r[4]}</strong>])} /> },
        { title: "Possible statuses", body: <List items={["ALLOWED", "ALLOWED UNDER CONDITIONS", "AUTHORISATION REQUIRED", "NOT FOR SALE", "PENDING LEGAL REVIEW"]} /> },
        { title: "What the site does not do", body: <List items={["No collection of patient data or medical records.", "No bypassing logins, captchas or paywalls.", "No private database extracted without authorisation.", "No resale of e-mail or phone lists.", "Data online is not free of rights by default."]} /> },
        { title: "See also", body: <p><Link className="underline" href="/en/data-reuse">Collection and reuse</Link>, <Link className="underline" href="/en/sources">Site sources</Link>.</p> },
      ]} />
  );
}

export function ContributionPolicyPageEn() {
  return (
    <MonPageEn meta="contribution-policy" en="/en/contribution-policy" fr="/fr/politique-contributions" eyebrow="Contributions · rules" title="Contribution policy" intro="Rules for the voluntary contribution channel (PayPal) and for any channel opened later."
      sections={[
        { title: "Nature", body: <p>A contribution is a voluntary gesture. It gives no right to any product, Premium access or service. It is neither a tax-deductible donation nor a sale.</p> },
        { title: "Payment and card data", body: <p>Processing is handled by PayPal, a third-party payment platform. KAKÈLAB receives and stores no bank card data. No payment method is displayed until it is genuinely operational and tested.</p> },
        { title: "Tax receipts", body: <p>No tax receipt and no promise of a tax reduction. Such a receipt requires an eligible non-profit organisation, which the publisher is not.</p> },
        { title: "Separate channels", body: <p>Contributions, sales and sponsorship each have a separate channel. See <Link className="underline" href="/en/offers">Offers and services</Link>.</p> },
        { title: "Contact", body: <p><ProtectedMail lang="en" /></p> },
      ]} />
  );
}

export function DataReusePageEn() {
  return (
    <MonPageEn meta="data-reuse" en="/en/data-reuse" fr="/fr/collecte-reutilisation" eyebrow="Collection · reuse" title="Data collection and reuse" intro="The site collects no personal data on a server and has no accounts. The following is the rule to follow before any change."
      sections={[
        { title: "Principle", body: <p>KAKÈLAB does not sell personal data. It could later offer analyses, reports and services built from sources whose licence is verified (see the <Link className="underline" href="/en/data-register">register</Link>).</p> },
        { title: "Processing chain", body: <p>Collection, legal review, cleaning, anonymisation if needed, analysis, validation, then release. An unvalidated source feeds no product.</p> },
        { title: "Never offered", body: <List items={["Patient data, medical records, identifying health data.", "Personal e-mail addresses and phone numbers.", "Confidential trial or company data without written authorisation.", "Data under a non-commercial licence."]} /> },
        { title: "Anonymisation", body: <p>Removing a name is not enough: that is pseudonymisation, which remains personal data. A very small group can be recognised. No statistic is published below a minimum group size.</p> },
        { title: "Future forms", body: <p>Any form would be optional and would say who collects, why, the legal basis, the recipients, the retention period and the rights. No individual health data would be requested. Newsletter, survey and offers would have separate, unticked boxes. See <Link className="underline" href="/en/privacy">Privacy</Link>.</p> },
      ]} />
  );
}

export function IntellectualPropertyPageEn() {
  return (
    <MonPageEn meta="intellectual-property" en="/en/intellectual-property" fr="/fr/propriete-intellectuelle" eyebrow="Rights · credits" title="Intellectual property" intro="Who owns what on KAKÈLAB, and how to report a problem."
      sections={[
        { title: "Site content", body: <p>KAKÈLAB texts and diagrams are under the CC BY 4.0 licence where indicated, with attribution. See <Link className="underline" href="/en/how-to-cite">How to cite</Link>.</p> },
        { title: "Third-party content", body: <p>Reference texts, data and images from third parties keep their original licence. The source appears on the relevant page or in <Link className="underline" href="/en/sources">Sources</Link>. Free content is never presented as exclusive.</p> },
        { title: "Report unauthorised use", body: <p>Write to <ProtectedMail lang="en" /> with the page concerned and proof of rights. Content is reviewed and removed if necessary.</p> },
      ]} />
  );
}

export function RetentionSecurityPageEn() {
  return (
    <MonPageEn meta="retention-security" en="/en/retention-security" fr="/fr/conservation-securite" eyebrow="Retention · security · rights" title="Retention, security and rights" intro="The site is static and account-free. Its data stays on the user's device."
      sections={[
        { title: "Retention", body: <p>Preferences and progress are kept in your browser only. You can delete them at any time; see <Link className="underline" href="/en/privacy">Privacy</Link>.</p> },
        { title: "Security in place", body: <List items={["Site served over HTTPS by the host.", "No secrets or private keys in the public code.", "No user accounts and no database of people."]} /> },
        { title: "Required before any future collection", body: <List items={["Roles and two-factor authentication for administration.", "Access log, encrypted backups and restore testing.", "Protection against API abuse, XSS and injections.", "Signed payment webhooks and server-side confirmation.", "Key rotation, incident response plan.", "Impact assessment (DPIA) if the risk is high."]} /> },
        { title: "Exercising your rights", body: <p>Access, rectification, erasure, objection, restriction, portability, withdrawal of consent: write to <ProtectedMail lang="en" />. You can also contact the CNIL (France) or the APDP (Benin).</p> },
      ]} />
  );
}
