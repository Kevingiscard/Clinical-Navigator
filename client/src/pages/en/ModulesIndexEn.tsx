import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { moduleDefinitions } from "@shared/moduleResources";
import { tr } from "@/lib/modulesEn";

// English index of the thematic modules. Titles, summaries and statuses come from the French modules, translated without additions.
const STATUS: Record<string, string> = { VERIFIED: "Verified for its scope", NEEDS_REVIEW: "Human review required", DRAFT: "Draft" };

export default function ModulesIndexEn() {
  useEnglishMeta("modules", "Thematic modules", "Thematic modules for clinical research, from design to end of study, with a recommended pathway, resources and a local checklist. No patient data.");
  const mods = moduleDefinitions.map(item => tr(item));
  return <EnShell current="modules">
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-12"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Clinical library</p><h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-[#0d2b36]">Thematic modules</h1><p className="mt-3 max-w-3xl leading-7 text-[#526b67]">Each module is a work centre: a recommended pathway, the related resources, a local checklist and offline guidance. The content is educational and does not replace the protocol, the SOPs or the competent people.</p></div></section>
    <section className="container py-10"><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{mods.map(item => <li key={item.id}><Link href={`/en/modules/${item.slug}`} className="flex h-full flex-col rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm no-underline transition hover:border-[#7d918c] hover:shadow-md"><h2 className="font-serif text-xl font-bold text-[#0d2b36]">{item.title}</h2><p className="mt-2 flex-1 text-sm leading-6 text-[#526b67]">{item.description}</p><p className="mt-3 text-xs font-bold text-[#365f56]">{STATUS[item.status] ?? "Human review required"}</p><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#0d2b36]">Open the module <ArrowRight className="h-4 w-4" aria-hidden="true" /></span></Link></li>)}</ul></section>
  </EnShell>;
}
