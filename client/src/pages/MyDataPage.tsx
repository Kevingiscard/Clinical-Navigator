import { useState } from "react";
import { ClinicalShell } from "@/components/ClinicalShell";
import { clearLocalProgress } from "@/lib/localProgress";

// Page "Mes données" : liste ce que le site garde dans CET appareil et permet de l'effacer. Rien n'est envoyé.
const LABELS: Array<{ test: RegExp; what: string }> = [
  { test: /^cn_visits_v1$/, what: "Les 8 dernières pages vues (pour « reprendre là où j'en étais »)" },
  { test: /^cn_campus_progress_v1$/, what: "Progression du campus (leçons terminées)" },
  { test: /^cn-module-checklist-/, what: "Cases cochées dans une checklist de module" },
  { test: /^clinical-navigator-design/, what: "Brouillon de l'atelier « Concevoir un essai »" },
  { test: /^cn_disclaimer_v1$/, what: "Avertissement médical déjà lu" },
  { test: /^cn_static_notice_v1$/, what: "Bandeau d'information fermé" },
  { test: /^theme$/, what: "Thème d'affichage (clair ou sombre)" },
  { test: /^cn-actions-v1$/, what: "Actions saisies dans l'outil de suivi" },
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

export default function MyDataPage() {
  const [items, setItems] = useState(listKeys);
  const [done, setDone] = useState(false);
  return (
    <ClinicalShell>
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Vie privée</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Mes données</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">Clinical Navigator n'a pas de compte. Ce qui est listé ci-dessous reste dans le stockage local de ce navigateur. Le site ne le reçoit pas, sauf si vous utilisez volontairement la sauvegarde par code personnel décrite dans la page Confidentialité.</p>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Stocké sur cet appareil ({items.length})</h2>
        {items.length === 0 ? <p className="mt-3 text-[#3f5a56]">Rien n'est stocké pour le moment.</p> : (
          <ul className="mt-3 divide-y divide-[#dce9e4] rounded-xl border border-[#dce9e4] bg-white">
            {items.map(i => <li key={i.key} className="p-3 text-sm text-[#18323a]"><span className="font-semibold">{i.what}</span><br /><code className="text-xs text-[#3f5a56]">{i.key}</code></li>)}
          </ul>
        )}
        <div className="mt-6">
          <button type="button" className="rounded-lg bg-[#0d2b36] px-4 py-2 text-sm font-semibold text-white" onClick={() => { if (window.confirm("Effacer ma progression et mes brouillons sur cet appareil ?")) { clearLocalProgress(); setItems(listKeys()); setDone(true); } }}>Effacer ma progression et mes brouillons</button>
          <p className="mt-2 text-xs text-[#3f5a56]">Le thème et l'avertissement médical lu ne sont pas effacés. Vous pouvez aussi vider le stockage du site depuis les réglages de votre navigateur.</p>
          {done && <p role="status" className="mt-3 text-sm font-semibold text-[#1d5c4d]">Progression effacée sur cet appareil.</p>}
        </div>
      </section>
    </ClinicalShell>
  );
}
