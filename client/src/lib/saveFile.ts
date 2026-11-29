// Export local : téléchargement + secours (partage, ouverture, copie). Rien n'est envoyé.
export const EXPORT_EVENT = "kk-export-ready";
export function saveFile(name: string, text: string, mime = "application/json"): void {
  try {
    const blob = new Blob([text], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener"; a.style.display = "none";
    document.body.appendChild(a); a.click();
    window.setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 60000);
  } catch { /* le panneau de secours reste disponible */ }
  window.dispatchEvent(new CustomEvent(EXPORT_EVENT, { detail: { name, text, mime } }));
}
