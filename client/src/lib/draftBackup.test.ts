import { describe, expect, it } from "vitest";
import { buildBackup, MAX_BACKUP_BYTES, parseBackup } from "./draftBackup";

const current = { title: "", objective: "", n: 0, blind: false };
describe("draftBackup", () => {
  it("fait un aller-retour", () => {
    const txt = buildBackup({ title: "Essai test", n: 12, blind: true, nested: { a: 1 } }, "fr", new Date("2026-11-29T12:00:00Z"));
    const r = parseBackup(txt, current);
    expect(r).toEqual({ ok: true, data: { title: "Essai test", n: 12, blind: true }, ignored: 0 });
  });
  it("refuse un fichier trop gros, invalide ou d'un autre type", () => {
    expect(parseBackup("x".repeat(MAX_BACKUP_BYTES + 1), current)).toEqual({ ok: false, error: "size" });
    expect(parseBackup("{pas du json", current)).toEqual({ ok: false, error: "json" });
    expect(parseBackup(JSON.stringify({ kind: "autre", version: 1, data: {} }), current)).toEqual({ ok: false, error: "kind" });
    expect(parseBackup("[]", current)).toEqual({ ok: false, error: "kind" });
  });
  it("ignore les clés inconnues, les mauvais types et __proto__", () => {
    const txt = '{"kind":"kakelab-trial-design-draft","version":1,"data":{"title":"ok","n":"pas un nombre","evil":"x","__proto__":{"polluted":true}}}';
    const r = parseBackup(txt, current);
    expect(r).toEqual({ ok: true, data: { title: "ok" }, ignored: 3 });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
  it("refuse un fichier sans aucune valeur utilisable", () => {
    expect(parseBackup(JSON.stringify({ kind: "kakelab-trial-design-draft", version: 1, data: { zzz: "a" } }), current)).toEqual({ ok: false, error: "empty" });
  });
});
