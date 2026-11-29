import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { Link } from "wouter";

const ORDER = ["i", "p", "n"] as const;
const authorities: { n: string; s: "i" | "p" | "n"; d: string; r: string }[] = [{"n": "ANMAT, Argentina", "s": "i", "d": "8 October 2025", "r": "ANMAT Regulation 7516/2025"}, {"n": "EC, Europe", "s": "i", "d": "23 July 2025", "r": "EMA/CHMP/ICH/135/1995"}, {"n": "FDA, United States", "s": "i", "d": "8 September 2025", "r": "Vol. 90, No. 172, p. 43460-43462"}, {"n": "HSA, Singapore", "s": "i", "d": "1 January 2026", "r": "adopted with direct reference and link to ICH E6 on HSA, Singapore webpage"}, {"n": "Health Canada, Canada", "s": "i", "d": "1 April 2026", "r": "File #: 25-105890 – 674"}, {"n": "NAFDAC, Nigeria", "s": "i", "d": "5 May 2025", "r": "DER-GDL-009-01"}, {"n": "NMPA, China", "s": "i", "d": "31 March 2026", "r": "NMPA, China Announcement No.125 (2025)"}, {"n": "SFDA, Saudi Arabia", "s": "i", "d": "15 April 2026", "r": ""}, {"n": "Swissmedic, Switzerland", "s": "i", "d": "6 January 2025", "r": ""}, {"n": "MHRA, UK", "s": "p", "d": "28 April 2026", "r": ""}, {"n": "EDA, Egypt", "s": "p", "d": "", "r": ""}, {"n": "MHLW/PMDA, Japan", "s": "p", "d": "", "r": ""}, {"n": "SAHPRA, South Africa", "s": "p", "d": "", "r": ""}, {"n": "TFDA, Chinese Taipei", "s": "p", "d": "", "r": ""}, {"n": "ANVISA, Brazil", "s": "n", "d": "", "r": ""}, {"n": "JFDA, Jordan", "s": "n", "d": "", "r": ""}, {"n": "MFDS, Republic of Korea", "s": "n", "d": "", "r": ""}, {"n": "TITCK, Türkiye", "s": "n", "d": "", "r": ""}];
const status = {"i": "Implemented", "p": "In the process of implementation", "n": "Not yet implemented"};
const T = {"eyebrow": "Verified standards", "h1": "ICH E6(R3), SPIRIT 2025, CONSORT 2025", "intro": "Three reference documents for running, writing and reporting a trial. This page only repeats what their official sites publish, with the address and the consultation date. It reproduces neither the texts nor the item lists: to apply a standard, read the official document.", "consulted": "Official pages consulted on 29 November 2026", "ich_t": "ICH E6(R3): good clinical practice (GCP)", "ich_url": "https://www.ich.org/page/efficacy-guidelines", "ich_lbl": "ich.org, efficacy guidelines", "ich": ["ICH E6 is an internationally recognised Good Clinical Practice standard for the ethical, scientific and quality conduct of clinical trials involving human participants.", "The latest revision, ICH E6(R3), addresses the complexities of clinical trials in the current global regulatory climate and builds on ICH E8(R1): General Considerations for Clinical Studies.", "The Principles and Annex 1 were adopted on 6 January 2025, introducing a flexible, risk-based framework for interventional clinical trials.", "Annex 2 was adopted on 3 June 2026, providing additional GCP considerations covering decentralised elements, pragmatic elements and the use of real-world data.", "The Principles, Annex 1 and Annex 2 are consolidated into a single unified ICH E6(R3) guideline. Annex 2 stays available as a standalone document through the end of 2026 only, according to the ICH page."], "impl_t": "Implementation by authority, according to the ICH page", "impl_note": "Statuses as published on the ICH page on the consultation date. They change: check the page before relying on them. Benin and ABMed do not appear in this list; this says nothing about the text that applies in Benin, to be confirmed with the authority.", "date": "Date", "ref": "Reference", "sp_t": "SPIRIT 2025: content of a randomised trial protocol", "sp_url": "https://www.spirit-statement.org/", "sp_lbl": "spirit-statement.org", "sp": ["SPIRIT (Standard Protocol Items: Recommendations for Interventional Trials) is a minimum set of recommendations for reporting the protocol of a randomised trial.", "The recommendations are outlined in a 34-item checklist and a figure.", "The site strongly recommends using it with the “Explanation and Elaboration” document, which explains and illustrates the principles underlying the statement.", "Online tool named by the site: SEPTRE (SPIRIT Electronic Protocol Tool & Resource), to create, register and manage trial protocols."], "co_t": "CONSORT 2025: reporting the results of a randomised trial", "co_url": "https://www.consort-spirit.org/", "co_lbl": "consort-spirit.org", "co": ["CONSORT (CONsolidated Standards Of Reporting Trials) is an evidence-based, minimum set of recommendations for reporting the results of randomised trials.", "The recommendations are outlined in a 30-item checklist and a flow diagram.", "The checklist items focus on reporting how the trial was designed, analysed and interpreted; the flow diagram displays the progress of all participants through the trial.", "The site strongly recommends using it with the “Explanation and Elaboration” document.", "Online tool named by the site: COBWEB (COnsort-Based WEB tool), a writing aid for randomised trial reports."], "visit": "Open the official page", "aside_t": "Before citing these standards", "aside": ["Read the official document: this page is a landmark, not a substitute.", "A reporting guideline (SPIRIT, CONSORT) is not a legal requirement; the applicable requirement comes from the authority and the sponsor.", "Implementation statuses change: read the ICH page again on the date of your procedure.", "This site does not say what these texts require item by item."], "l1": "Extended tools (including CONSORT)", "h1u": "/en/extended-tools", "l2": "Design a trial (in French)", "h2u": "/fr/concevoir-un-essai", "l3": "Site sources (in French)", "h3u": "/fr/sources", "home": "/en/campus"};

function Card({ title, url, label, facts }: { title: string; url: string; label: string; facts: string[] }) {
  return (
    <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-bold leading-snug text-[#143c41]">{title}</h2>
      <a href={url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#1c7566] hover:text-[#0d2b36]">{label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
      <ul className="mt-4 grid gap-2">
        {facts.map(f => <li key={f.slice(0, 40)} className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">{f}</li>)}
      </ul>
    </article>
  );
}

function Body() {
  return <>
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">{T.eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">{T.h1}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">{T.intro}</p>
        <p className="mt-3 text-sm font-bold text-[#365f56]">{T.consulted}</p>
      </div>
    </section>
    <section className="container grid gap-5 py-10 lg:grid-cols-3">
      <Card title={T.ich_t} url={T.ich_url} label={T.ich_lbl} facts={T.ich} />
      <Card title={T.sp_t} url={T.sp_url} label={T.sp_lbl} facts={T.sp} />
      <Card title={T.co_t} url={T.co_url} label={T.co_lbl} facts={T.co} />
    </section>
    <section className="container pb-10" aria-labelledby="std-impl">
      <h2 id="std-impl" className="font-serif text-2xl font-bold text-[#143c41]">{T.impl_t}</h2>
      <p className="mt-2 flex max-w-3xl items-start gap-2 rounded-xl border border-[#f0e2c0] bg-[#fdf7ea] p-3 text-xs leading-5 text-[#6b4f1d]"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{T.impl_note}</p>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {ORDER.map(k => <div key={k} className="rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-[#143c41]">{status[k]}</h3>
          <ul className="mt-3 grid gap-2">
            {authorities.filter(a => a.s === k).map(a => <li key={a.n} className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]"><strong className="text-[#143c41]">{a.n}</strong>{a.d ? <span>{" · "}{T.date} : {a.d}</span> : null}{a.r ? <span>{" · "}{T.ref} : {a.r}</span> : null}</li>)}
          </ul>
        </div>)}
      </div>
    </section>
    <section className="container pb-12">
      <aside className="rounded-2xl border border-[#dbe8e3] bg-white p-7 shadow-sm">
        <h2 className="font-serif text-2xl font-bold text-[#143c41]">{T.aside_t}</h2>
        <ul className="mt-3 grid gap-2 text-sm leading-6 text-[#4d6661]">{T.aside.map(x => <li key={x.slice(0, 30)}>{"· "}{x}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link href={T.h1u} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{T.l1}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href={T.h2u} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{T.l2}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href={T.h3u} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{T.l3}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </aside>
    </section>
  </>;
}

export default function ReferentialsPageEn() {
  useEnglishMeta("standards", "ICH E6(R3), SPIRIT 2025, CONSORT 2025", "What the official sites publish about ICH E6(R3), SPIRIT 2025 and CONSORT 2025, with addresses, dates and implementation statuses.");
  return <EnShell current="standards"><Body /></EnShell>;
}
