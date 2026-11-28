import { describe, expect, it } from "vitest";
import { addDays, budget, checkFlow, diagnosticAccuracySample, inflateForDropout, invNorm, nonInferiorityBinary, randomizationList, reconcile, saeDeadlines, SAE_DEFAULTS, visitSchedule, wilsonCI } from "./extTools";
describe("extTools", () => {
  it("quantile normal", () => { expect(invNorm(0.975)).toBeCloseTo(1.95996, 4); expect(invNorm(0.8)).toBeCloseTo(0.84162, 4); });
  it("Wilson 10/100", () => { const r = wilsonCI(10, 100); expect(r.ok && +r.low.toFixed(4)).toBe(0.0552); expect(r.ok && +r.high.toFixed(4)).toBe(0.1744); });
  it("Wilson refuse x>n", () => { expect(wilsonCI(11, 10).ok).toBe(false); });
  it("perdus de vue", () => { const r = inflateForDropout(100, 20); expect(r.ok && r.enrol).toBe(125); expect(inflateForDropout(100, 100).ok).toBe(false); });
  it("non-infériorité binaire", () => { const r = nonInferiorityBinary(0.8, 0.8, 0.1, 0.025, 0.8); expect(r.ok && r.perArm).toBe(252); expect(nonInferiorityBinary(0.8, 0.5, 0.1, 0.025, 0.8).ok).toBe(false); });
  it("exactitude diagnostique (Buderer)", () => { const r = diagnosticAccuracySample(0.9, 0.9, 0.1, 0.05); expect(r.ok && r.cases).toBe(139); expect(r.ok && r.total).toBe(1390); });
  it("randomisation : blocs équilibrés et reproductible", () => {
    const a = randomizationList(["A", "B"], [1, 1], [4], 20, ["S1", "S2"], 42), b = randomizationList(["A", "B"], [1, 1], [4], 20, ["S1", "S2"], 42), c = randomizationList(["A", "B"], [1, 1], [4], 20, ["S1", "S2"], 43);
    expect(a.ok && b.ok && c.ok).toBe(true); if (!(a.ok && b.ok && c.ok)) return;
    expect(a.rows).toEqual(b.rows); expect(a.rows).not.toEqual(c.rows); expect(a.rows).toHaveLength(40);
    for (const s of ["S1", "S2"]) { const rows = a.rows.filter(r => r.stratum === s); expect(rows.filter(r => r.arm === "A").length).toBe(10); }
  });
  it("randomisation : refuse bloc incompatible avec le ratio", () => { expect(randomizationList(["A", "B"], [2, 1], [4], 10, [], 1).ok).toBe(false); expect(randomizationList(["A", "B"], [2, 1], [6], 12, [], 1).ok).toBe(true); });
  it("flux CONSORT", () => {
    expect(checkFlow({ assessed: 100, excluded: 20, randomised: 80, arms: [{ name: "A", allocated: 40, received: 39, lost: 3, analysed: 37 }, { name: "B", allocated: 40, received: 40, lost: 2, analysed: 38 }] })).toEqual([]);
    expect(checkFlow({ assessed: 100, excluded: 10, randomised: 80, arms: [{ name: "A", allocated: 40, received: 41, lost: 3, analysed: 39 }, { name: "B", allocated: 40, received: 40, lost: 2, analysed: 38 }] }).length).toBe(3);
  });
  it("réconciliation produit", () => {
    const r = reconcile({ received: 100, dispensed: 60, returnedByParticipants: 5, destroyed: 10, returnedToSponsor: 5, lostOrDamaged: 2, counted: 28 }); expect(r.ok && r.expected).toBe(28); expect(r.ok && r.discrepancy).toBe(0);
    expect(reconcile({ received: 10, dispensed: 20, returnedByParticipants: 0, destroyed: 0, returnedToSponsor: 0, lostOrDamaged: 0, counted: 0 }).ok).toBe(false);
  });
  it("dates et délais SAE", () => {
    expect(addDays("2026-02-27", 2)).toBe("2026-03-01"); expect(addDays("2026-02-30", 1)).toBeNull();
    const r = saeDeadlines("2026-11-01", "mortel-menace", SAE_DEFAULTS); expect(r.ok && r.initial).toBe("2026-11-08"); expect(r.ok && r.complete).toBe("2026-11-16");
    const o = saeDeadlines("2026-11-01", "autre-grave", SAE_DEFAULTS); expect(o.ok && o.initial).toBe("2026-11-16"); expect(saeDeadlines("x", "autre-grave", SAE_DEFAULTS).ok).toBe(false);
  });
  it("budget", () => {
    const r = budget([{ label: "Visite", unit: 10, qty: 5 }], [{ label: "Formation", unit: 100, qty: 2 }], 20, 10, 5); expect(r.ok).toBe(true); if (!r.ok) return;
    expect(r.variable).toBe(1000); expect(r.fixedTotal).toBe(200); expect(r.overhead).toBeCloseTo(120); expect(r.contingency).toBeCloseTo(66); expect(r.total).toBeCloseTo(1386);
    expect(budget([], [], 0, 0, 0).ok).toBe(false);
  });
  it("calendrier des visites", () => {
    const r = visitSchedule("2026-01-01", [{ name: "J7", day: 7, before: 1, after: 2 }]); expect(r.ok && r.rows[0]).toEqual({ name: "J7", target: "2026-01-08", earliest: "2026-01-07", latest: "2026-01-10" });
    expect(visitSchedule("bad", [{ name: "x", day: 1, before: 0, after: 0 }]).ok).toBe(false);
  });
});
