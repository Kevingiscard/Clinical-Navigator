// Sauvegarde portable du brouillon de l'atelier. Tout reste dans le navigateur : aucun envoi.
export const BACKUP_KIND = "kakelab-trial-design-draft";
export const MAX_BACKUP_BYTES = 200_000;
const MAX_STRING = 20_000;
const MAX_KEYS = 120;
const KEY_RE = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;
const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);

export type DraftValue = string | number | boolean;

export function buildBackup(data: Record<string, unknown>, lang: "fr" | "en", now = new Date()): string {
  const clean: Record<string, DraftValue> = {};
  for (const [k, v] of Object.entries(data)) if (KEY_RE.test(k) && !FORBIDDEN.has(k) && (typeof v === "string" || typeof v === "boolean" || (typeof v === "number" && Number.isFinite(v)))) clean[k] = v;
  return JSON.stringify({ kind: BACKUP_KIND, version: 1, lang, exportedAt: now.toISOString(), data: clean }, null, 2);
}

export type ParseResult = { ok: true; data: Record<string, DraftValue>; ignored: number } | { ok: false; error: "size" | "json" | "kind" | "empty" };

/** Valide un fichier importé. Ne garde que les clés connues (allowedKeys) dont le type correspond à la valeur actuelle. */
export function parseBackup(text: string, allowedKeys: Record<string, unknown>): ParseResult {
  if (text.length > MAX_BACKUP_BYTES) return { ok: false, error: "size" };
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { return { ok: false, error: "json" }; }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ok: false, error: "kind" };
  const root = parsed as Record<string, unknown>;
  if (root.kind !== BACKUP_KIND || root.version !== 1 || !root.data || typeof root.data !== "object" || Array.isArray(root.data)) return { ok: false, error: "kind" };
  const entries = Object.entries(root.data as Record<string, unknown>);
  if (entries.length > MAX_KEYS) return { ok: false, error: "kind" };
  const data: Record<string, DraftValue> = {};
  let ignored = 0;
  for (const [k, v] of entries) {
    const known = Object.prototype.hasOwnProperty.call(allowedKeys, k);
    const expected = known ? typeof allowedKeys[k] : "";
    const okType = typeof v === expected && (typeof v !== "string" || v.length <= MAX_STRING) && (typeof v !== "number" || Number.isFinite(v));
    if (KEY_RE.test(k) && !FORBIDDEN.has(k) && known && okType) data[k] = v as DraftValue; else ignored++;
  }
  if (Object.keys(data).length === 0) return { ok: false, error: "empty" };
  return { ok: true, data, ignored };
}
