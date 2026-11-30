import { saveFile } from "@/lib/saveFile";
import { useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, Check, Copy, Download } from "lucide-react";
import { EnShell, useEnglishMeta } from "@/pages/EnglishPages";
import { Button } from "@/components/ui/button";
import { TemplateFlow } from "@/components/TemplateFlow";
import { templateDocumentsEn } from "./templatesDataEn";

// English copy of the Templates and examples page. The French page is the reference; same ids.
export default function TemplatesPageEn() {
  const [, params] = useRoute("/en/templates/:id");
  const document = templateDocumentsEn.find(item => item.id === params?.id);
  const [copied, setCopied] = useState(false);
  useEnglishMeta("templates", document ? document.title : "Templates and examples", document ? document.summary : "Complete documents to copy, download and adapt: monitoring letters, delegation log, CRA job description, CAPA plan and a fictitious completed example. Teaching drafts, to be validated by your organisation.", document ? { en: `/en/templates/${document.id}`, fr: `/fr/modeles/${document.id}` } : undefined);

  const copy = async (body: string) => {
    try { await navigator.clipboard.writeText(body); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };
  const download = (doc: { id: string; body: string }) => {
    saveFile(`${doc.id}.txt`, doc.body, "text/plain");
  };

  return <EnShell current="templates" frHref={document ? `/fr/modeles/${document.id}` : undefined}>
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-10">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Library</p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Templates and examples</h1>
      <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">Complete documents to copy, download and adapt to your organisation. They are teaching drafts (DRAFT status): have them validated by your organisation before any real use. The completed example uses entirely fictitious data. The documents are English copies of the French ones.</p>
    </div></section>
    <section className="container max-w-4xl py-8">
      {!document ? <div className="grid gap-4">
        {templateDocumentsEn.map(item => <Link key={item.id} href={`/en/templates/${item.id}`} className="group rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#9dcabb]">
          <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${item.kind === "example" ? "bg-[#eef2fb] text-[#3d5088]" : "bg-[#e8f5ef] text-[#216657]"}`}>{item.kind === "example" ? "FICTITIOUS EXAMPLE" : "TEMPLATE"}</span>
          <h2 className="mt-4 text-xl font-bold text-[#173f43]">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-[#365f56]">{item.summary}</p>
          <TemplateFlow summary={item.summary} label="Document elements" />
        </Link>)}
      </div> : <div>
        <Link href="/en/templates" className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566]"><ArrowLeft className="h-4 w-4" aria-hidden="true" />All templates</Link>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${document.kind === "example" ? "bg-[#eef2fb] text-[#3d5088]" : "bg-[#e8f5ef] text-[#216657]"}`}>{document.kind === "example" ? "FICTITIOUS EXAMPLE" : "TEMPLATE TO ADAPT"}</span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#143a40]">{document.title}</h2>
            <p className="mt-1 text-sm text-[#365f56]">{document.summary}</p>
            <TemplateFlow summary={document.summary} label="Document elements" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => copy(document.body)} className="border-[#c9ddd6] bg-white text-[#23464a]">{copied ? <Check className="mr-2 h-4 w-4" aria-hidden="true" /> : <Copy className="mr-2 h-4 w-4" aria-hidden="true" />}{copied ? "Copied" : "Copy"}</Button>
            <Button onClick={() => download(document)} className="bg-[#0d2b36]"><Download className="mr-2 h-4 w-4" aria-hidden="true" />Download (.txt)</Button>
          </div>
        </div>
        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-[#dbe8e3] bg-white p-5 font-sans text-sm leading-6 text-[#365652]">{document.body}</pre>
        <p className="mt-4 rounded-xl bg-[#f5f8f6] p-3 text-xs leading-5 text-[#4f6a65]">Teaching draft: adapt each element in square brackets, have the document validated by your organisation and check the law applicable in your country before any real use.</p>
      </div>}
    </section>
  </EnShell>;
}
