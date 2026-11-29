import { useRef, useState } from "react";
import { saveFile } from "@/lib/saveFile";
import { ExportSchema } from "@/components/ExportSchema";
import { ExportFallback } from "@/components/ExportFallback";
import { buildBackup, parseBackup } from "@/lib/draftBackup";

const T = {
  fr: { clear: "Vider le brouillon", cleared: "Brouillon vidé sur cet appareil.", undo: "Annuler", restored: "Brouillon rétabli.", region: "Sauvegarde locale du brouillon", export: "Exporter mon brouillon (.json)", import: "Importer un brouillon (.json)", note: "Le fichier reste sur votre appareil. N'y mettez aucune donnée patient.", done: "Brouillon exporté.", imported: (n: number, i: number) => `Brouillon importé : ${n} champ(s) repris${i ? `, ${i} ignoré(s)` : ""}.`, size: "Fichier trop gros : import refusé.", json: "Fichier illisible : ce n'est pas du JSON valide.", kind: "Ce fichier n'est pas un brouillon KAKÈLAB.", empty: "Aucun champ reconnu dans ce fichier : rien n'a été changé.", file: "kakelab-brouillon-essai.json" },
  en: { clear: "Clear the draft", cleared: "Draft cleared on this device.", undo: "Undo", restored: "Draft restored.", region: "Local draft backup", export: "Export my draft (.json)", import: "Import a draft (.json)", note: "The file stays on your device. Do not put any patient data in it.", done: "Draft exported.", imported: (n: number, i: number) => `Draft imported: ${n} field(s) restored${i ? `, ${i} ignored` : ""}.`, size: "File too large: import refused.", json: "Unreadable file: not valid JSON.", kind: "This file is not a KAKÈLAB draft.", empty: "No recognised field in this file: nothing was changed.", file: "kakelab-trial-design-draft.json" },
} as const;

export function DraftBackup({ lang, study, onImport, onReset }: { lang: "fr" | "en"; study: Record<string, unknown>; onImport: (next: Record<string, string | number | boolean>) => void; onReset?: () => void }) {
  const t = T[lang];
  const [msg, setMsg] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const [snap, setSnap] = useState<Record<string, string | number | boolean> | null>(null);
  const clearDraft = () => {
    const copy: Record<string, string | number | boolean> = {};
    Object.entries(study).forEach(([k, v]) => { if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") copy[k] = v; });
    setSnap(copy); onReset?.(); setMsg(t.cleared);
    window.setTimeout(() => setSnap(null), 15000);
  };
  const undoClear = () => { if (snap) onImport(snap); setSnap(null); setMsg(t.restored); };
  const exportDraft = () => {
    saveFile(t.file, buildBackup(study, lang));
    setMsg(t.done);
  };
  const importDraft = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 200_000) { setMsg(t.size); return; }
    const r = parseBackup(await file.text(), study);
    if (!r.ok) setMsg(t[r.error]); else { onImport(r.data); setMsg(t.imported(Object.keys(r.data).length, r.ignored)); }
    if (input.current) input.current.value = "";
  };
  const btn = "inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-[#c9ddd6] bg-white px-4 text-sm font-semibold text-[#24494a] hover:bg-[#f3f7f5] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#8a5125]";
  return <div role="region" aria-label={t.region} className="container flex flex-wrap items-center gap-3 py-3" data-cn-nofold="1">
    <button type="button" className={btn} onClick={exportDraft}>{t.export}</button>
    {onReset ? <button type="button" className={btn} onClick={clearDraft}>{t.clear}</button> : null}
    <label className={btn}>{t.import}<input ref={input} type="file" accept="application/json,.json" className="sr-only" onChange={e => void importDraft(e.target.files?.[0])} /></label>
    <p className="text-xs text-[#4f6560]">{t.note}</p>
    <p role="status" aria-live="polite" className="w-full text-sm font-semibold text-[#146557]">{msg}</p>
    <ExportFallback lang={lang} />
    <ExportSchema lang={lang} />
    {snap ? <button type="button" className={btn} onClick={undoClear}>{t.undo}</button> : null}
  </div>;
}
