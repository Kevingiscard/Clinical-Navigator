const T = {
  fr: {
    sum: "Schéma : que se passe-t-il quand j'exporte ?",
    alt: "Schéma en 5 étapes. 1, votre brouillon dans le navigateur. 2, le bouton Exporter crée un fichier .json sur votre appareil. 3, le fichier se range dans le dossier Téléchargements ou l'application Fichiers, selon l'appareil. 4, le fichier contient vos champs saisis, la langue et la date d'export. 5, rien n'est envoyé à un serveur.",
    steps: [["1 · Brouillon", "dans votre navigateur"], ["2 · Exporter", "crée un fichier .json"], ["3 · Où ?", "Téléchargements ou Fichiers"], ["4 · Contenu", "vos champs, langue, date"], ["5 · Envoi", "aucun, pas de serveur"]],
    notes: ["Sur téléphone : si rien ne se télécharge, utilisez Partager, Ouvrir dans un onglet ou Copier le texte.", "Pour retrouver le fichier : ouvrez le dossier Téléchargements ou l'application Fichiers de votre appareil et cherchez « .json ».", "Le fichier contient ce que vous avez saisi dans l'atelier, la langue et la date. N'y mettez aucune donnée patient.", "Ce qui n'est pas envoyé : le fichier et le brouillon restent sur votre appareil. Pour restaurer, utilisez Importer un brouillon."],
  },
  en: {
    sum: "Diagram: what happens when I export?",
    alt: "Five-step diagram. 1, your draft in the browser. 2, the Export button creates a .json file on your device. 3, the file goes to the Downloads folder or the Files app, depending on the device. 4, the file holds the fields you typed, the language and the export date. 5, nothing is sent to a server.",
    steps: [["1 · Draft", "in your browser"], ["2 · Export", "creates a .json file"], ["3 · Where?", "Downloads or Files"], ["4 · Content", "your fields, language, date"], ["5 · Sending", "none, no server"]],
    notes: ["On a phone: if nothing downloads, use Share, Open in a tab or Copy the text.", "To find the file: open the Downloads folder or the Files app on your device and look for \".json\".", "The file holds what you typed in the studio, the language and the date. Do not put any patient data in it.", "What is not sent: the file and the draft stay on your device. To restore, use Import a draft."],
  },
} as const;

export function ExportSchema({ lang }: { lang: "fr" | "en" }) {
  const t = T[lang];
  const fills = ["#edf5f1", "#e3f0ec", "#edf5f1", "#e3f0ec", "#fdf1e3"];
  return <details className="w-full rounded-xl border border-[#c9ddd6] bg-white p-3" data-cn-nofold="1">
    <summary className="cursor-pointer text-sm font-semibold text-[#24494a]">{t.sum}</summary>
    <svg role="img" aria-label={t.alt} viewBox="0 0 360 340" className="mx-auto mt-3 h-auto w-full max-w-sm">
      {t.steps.map(([a, b], i) => <g key={i} transform={`translate(10 ${i * 62 + 4})`}>
        <rect width="340" height="46" rx="10" fill={fills[i]} stroke="#1c7566" strokeWidth="1.5" />
        <text x="14" y="20" fontSize="14" fontWeight="700" fill="#0d2b36">{a}</text>
        <text x="14" y="37" fontSize="12" fill="#24494a">{b}</text>
        {i < 4 ? <path d="M170 48v10m-4-4 4 4 4-4" stroke="#1c7566" strokeWidth="2" fill="none" /> : null}
      </g>)}
      <text x="10" y="334" fontSize="12" fill="#4f6560">{lang === "fr" ? "Tout se passe sur votre appareil." : "Everything happens on your device."}</text>
    </svg>
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#365456]">{t.notes.map(n => <li key={n}>{n}</li>)}</ul>
  </details>;
}
