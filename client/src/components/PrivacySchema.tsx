const T = {
  fr: {
    title: "Schéma : où vont vos données ?",
    alt: "Schéma en 4 lignes. Ce que vous saisissez reste dans votre navigateur. Un export crée un fichier sur votre appareil. L'hébergeur peut tenir des journaux techniques d'accès, hors de notre contrôle. Il n'y a ni compte, ni cookie, ni service tiers mesuré sur les pages testées.",
    rows: [["Ce que vous saisissez", "reste dans votre navigateur", "#e3f0ec"], ["Un export", "fichier sur votre appareil", "#edf5f1"], ["L'hébergeur du site", "peut garder des journaux techniques d'accès", "#fdf1e3"], ["Compte, cookie, tiers", "aucun sur les pages testées", "#e3f0ec"]],
    note: "Les points qu'un juriste doit valider sont listés dans les sections ci-dessus. Ce schéma résume, il ne remplace pas le texte.",
  },
  en: {
    title: "Diagram: where does your data go?",
    alt: "Four-line diagram. What you type stays in your browser. An export creates a file on your device. The host may keep technical access logs, outside our control. There is no account, no cookie and no third-party service measured on the tested pages.",
    rows: [["What you type", "stays in your browser", "#e3f0ec"], ["An export", "a file on your device", "#edf5f1"], ["The site host", "may keep technical access logs", "#fdf1e3"], ["Account, cookie, third party", "none on the tested pages", "#e3f0ec"]],
    note: "The points a lawyer must validate are listed in the sections above. This diagram summarises the text, it does not replace it.",
  },
} as const;

export function PrivacySchema({ lang }: { lang: "fr" | "en" }) {
  const t = T[lang];
  return <section className="container max-w-3xl py-6" aria-label={t.title}>
    <h2 className="text-xl font-bold text-[#0d2b36]">{t.title}</h2>
    <svg role="img" aria-label={t.alt} viewBox="0 0 360 250" className="mx-auto mt-3 h-auto w-full max-w-sm">
      {t.rows.map(([a, b, c], i) => <g key={i} transform={`translate(10 ${i * 62 + 4})`}>
        <rect width="340" height="46" rx="10" fill={c} stroke="#1c7566" strokeWidth="1.5" />
        <text x="14" y="20" fontSize="14" fontWeight="700" fill="#0d2b36">{a}</text>
        <text x="14" y="37" fontSize="12" fill="#24494a">{b}</text>
      </g>)}
    </svg>
    <p className="mt-2 text-sm text-[#4f6560]">{t.note}</p>
  </section>;
}
