import { describe, expect, it } from "vitest";
import { calculateWindow as frWindow } from "@/lib/visitCalc";
import { calculateWindow as enWindow, buildCapa } from "@/lib/en/visitCalcEn";
import { feasibility as frFeas, defaultCriteria as frCrit, criticality as frCrt } from "@/lib/opsTools";
import { feasibility as enFeas, defaultCriteria as enCrit, criticality as enCrt, risksToCsv, validateRisk, LEVEL_EN } from "@/lib/en/opsToolsEn";
import { simulateEnrollment as frSim } from "@/lib/enrollment";
import { simulateEnrollment as enSim } from "@/lib/en/enrollmentEn";
import { CHECKLISTS as FR } from "@/lib/checklists";
import { CHECKLISTS as EN } from "@/lib/en/checklistsEn";
import * as FX from "@/lib/extTools";
import * as EX from "@/lib/en/extToolsEn";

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
  it("extended tools compute exactly like the French originals", () => {
    expect(EX.wilsonCI(10, 100, 0.95)).toEqual(FX.wilsonCI(10, 100, 0.95));
    expect(EX.inflateForDropout(200, 15)).toEqual(FX.inflateForDropout(200, 15));
    expect(EX.nonInferiorityBinary(0.8, 0.8, 0.1, 0.025, 0.8)).toEqual(FX.nonInferiorityBinary(0.8, 0.8, 0.1, 0.025, 0.8));
    expect(EX.diagnosticAccuracySample(0.9, 0.9, 0.1, 0.05)).toEqual(FX.diagnosticAccuracySample(0.9, 0.9, 0.1, 0.05));
    const ra = FX.randomizationList(["A", "B"], [1, 1], [4, 6], 24, ["S1", "S2"], 2026), rb = EX.randomizationList(["A", "B"], [1, 1], [4, 6], 24, ["S1", "S2"], 2026);
    expect(ra.ok && rb.ok && JSON.stringify(ra.rows) === JSON.stringify(rb.rows)).toBe(true);
    if (rb.ok) expect(EX.randToCsv(rb.rows).split("\n")[0]).toContain("order;stratum;block;arm");
    const f = { assessed: 100, excluded: 20, randomised: 80, arms: [{ name: "A", allocated: 40, received: 39, lost: 3, analysed: 37 }, { name: "B", allocated: 40, received: 40, lost: 2, analysed: 38 }] };
    expect(EX.checkFlow(f)).toEqual(FX.checkFlow(f));
    expect(EX.checkFlow({ ...f, excluded: 5 }).length).toBe(FX.checkFlow({ ...f, excluded: 5 }).length);
    const ac = { received: 100, dispensed: 60, returnedByParticipants: 5, destroyed: 10, returnedToSponsor: 5, lostOrDamaged: 2, counted: 28 };
    expect(EX.reconcile(ac)).toEqual(FX.reconcile(ac));
    expect(EX.saeDeadlines("2026-11-01", "mortel-menace", EX.SAE_DEFAULTS)).toEqual(FX.saeDeadlines("2026-11-01", "mortel-menace", FX.SAE_DEFAULTS));
    const bl = [{ label: "v", unit: 25000, qty: 12 }];
    expect(EX.budget(bl, bl, 120, 10, 5)).toEqual(FX.budget(bl, bl, 120, 10, 5));
    const vs = [{ name: "V1", day: 7, before: 1, after: 2 }];
    expect(EX.visitSchedule("2026-01-05", vs)).toEqual(FX.visitSchedule("2026-01-05", vs));
    const bad = EX.wilsonCI(5, 0, 0.95); expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toBe("Enter whole numbers: 0 ≤ events ≤ total, total > 0.");
  });
});
