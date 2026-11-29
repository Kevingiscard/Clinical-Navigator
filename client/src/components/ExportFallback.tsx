import { useEffect, useRef, useState } from "react";
import { EXPORT_EVENT } from "@/lib/saveFile";

type Item = { name: string; text: string; mime: string };
const T = {
  fr: { title: "Export prêt", hint: "Si le téléchargement n'a pas démarré (fréquent sur téléphone), utilisez l'une de ces options.", share: "Partager", open: "Ouvrir dans un onglet", copy: "Copier le texte", copied: "Texte copié.", fail: "Copie impossible : sélectionnez le texte ci-dessous.", close: "Fermer", area: "Contenu du fichier exporté" },
  en: { title: "Export ready", hint: "If the download did not start (common on phones), use one of these options.", share: "Share", open: "Open in a tab", copy: "Copy the text", copied: "Text copied.", fail: "Copy failed: select the text below.", close: "Close", area: "Exported file content" },
} as const;

export function ExportFallback({ lang }: { lang: "fr" | "en" }) {
  const t = T[lang];
  const [item, setItem] = useState<Item | null>(null);
  const [msg, setMsg] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const h = (e: Event) => { setItem((e as CustomEvent<Item>).detail); setMsg(""); };
    window.addEventListener(EXPORT_EVENT, h);
    return () => window.removeEventListener(EXPORT_EVENT, h);
  }, []);
  useEffect(() => { if (item) area.current?.closest("[role=region]")?.scrollIntoView({ block: "nearest" }); }, [item]);
  if (!item) return null;
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const share = async () => {
    try {
      const file = new File([item.text], item.name, { type: item.mime });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: item.name });
      else await navigator.share({ title: item.name, text: item.text });
    } catch { /* annulé */ }
  };
  const open = () => {
    const url = URL.createObjectURL(new Blob([item.text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.style.display = "none";
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 120000);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(item.text); setMsg(t.copied); }
    catch { area.current?.select(); try { setMsg(document.execCommand("copy") ? t.copied : t.fail); } catch { setMsg(t.fail); } }
  };
  const b = "inline-flex min-h-[44px] items-center rounded-lg border border-[#c9ddd6] bg-white px-4 text-sm font-semibold text-[#24494a] hover:bg-[#f3f7f5]";
  return <div className="container py-3" data-cn-nofold="1"><div role="region" aria-label={t.title} className="w-full max-w-xl rounded-xl border border-[#c9ddd6] bg-white p-4 shadow-sm">
    <p className="text-sm font-bold text-[#146557]">{t.title} : {item.name}</p>
    <p className="mt-1 text-sm text-[#4f6560]">{t.hint}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      {canShare ? <button type="button" className={b} onClick={() => void share()}>{t.share}</button> : null}
      <button type="button" className={b} onClick={open}>{t.open}</button>
      <button type="button" className={b} onClick={() => void copy()}>{t.copy}</button>
      <button type="button" className={b} onClick={() => setItem(null)}>{t.close}</button>
    </div>
    <p role="status" aria-live="polite" className="mt-2 text-sm font-semibold text-[#146557]">{msg}</p>
    <textarea ref={area} readOnly aria-label={t.area} value={item.text} rows={4} className="mt-2 w-full rounded-lg border border-[#c9ddd6] p-2 font-mono text-xs" />
  </div></div>;
}
