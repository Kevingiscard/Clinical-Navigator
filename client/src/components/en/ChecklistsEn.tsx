import { Button } from "@/components/ui/button";
import { CHECKLISTS, checklistProgress, checklistToText, parseStored } from "@/lib/en/checklistsEn";
import { useEffect, useState } from "react";

const KEY = "cn-checklists-v1";
export function ChecklistsEn() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState("");
  useEffect(() => { try { setDone(parseStored(localStorage.getItem(KEY))); } catch { /* stockage indisponible */ } }, []);
  const save = (next: Record<string, boolean>) => { setDone(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* stockage indisponible */ } };
  return <section className="container pb-10" aria-labelledby="chk-title">
    <h2 id="chk-title" className="font-serif text-3xl font-bold text-[#0d2b36]">Checklists</h2>
    <p className="mt-2 max-w-3xl text-sm leading-6 text-[#526b67]">Seven generic lists you can tick in your browser. They are stored locally on this device and never sent. Adapt them to the protocol, to your organisation's procedures and to the jurisdiction. Do not enter any participant data.</p>
    <div className="mt-6 grid gap-4 lg:grid-cols-2">{CHECKLISTS.map(def => { const p = checklistProgress(def, done); return <details key={def.id} className="rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm">
      <summary className="cursor-pointer text-base font-bold text-[#183f43]">{def.title}<span className="block text-xs font-normal text-[#3f635b]">{def.phase} · {p.done}/{p.total} ticked ({p.percent}%)</span></summary>
      <ul className="mt-4 grid gap-2">{def.items.map((t, i) => { const k = `${def.id}:${i}`; return <li key={k}><label className="flex items-start gap-2 text-sm text-[#3f615c]"><input type="checkbox" className="mt-1" checked={!!done[k]} onChange={() => save({ ...done, [k]: !done[k] })} />{t}</label></li>; })}</ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="outline" className="border-[#bed8ce]" onClick={async () => { try { await navigator.clipboard.writeText(checklistToText(def, done)); setCopied(def.id); } catch { setCopied(""); } }}>{copied === def.id ? "Copied" : "Copy the list"}</Button>
        <Button variant="outline" className="border-[#bed8ce]" onClick={() => { const n = { ...done }; def.items.forEach((_, i) => delete n[`${def.id}:${i}`]); save(n); }}>Reset this list</Button>
      </div></details>; })}</div>
  </section>;
}
