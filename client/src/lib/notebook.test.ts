import { beforeEach, describe, expect, it } from "vitest";
import { MAX_COPIES, NOTEBOOK_COPIES_KEY, NOTEBOOK_KEY, exportNotebookText, loadCopies, loadNotebook, parseNotebookText, saveNotebookSection } from "./notebook";

// localStorage n'existe pas sous vitest node : double minimal en mémoire.
const store = new Map<string, string>();
(globalThis as { window?: unknown }).window = {
  localStorage: {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  },
};

beforeEach(() => store.clear());

describe("carnet du navigateur", () => {
  it("conserve une section et la relit", () => {
    saveNotebookSection("probleme", { situation: "Revue de screening", problem: "Critère non respecté" }, new Date("2026-12-01T20:00:00Z"));
    const nb = loadNotebook();
    expect(nb.probleme?.situation).toBe("Revue de screening");
    expect(nb.updatedAt).toBe("2026-12-01T20:00:00.000Z");
  });

  it("garde au plus 8 copies tournantes, sans doublon consécutif", () => {
    for (let i = 0; i < 12; i++) saveNotebookSection("quiz", { qi: i }, new Date(`2026-12-01T20:${String(i).padStart(2, "0")}:00Z`));
    saveNotebookSection("quiz", { qi: 11 });
    const copies = loadCopies();
    expect(copies.length).toBe(MAX_COPIES);
    expect(store.get(NOTEBOOK_COPIES_KEY)).toBeDefined();
    expect((copies[0].data.quiz as { qi: number }).qi).toBe(11);
  });

  it("exporte puis restaure le carnet", () => {
    saveNotebookSection("probleme", { situation: "S", problem: "P" });
    saveNotebookSection("quiz", { score1: 3 });
    const text = exportNotebookText();
    const parsed = parseNotebookText(text);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.carnet.probleme?.problem).toBe("P");
      expect(parsed.carnet.quiz?.score1).toBe(3);
    }
  });

  it("rejette les fichiers invalides", () => {
    expect(parseNotebookText("pas du json").error).toBe("json");
    expect(parseNotebookText(JSON.stringify({ kind: "autre", version: 1, carnet: {} })).error).toBe("kind");
    expect(parseNotebookText(JSON.stringify({ kind: "kakelab-carnet", version: 1, carnet: {} })).error).toBe("empty");
    expect(parseNotebookText("x".repeat(200_001)).error).toBe("size");
  });

  it("ignore les clés inconnues ou mal typées à l'import", () => {
    const text = JSON.stringify({ kind: "kakelab-carnet", version: 1, carnet: { quiz: { score1: 2, "__proto__": "x", hacker: { evil: 1 } } } });
    const parsed = parseNotebookText(text);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.carnet.quiz?.score1).toBe(2);
      expect(parsed.carnet.quiz?.hacker).toBeUndefined();
      expect(Object.keys(parsed.carnet.quiz!)).not.toContain("__proto__");
    }
  });

  it("persiste sous la clé prévue", () => {
    saveNotebookSection("atelier", { title: "Mon essai" });
    expect(store.get(NOTEBOOK_KEY)).toContain("Mon essai");
  });
});

it("conserve la section atelier imbriquée (map de maps de chaînes) à l'export et à l'import", () => {
  saveNotebookSection("atelier", { question: { question: "La rétention à 12 mois", primary: "" }, design: { type: "Essai randomisé" } });
  const text = exportNotebookText();
  const parsed = parseNotebookText(text);
  expect(parsed.ok).toBe(true);
  if (parsed.ok) {
    const atelier = parsed.carnet.atelier as Record<string, Record<string, string>>;
    expect(atelier.question.question).toBe("La rétention à 12 mois");
    expect(atelier.design.type).toBe("Essai randomisé");
  }
});

it("rejette les valeurs non textuelles dans une map imbriquée", () => {
  const text = JSON.stringify({ kind: "kakelab-carnet", version: 1, exportedAt: "", carnet: { atelier: { question: { bad: 42 }, ok: { good: "oui" } } } });
  const parsed = parseNotebookText(text);
  expect(parsed.ok).toBe(true);
  if (parsed.ok) {
    const atelier = parsed.carnet.atelier as Record<string, unknown>;
    expect(atelier.question).toBeUndefined();
    expect(atelier.ok).toEqual({ good: "oui" });
  }
});
