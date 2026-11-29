// English copy of visitCalc.ts: same logic, English messages.
// Dates are handled at noon UTC to avoid time zone or daylight saving shifts.

export type DayMode = "calendaires" | "ouvres";
export type VisitWindow = { min: string; max: string; explication: string[] };

const DAY = 86_400_000;
const parse = (iso: string): Date | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date : null;
};
const fmt = (d: Date) => d.toISOString().slice(0, 10);
const isOpen = (d: Date, off: Set<string>) => d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && !off.has(fmt(d));

/** Shifts a date by n working days (Monday to Friday, excluding the excluded dates). n can be negative. */
export function shiftOpenDays(start: Date, n: number, off: Set<string>): Date {
  const step = n < 0 ? -1 : 1;
  let left = Math.abs(n);
  let current = new Date(start.getTime());
  while (left > 0) {
    current = new Date(current.getTime() + step * DAY);
    if (isOpen(current, off)) left -= 1;
  }
  return current;
}

export function calculateWindow(reference: string, lower: number, upper: number, mode: DayMode, excluded: string[] = []): { ok: true; value: VisitWindow } | { ok: false; error: string } {
  const base = parse(reference);
  if (!base) return { ok: false, error: "Enter a valid date." };
  if (!Number.isInteger(lower) || !Number.isInteger(upper)) return { ok: false, error: "The window limits must be whole numbers of days." };
  if (Math.abs(lower) > 365 || Math.abs(upper) > 365) return { ok: false, error: "The limits must stay between -365 and 365 days." };
  if (lower > upper) return { ok: false, error: "The lower limit cannot be greater than the upper limit." };
  const off = new Set<string>();
  for (const item of excluded) {
    if (!parse(item)) return { ok: false, error: `Invalid excluded date: ${item}.` };
    off.add(item);
  }
  const min = mode === "ouvres" ? shiftOpenDays(base, lower, off) : new Date(base.getTime() + lower * DAY);
  const max = mode === "ouvres" ? shiftOpenDays(base, upper, off) : new Date(base.getTime() + upper * DAY);
  const unit = mode === "ouvres" ? "working days (Monday to Friday, excluding the excluded dates)" : "calendar days";
  return { ok: true, value: { min: fmt(min), max: fmt(max), explication: [
    `Reference date: ${reference}.`,
    `Lower limit: ${lower >= 0 ? "+" : ""}${lower} ${unit}, which is ${fmt(min)}.`,
    `Upper limit: ${upper >= 0 ? "+" : ""}${upper} ${unit}, which is ${fmt(max)}.`,
    "The limits, the type of days and the excluded days must come from the study protocol.",
  ] } };
}

export const capaSteps = [
  "Describe the facts and the scope, with no data that could identify a participant.",
  "Secure the situation if a risk is identified.",
  "Gather the available elements.",
  "Analyse the causes with the competent roles (for example the 5 whys method).",
  "Define the corrective and preventive actions.",
  "Assign an owner and a due date to each action.",
  "Check effectiveness according to the applicable quality process.",
];
export const capaWarning = "This template does not replace the CAPA procedure that applies in your organisation.";
export function buildCapa(issue: string): { ok: true; steps: string[]; warning: string } | { ok: false; error: string } {
  const text = issue.trim();
  if (text.length < 10) return { ok: false, error: "Describe the problem in at least 10 characters." };
  if (text.length > 1000) return { ok: false, error: "The description must not exceed 1000 characters." };
  return { ok: true, steps: capaSteps, warning: capaWarning };
}
