// English copy of opsTools.ts: same logic, English messages.
// Nothing is sent. The thresholds are educational.

export type Level = "faible" | "modéré" | "élevé" | "critique";
export type Risk = { id: string; label: string; p: number; i: number; d: number; control: string; rp: number; ri: number; rd: number };

const inRange = (n: number) => Number.isInteger(n) && n >= 1 && n <= 5;
export const criticality = (p: number, i: number, d: number): number | null => (inRange(p) && inRange(i) && inRange(d) ? p * i * d : null);
/** Educational thresholds on the product probability x impact x detectability (1 to 125). */
export const LEVEL_EN: Record<Level, string> = { faible: "low", "modéré": "moderate", "élevé": "high", critique: "critical" };
export function levelOf(score: number): Level {
  if (score <= 12) return "faible";
  if (score <= 40) return "modéré";
  if (score <= 75) return "élevé";
  return "critique";
}
export function validateRisk(r: Pick<Risk, "label" | "p" | "i" | "d" | "rp" | "ri" | "rd">): string | null {
  if (r.label.trim().length < 3) return "Describe the risk in at least 3 characters.";
  if (r.label.length > 200) return "The risk description must not exceed 200 characters.";
  if (![r.p, r.i, r.d, r.rp, r.ri, r.rd].every(inRange)) return "Each score must be a whole number from 1 to 5.";
  return null;
}
const csvCell = (v: string | number) => {
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // avoids interpretation as a spreadsheet formula
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export function risksToCsv(risks: Risk[]): string {
  const head = ["Risk", "Probability", "Impact", "Detectability", "Criticality", "Level", "Control measure", "Residual criticality", "Residual level"];
  const rows = risks.map(r => {
    const c = r.p * r.i * r.d, rc = r.rp * r.ri * r.rd;
    return [r.label, r.p, r.i, r.d, c, LEVEL_EN[levelOf(c)], r.control, rc, LEVEL_EN[levelOf(rc)]].map(csvCell).join(";");
  });
  return [head.join(";"), ...rows].join("\n");
}

export type Criterion = { id: string; label: string; weight: number; score: number };
export const defaultCriteria = (): Criterion[] => [
  { id: "pop", label: "Accessible eligible population", weight: 5, score: 0 },
  { id: "team", label: "Available and trained team", weight: 4, score: 0 },
  { id: "equip", label: "Suitable equipment and premises", weight: 3, score: 0 },
  { id: "exp", label: "Comparable research experience", weight: 3, score: 0 },
  { id: "delay", label: "Realistic contracting timelines", weight: 2, score: 0 },
];
/** Weighted score in percent: sum(weight x score) / (5 x sum of weights). */
export function feasibility(criteria: Criterion[]): { ok: true; percent: number; lines: { label: string; share: number }[] } | { ok: false; error: string } {
  if (!criteria.length) return { ok: false, error: "Add at least one criterion." };
  for (const c of criteria) {
    if (!c.label.trim()) return { ok: false, error: "Each criterion must have a name." };
    if (!Number.isInteger(c.weight) || c.weight < 0 || c.weight > 5) return { ok: false, error: `The weight of "${c.label}" must be a whole number from 0 to 5.` };
    if (!Number.isInteger(c.score) || c.score < 0 || c.score > 5) return { ok: false, error: `The score of "${c.label}" must be a whole number from 0 to 5.` };
  }
  const totalWeight = criteria.reduce((a, c) => a + c.weight, 0);
  if (totalWeight === 0) return { ok: false, error: "At least one criterion must have a weight above 0." };
  const sum = criteria.reduce((a, c) => a + c.weight * c.score, 0);
  const percent = Math.round((sum / (5 * totalWeight)) * 1000) / 10;
  return { ok: true, percent, lines: criteria.map(c => ({ label: c.label, share: Math.round((c.weight * c.score / (5 * totalWeight)) * 1000) / 10 })) };
}

export type ActionItem = { id: string; label: string; owner: string; due: string; priority: "haute" | "normale" | "basse"; done: boolean };
export function validateAction(a: Pick<ActionItem, "label" | "due">): string | null {
  if (a.label.trim().length < 3) return "Describe the action in at least 3 characters.";
  if (a.label.length > 200) return "The action must not exceed 200 characters.";
  if (a.due && !/^\d{4}-\d{2}-\d{2}$/.test(a.due)) return "The due date must be a valid date.";
  return null;
}
export const isOverdue = (a: ActionItem, today: string) => !a.done && !!a.due && a.due < today;
