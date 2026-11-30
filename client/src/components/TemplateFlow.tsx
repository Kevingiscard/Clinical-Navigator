// Schéma d'un modèle : les éléments sont lus dans le résumé du document lui-même
// (ex. « Tracer chaque tâche déléguée : personne, qualification, période et signatures. »).
// Rien n'est ajouté : un résumé sans liste après « : » n'affiche pas de schéma.
export function templateSteps(summary: string): string[] {
  const i = summary.indexOf(":");
  if (i < 0) return [];
  const parts = summary
    .slice(i + 1)
    .replace(/\.\s*$/, "")
    .split(/,\s+|\s+et\s+|\s+and\s+/i)
    .map(s => s.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts : [];
}

export function TemplateFlow({ summary, label }: { summary: string; label: string }) {
  const steps = templateSteps(summary);
  if (!steps.length) return null;
  return (
    <ol aria-label={label} className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-2 text-xs text-[#23464a]">
      {steps.map((s, k) => (
        <li key={s} className="flex items-center gap-1">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfe3db] bg-[#f3f9f6] py-1 pl-1 pr-2">
            <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#1c7566] text-[11px] font-bold text-white">{k + 1}</span>
            <span>{s}</span>
          </span>
          {k < steps.length - 1 && (
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7aa89c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          )}
        </li>
      ))}
    </ol>
  );
}
