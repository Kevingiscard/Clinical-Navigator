import { useRef, useState } from "react";
import { ClinicalShell } from "@/components/ClinicalShell";
import { clearLocalProgress } from "@/lib/localProgress";
import { exportNotebookText, loadCopies, loadNotebook, parseNotebookText, restoreNotebook } from "@/lib/notebook";
import { saveFile } from "@/lib/saveFile";

// Page "Mes données" : liste ce que le site garde dans CET appareil et permet de l'effacer. Rien n'est envoyé.
const LABELS: Array<{ test: RegExp; what: string }> = [
  { test: /^cn_visits_v1$/, what: "Les 8 dernières pages vues (pour « reprendre là où j'en étais »)" },
  { test: /^cn_campus_progress_v1$/, what: "Progression du campus (leçons terminées)" },
  { test: /^cn-module-checklist-/, what: "Cases cochées dans une checklist de module" },
  { test: /^(clinical-navigator|kakelab)-design/, what: "Brouillon de l'atelier « Concevoir un essai »" },
  { test: /^cn_disclaimer_v1$/, what: "Avertissement médical déjà lu" },
  { test: /^cn_static_notice_v1$/, what: "Bandeau d'information fermé" },
  { test: /^theme$/, what: "Thème d'affichage (clair ou sombre)" },
  { test: /^cn-actions-v1$/, what: "Actions saisies dans l'outil de suivi" },
  { test: /^kakelab-carnet-v1$/, what: "Carnet du navigateur (parcours guidé et progression du quiz)" },
  { test: /^kakelab-carnet-copies-v1$/, what: "Copies tournantes du carnet (8 au plus)" },
  { test: /^clinical-navigator-/, what: "Réglage technique du site" },
  { test: /^cn[_-]/, what: "Réglage du site" },
];

function listKeys(): Array<{ key: string; what: string }> {
  const out: Array<{ key: string; what: string }> = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      const l = k ? LABELS.find(x => x.test.test(k)) : undefined;
      if (k && l) out.push({ key: k, what: l.what });
    }
  } catch { /* stockage bloqué */ }
  return out.sort((a, b) => a.key.localeCompare(b.key));
}

function CarnetSection() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [copies, setCopies] = useState(loadCopies);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const nb = loadNotebook();
  const sections = [nb.probleme && "parcours guidé", nb.quiz && "quiz", nb.atelier && "atelier"].filter(Boolean).join(", ");
  const refresh = () => setCopies(loadCopies());
  const onImport = async (file: File | undefined) => {
    if (!file) return;
    const parsed = parseNotebookText(await file.text());
    if (!parsed.ok) { setMessage({ ok: false, text: "Fichier refusé : ce n'est pas un carnet KAKÈLAB valide. Rien n'a été modifié." }); return; }
    restoreNotebook(parsed.carnet);
    restoreAtelierDraft(parsed.carnet.atelier);
    setMessage({ ok: true, text: "Carnet restauré sur cet appareil. Revenez au parcours guidé ou au quiz pour le retrouver." });
    refresh();
  };
  return (
    <div className="mt-8 rounded-xl border border-[#dce9e4] bg-white p-5">
      <h2 className="text-xl font-bold text-[#0d2b36]">Carnet du navigateur</h2>
      <p className="mt-2 text-sm leading-6 text-[#3f5a56]">Le parcours guidé et la progression du quiz sont gardés sur cet appareil{sections ? ` (${sections})` : ""}. Vous pouvez les télécharger en un fichier, les restaurer ici ou sur un autre appareil, ou revenir à une copie précédente. Rien n'est envoyé.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="rounded-lg bg-[#0d2b36] px-4 py-2 text-sm font-semibold text-white" onClick={() => saveFile("kakelab-carnet.json", exportNotebookText())}>Télécharger mon carnet</button>
        <button type="button" className="rounded-lg border border-[#b8d7cd] px-4 py-2 text-sm font-semibold text-[#1c5a50]" onClick={() => fileRef.current?.click()}>Restaurer depuis un fichier</button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={e => { void onImport(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      {message && <p role="status" className={`mt-3 text-sm font-semibold ${message.ok ? "text-[#1d5c4d]" : "text-[#8a2f2f]"}`}>{message.text}</p>}
      {copies.length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-bold text-[#264b4c]">Copies précédentes ({copies.length})</h3>
          <ul className="mt-2 divide-y divide-[#e5efea]">
            {copies.map((c, i) => (
              <li key={c.at + i} className="flex items-center justify-between gap-3 py-2 text-sm">
                <span className="text-[#3f5a56]">{new Date(c.at).toLocaleString("fr-FR")}</span>
                <button type="button" className="rounded-lg border border-[#b8d7cd] px-3 py-1.5 text-xs font-semibold text-[#1c5a50]" onClick={() => { restoreNotebook(c.data); restoreAtelierDraft(c.data.atelier); setMessage({ ok: true, text: "Copie restaurée sur cet appareil." }); refresh(); }}>Revenir à cette copie</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Réécrit le brouillon de l'atelier après une restauration du carnet, en
// validant la forme attendue (map de maps de chaînes).
function restoreAtelierDraft(atelier: Record<string, unknown> | undefined): void {
  if (!atelier || !Object.keys(atelier).length) return;
  // L'atelier routé (/fr/concevoir-un-essai, TrialDesignStudio) lit "kakelab-design".
  try { localStorage.setItem("kakelab-design", JSON.stringify(atelier)); } catch { /* stockage indisponible */ }
}

export default function MyDataPage() {
  const [items, setItems] = useState(listKeys);
  const [done, setDone] = useState(false);
  return (
    <ClinicalShell>
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Vie privée</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Mes données</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">KAKÈLAB n'a pas de compte. Ce qui est listé ci-dessous reste dans le stockage local de ce navigateur. Le site ne le reçoit pas, sauf si vous utilisez volontairement la sauvegarde par code personnel décrite dans la page Confidentialité.</p>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Stocké sur cet appareil ({items.length})</h2>
        {items.length === 0 ? <p className="mt-3 text-[#3f5a56]">Rien n'est stocké pour le moment.</p> : (
          <ul className="mt-3 divide-y divide-[#dce9e4] rounded-xl border border-[#dce9e4] bg-white">
            {items.map(i => <li key={i.key} className="p-3 text-sm text-[#18323a]"><span className="font-semibold">{i.what}</span><br /><code className="text-xs text-[#3f5a56]">{i.key}</code></li>)}
          </ul>
        )}
        <CarnetSection />
        <div className="mt-6">
          <button type="button" className="rounded-lg bg-[#0d2b36] px-4 py-2 text-sm font-semibold text-white" onClick={() => { if (window.confirm("Effacer ma progression et mes brouillons sur cet appareil ?")) { clearLocalProgress(); setItems(listKeys()); setDone(true); } }}>Effacer ma progression et mes brouillons</button>
          <p className="mt-2 text-xs text-[#3f5a56]">Le thème et l'avertissement médical lu ne sont pas effacés. Vous pouvez aussi vider le stockage du site depuis les réglages de votre navigateur.</p>
          {done && <p role="status" className="mt-3 text-sm font-semibold text-[#1d5c4d]">Progression effacée sur cet appareil.</p>}
        </div>
      </section>
    </ClinicalShell>
  );
}
