import { describe, expect, it } from "vitest";
import { calculateWindow as frWindow } from "@/lib/visitCalc";
import { calculateWindow as enWindow, buildCapa } from "@/lib/en/visitCalcEn";
import { feasibility as frFeas, defaultCriteria as frCrit, criticality as frCrt } from "@/lib/opsTools";
import { feasibility as enFeas, defaultCriteria as enCrit, criticality as enCrt, risksToCsv, validateRisk, LEVEL_EN } from "@/lib/en/opsToolsEn";
import { simulateEnrollment as frSim } from "@/lib/enrollment";
import { simulateEnrollment as enSim } from "@/lib/en/enrollmentEn";
import { CHECKLISTS as FR } from "@/lib/checklists";
import { CHECKLISTS as EN } from "@/lib/en/checklistsEn";

describe("English copies compute exactly like the French originals", () => {
  it("visit window", () => {
    for (const mode of ["calendaires", "ouvres"] as const) {
      const a = frWindow("2026-12-24", -2, 5, mode, ["2026-12-25"]); const b = enWindow("2026-12-24", -2, 5, mode, ["2026-12-25"]);
      expect(a.ok && b.ok && a.value.min === b.value.min && a.value.max === b.value.max).toBe(true);
    }
    const bad = enWindow("nope", 0, 1, "calendaires"); expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toBe("Enter a valid date.");
    expect(buildCapa("short").ok).toBe(false);
  });
  it("feasibility and criticality", () => {
    const f = frCrit().map((c, i) => ({ ...c, score: i % 6 })); const e = enCrit().map((c, i) => ({ ...c, score: i % 6 }));
    const a = frFeas(f), b = enFeas(e);
    expect(a.ok && b.ok && a.percent === b.percent).toBe(true);
    expect(frCrt(3, 4, 5)).toBe(enCrt(3, 4, 5));
    expect(LEVEL_EN.critique).toBe("critical");
    expect(validateRisk({ label: "ab", p: 1, i: 1, d: 1, rp: 1, ri: 1, rd: 1 })).toBe("Describe the risk in at least 3 characters.");
    expect(risksToCsv([{ id: "1", label: "x risk", p: 5, i: 5, d: 5, control: "", rp: 1, ri: 1, rd: 1 }]).split("\n")[1]).toContain("critical");
  });
  it("enrolment simulator", () => {
    const i = { completers: 90, centres: 5, screenedPerCentreMonth: 4, screenFailPct: 20, dropoutPct: 10, activationLagMonths: 2 };
    const a = frSim(i), b = enSim(i);
    expect(a.ok && b.ok && a.randomised === b.randomised && a.screened === b.screened && a.monthsToTarget === b.monthsToTarget).toBe(true);
  });
  it("checklists have the same structure", () => {
    expect(EN.map(c => [c.id, c.items.length])).toEqual(FR.map(c => [c.id, c.items.length]));
  });
});
