import { describe, expect, it } from "vitest";
import { identifierMessage, scanIdentifiers } from "./identifierFilter";

describe("scanIdentifiers", () => {
  it("accepte un texte de recherche ordinaire", () => {
    expect(scanIdentifiers("Lors de la revue de screening, un critère d'éligibilité semble non respecté.").ok).toBe(true);
    expect(scanIdentifiers("").ok).toBe(true);
  });

  it("accepte les références usuelles du domaine", () => {
    expect(scanIdentifiers("Selon la loi 2010-40 et ICH E6(R3), SPIRIT 2025, avec n = 120 participants.").ok).toBe(true);
    expect(scanIdentifiers("Version 4.1.0, préparée le 21/11/2026 pour la visite.").ok).toBe(true);
  });

  it("refuse une adresse courriel", () => {
    const r = scanIdentifiers("Contactez jean.dupont@example.org pour le dossier.");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.kinds).toContain("courriel");
  });

  it("refuse un numéro de téléphone ou de dossier", () => {
    expect(scanIdentifiers("Appeler le 01 97 45 23 10 88.").ok).toBe(false);
    expect(scanIdentifiers("IPP 202600123456.").ok).toBe(false);
    expect(scanIdentifiers("+22997124578").ok).toBe(false);
  });

  it("refuse une date de naissance déclarée", () => {
    expect(scanIdentifiers("Participant né le 12/03/1987.").ok).toBe(false);
    expect(scanIdentifiers("date de naissance : 3 avril 1990".replace("avril", "04")).ok).toBe(false);
  });

  it("refuse un nom après civilité ou étiquette", () => {
    expect(scanIdentifiers("Le Dr Hounkpatin a validé.").ok).toBe(false);
    expect(scanIdentifiers("Nom : Ahouansou").ok).toBe(false);
    expect(scanIdentifiers("patient: Koffi").ok).toBe(false);
  });

  it("produit un message d'erreur lisible", () => {
    const r = scanIdentifiers("né le 01/01/1990, tél 01974523108");
    expect(r.ok).toBe(false);
    if (!r.ok) {
      const msg = identifierMessage(r.kinds);
      expect(msg).toContain("date de naissance");
      expect(msg).toContain("ni conservé ni envoyé");
    }
  });
});
