// Carnet conservé dans le navigateur : question et situation du parcours guidé,
// réponses au quiz, brouillon d'atelier. Rien n'est envoyé. Copies tournantes
// (8 au plus), export et restauration par fichier JSON, dans l'esprit de
// draftBackup.ts (validation stricte, aucune clé inconnue).

export const NOTEBOOK_KEY = "kakelab-carnet-v1";
export const NOTEBOOK_COPIES_KEY = "kakelab-carnet-copies-v1";
export const NOTEBOOK_KIND = "kakelab-carnet";
export const MAX_COPIES = 8;
const MAX_TEXT = 200_000;

export type NotebookSection = "probleme" | "quiz" | "atelier";
export type Notebook = { version: 1; updatedAt: string } & Partial<Record<NotebookSection, Record<string, unknown>>>;
export type NotebookCopy = { at: string; data: Notebook };

function read<T>(key: string, fallback: T): T {
  try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; }
}
function write(key: string, value: unknown): void {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ }
}

export function loadNotebook(): Notebook {
  const n = read<unknown>(NOTEBOOK_KEY, null);
  if (!n || typeof n !== "object" || Array.isArray(n)) return { version: 1, updatedAt: "" };
  const src = n as Record<string, unknown>;
  const out: Notebook = { version: 1, updatedAt: typeof src.updatedAt === "string" ? src.updatedAt : "" };
  for (const section of ["probleme", "quiz", "atelier"] as const) {
    const v = src[section];
    if (v && typeof v === "object" && !Array.isArray(v)) out[section] = v as Record<string, unknown>;
  }
  return out;
}

export function loadCopies(): NotebookCopy[] {
  const c = read<unknown>(NOTEBOOK_COPIES_KEY, []);
  if (!Array.isArray(c)) return [];
  return c.filter((x): x is NotebookCopy => !!x && typeof (x as NotebookCopy).at === "string" && !!(x as NotebookCopy).data).slice(0, MAX_COPIES);
}

/** Enregistre une section du carnet et pousse une copie tournante si le contenu a changé. */
export function saveNotebookSection(section: NotebookSection, data: Record<string, unknown>, now = new Date()): void {
  const nb = loadNotebook();
  const next: Notebook = { ...nb, [section]: data, updatedAt: now.toISOString() };
  write(NOTEBOOK_KEY, next);
  const fingerprint = JSON.stringify(next.probleme) + "|" + JSON.stringify(next.quiz) + "|" + JSON.stringify(next.atelier);
  const copies = loadCopies();
  if (copies.length) {
    const last = copies[0];
    if (JSON.stringify(last.data.probleme) + "|" + JSON.stringify(last.data.quiz) + "|" + JSON.stringify(last.data.atelier) === fingerprint) return;
    // Une frappe continue ne doit pas vider l'historique : 30 s minimum entre deux copies.
    if (now.getTime() - new Date(last.at).getTime() < 30_000) return;
  }
  write(NOTEBOOK_COPIES_KEY, [{ at: next.updatedAt, data: next }, ...copies].slice(0, MAX_COPIES));
}

export function restoreNotebook(data: Notebook): void {
  write(NOTEBOOK_KEY, { version: 1, updatedAt: data.updatedAt || new Date().toISOString(), probleme: data.probleme, quiz: data.quiz, atelier: data.atelier });
}

export function clearNotebook(): void {
  try { window.localStorage.removeItem(NOTEBOOK_KEY); window.localStorage.removeItem(NOTEBOOK_COPIES_KEY); } catch { /* stockage indisponible */ }
}

/** Exporte le carnet en fichier JSON portable. */
export function exportNotebookText(now = new Date()): string {
  return JSON.stringify({ kind: NOTEBOOK_KIND, version: 1, exportedAt: now.toISOString(), carnet: loadNotebook() }, null, 2);
}

export type NotebookParse = { ok: true; carnet: Notebook } | { ok: false; error: "size" | "json" | "kind" | "empty" };

export function parseNotebookText(text: string): NotebookParse {
  if (text.length > MAX_TEXT) return { ok: false, error: "size" };
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { return { ok: false, error: "json" }; }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ok: false, error: "kind" };
  const root = parsed as Record<string, unknown>;
  if (root.kind !== NOTEBOOK_KIND || root.version !== 1 || !root.carnet || typeof root.carnet !== "object" || Array.isArray(root.carnet)) return { ok: false, error: "kind" };
  const src = root.carnet as Record<string, unknown>;
  const carnet: Notebook = { version: 1, updatedAt: typeof src.updatedAt === "string" ? src.updatedAt : "" };
  for (const section of ["probleme", "quiz", "atelier"] as const) {
    const v = src[section];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const entries = Object.entries(v as Record<string, unknown>).filter(([k, val]) => /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(k) && (typeof val === "string" || typeof val === "boolean" || (typeof val === "number" && Number.isFinite(val)) || (Array.isArray(val) && val.every(x => typeof x === "number")) || (typeof val === "object" && val !== null && !Array.isArray(val) && Object.entries(val as Record<string, unknown>).every(([k2, v2]) => /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(k2) && typeof v2 === "string"))));
      carnet[section] = Object.fromEntries(entries) as Record<string, unknown>;
    }
  }
  if (!carnet.probleme && !carnet.quiz && !carnet.atelier) return { ok: false, error: "empty" };
  return { ok: true, carnet };
}
