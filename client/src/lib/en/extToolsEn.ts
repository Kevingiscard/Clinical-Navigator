// English copy of extTools.ts: same pure functions, English messages. Indicative calculations to be validated.
export function invNorm(p: number): number {
  const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924];
  const b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857];
  const c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878];
  const d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742];
  if (!(p > 0 && p < 1)) return NaN;
  const pl = 0.02425;
  if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - pl) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5, r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
const inUnit = (x: number) => Number.isFinite(x) && x > 0 && x < 1;
export type Res<T> = ({ ok: true } & T) | { ok: false; error: string };

export function wilsonCI(x: number, n: number, conf = 0.95): Res<{ p: number; low: number; high: number }> {
  if (!Number.isInteger(x) || !Number.isInteger(n) || n <= 0 || x < 0 || x > n) return { ok: false, error: "Enter whole numbers: 0 ≤ events ≤ total, total > 0." };
  if (!inUnit(conf)) return { ok: false, error: "The confidence level must be between 0 and 1 (exclusive)." };
  const z = invNorm(1 - (1 - conf) / 2), p = x / n, z2 = z * z, den = 1 + z2 / n;
  const centre = (p + z2 / (2 * n)) / den, half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / den;
  return { ok: true, p, low: Math.max(0, centre - half), high: Math.min(1, centre + half) };
}

export function inflateForDropout(n: number, dropoutPct: number): Res<{ enrol: number; extra: number }> {
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: "The starting sample size must be positive." };
  if (!(dropoutPct >= 0 && dropoutPct < 100)) return { ok: false, error: "The loss to follow-up rate must be between 0 and less than 100%." };
  const enrol = Math.ceil(n / (1 - dropoutPct / 100));
  return { ok: true, enrol, extra: enrol - Math.ceil(n) };
}

export function nonInferiorityBinary(pControl: number, pTest: number, margin: number, alphaOneSided: number, power: number): Res<{ perArm: number; total: number }> {
  if (![pControl, pTest].every(inUnit)) return { ok: false, error: "The proportions must be between 0 and 1 (exclusive)." };
  if (!(margin > 0 && margin < 1)) return { ok: false, error: "The margin must be between 0 and 1 (exclusive)." };
  if (!inUnit(alphaOneSided) || !inUnit(power)) return { ok: false, error: "One-sided alpha and power must be between 0 and 1 (exclusive)." };
  const diff = pTest - pControl + margin;
  if (diff <= 0) return { ok: false, error: "Incompatible assumption: the expected difference already exceeds the non-inferiority margin." };
  const z = invNorm(1 - alphaOneSided) + invNorm(power);
  const perArm = Math.ceil((z * z * (pControl * (1 - pControl) + pTest * (1 - pTest))) / (diff * diff));
  return { ok: true, perArm, total: perArm * 2 };
}

export function diagnosticAccuracySample(sens: number, spec: number, prevalence: number, precision: number, conf = 0.95): Res<{ cases: number; nonCases: number; total: number }> {
  if (![sens, spec, prevalence, conf].every(inUnit)) return { ok: false, error: "Sensitivity, specificity, prevalence and confidence must be between 0 and 1 (exclusive)." };
  if (!(precision > 0 && precision < 0.5)) return { ok: false, error: "The precision (half-width) must be between 0 and 0.5 (exclusive)." };
  const z = invNorm(1 - (1 - conf) / 2), z2 = z * z;
  const cases = Math.ceil((z2 * sens * (1 - sens)) / (precision * precision));
  const nonCases = Math.ceil((z2 * spec * (1 - spec)) / (precision * precision));
  const total = Math.max(Math.ceil(cases / prevalence), Math.ceil(nonCases / (1 - prevalence)));
  return { ok: true, cases, nonCases, total };
}

// Permuted-block randomisation list, reproducible (seed). Abstract plan: no participant identifier.
export function mulberry32(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export type RandRow = { seq: number; stratum: string; block: number; arm: string };
export function randomizationList(arms: string[], ratio: number[], blockSizes: number[], perStratum: number, strata: string[], seed: number): Res<{ rows: RandRow[] }> {
  if (arms.length < 2 || arms.some(a => !a.trim())) return { ok: false, error: "Give at least two arms, each with a name." };
  if (ratio.length !== arms.length || ratio.some(r => !Number.isInteger(r) || r < 1)) return { ok: false, error: "The ratio must contain a whole number ≥ 1 per arm." };
  const unit = ratio.reduce((s, r) => s + r, 0);
  if (!blockSizes.length || blockSizes.some(b => !Number.isInteger(b) || b < unit || b % unit !== 0)) return { ok: false, error: `Each block size must be a multiple of ${unit} (sum of the ratio).` };
  if (!Number.isInteger(perStratum) || perStratum < 1 || perStratum > 5000) return { ok: false, error: "The number of slots per stratum must be a whole number between 1 and 5000." };
  if (!Number.isInteger(seed)) return { ok: false, error: "The seed must be a whole number." };
  const names = strata.length ? strata : ["Single"];
  const rand = mulberry32(seed), rows: RandRow[] = []; let seq = 0;
  for (const stratum of names) {
    let made = 0, block = 0;
    while (made < perStratum) {
      const size = blockSizes[Math.floor(rand() * blockSizes.length)], mult = size / unit, items: string[] = [];
      arms.forEach((a, i) => { for (let k = 0; k < ratio[i] * mult; k++) items.push(a); });
      for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
      block++;
      for (const arm of items) { if (made >= perStratum) break; seq++; made++; rows.push({ seq, stratum, block, arm }); }
    }
  }
  return { ok: true, rows };
}
export const randToCsv = (rows: RandRow[]) => ["order;stratum;block;arm", ...rows.map(r => `${r.seq};${r.stratum};${r.block};${r.arm}`)].join("\n");

// Arithmetic consistency of a CONSORT-type flow diagram.
export type Flow = { assessed: number; excluded: number; randomised: number; arms: { name: string; allocated: number; received: number; lost: number; analysed: number }[] };
export function checkFlow(f: Flow): string[] {
  const e: string[] = [];
  const all = [f.assessed, f.excluded, f.randomised, ...f.arms.flatMap(a => [a.allocated, a.received, a.lost, a.analysed])];
  if (all.some(v => !Number.isInteger(v) || v < 0)) return ["All numbers must be whole numbers, zero or above."];
  if (f.assessed !== f.excluded + f.randomised) e.push(`Assessed (${f.assessed}) ≠ excluded (${f.excluded}) + randomised (${f.randomised}).`);
  const sum = f.arms.reduce((s, a) => s + a.allocated, 0);
  if (sum !== f.randomised) e.push(`Sum of allocated arms (${sum}) ≠ randomised (${f.randomised}).`);
  for (const a of f.arms) {
    if (a.received > a.allocated) e.push(`${a.name}: received (${a.received}) > allocated (${a.allocated}).`);
    if (a.lost > a.allocated) e.push(`${a.name}: lost to follow-up (${a.lost}) > allocated (${a.allocated}).`);
    if (a.analysed > a.allocated - a.lost) e.push(`${a.name}: analysed (${a.analysed}) > allocated − lost (${a.allocated - a.lost}).`);
  }
  return e;
}

// Investigational product reconciliation (entered counts, no patient data).
export type Accountability = { received: number; dispensed: number; returnedByParticipants: number; destroyed: number; returnedToSponsor: number; lostOrDamaged: number; counted: number };
export function reconcile(a: Accountability): Res<{ expected: number; discrepancy: number }> {
  if (Object.values(a).some(v => !Number.isInteger(v) || v < 0)) return { ok: false, error: "All counts must be whole numbers, zero or above." };
  const expected = a.received + a.returnedByParticipants - a.dispensed - a.destroyed - a.returnedToSponsor - a.lostOrDamaged;
  if (expected < 0) return { ok: false, error: `Inconsistent: outputs exceed inputs by ${-expected} unit(s). Check the entries.` };
  return { ok: true, expected, discrepancy: a.counted - expected };
}

// Reporting deadlines. ICH E2A defaults (7 days then +8 days; 15 days). The local rule prevails.
export const SAE_DEFAULTS = { fatalInitial: 7, fatalFollowUp: 8, otherSerious: 15 } as const;
export const addDays = (iso: string, n: number): string | null => { if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null; const d = new Date(iso + "T00:00:00Z"); if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso) return null; d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export function saeDeadlines(awareness: string, kind: "mortel-menace" | "autre-grave", rules: { fatalInitial: number; fatalFollowUp: number; otherSerious: number }): Res<{ initial: string; complete: string | null }> {
  if ([rules.fatalInitial, rules.fatalFollowUp, rules.otherSerious].some(v => !Number.isInteger(v) || v < 0 || v > 365)) return { ok: false, error: "The deadlines must be whole numbers from 0 to 365 days." };
  if (kind === "mortel-menace") { const initial = addDays(awareness, rules.fatalInitial); if (!initial) return { ok: false, error: "Invalid awareness date (YYYY-MM-DD)." }; return { ok: true, initial, complete: addDays(initial, rules.fatalFollowUp) }; }
  const initial = addDays(awareness, rules.otherSerious);
  if (!initial) return { ok: false, error: "Invalid awareness date (YYYY-MM-DD)." };
  return { ok: true, initial, complete: null };
}

// Budget: only the amounts entered by the user.
export type BudgetLine = { label: string; unit: number; qty: number };
export function budget(perParticipant: BudgetLine[], fixed: BudgetLine[], participants: number, overheadPct: number, contingencyPct: number): Res<{ variable: number; fixedTotal: number; subtotal: number; overhead: number; contingency: number; total: number; perParticipantTotal: number }> {
  const all = [...perParticipant, ...fixed];
  if (!Number.isInteger(participants) || participants < 1) return { ok: false, error: "The number of participants must be a whole number ≥ 1." };
  if (all.some(l => !(l.unit >= 0) || !(l.qty >= 0) || !Number.isFinite(l.unit) || !Number.isFinite(l.qty))) return { ok: false, error: "Amounts and quantities: numbers, zero or above." };
  if (!(overheadPct >= 0 && overheadPct <= 100) || !(contingencyPct >= 0 && contingencyPct <= 100)) return { ok: false, error: "Overheads and contingency: between 0 and 100%." };
  const perP = perParticipant.reduce((s, l) => s + l.unit * l.qty, 0), variable = perP * participants, fixedTotal = fixed.reduce((s, l) => s + l.unit * l.qty, 0), subtotal = variable + fixedTotal;
  const overhead = (subtotal * overheadPct) / 100, contingency = ((subtotal + overhead) * contingencyPct) / 100;
  return { ok: true, variable, fixedTotal, subtotal, overhead, contingency, total: subtotal + overhead + contingency, perParticipantTotal: perP };
}

// Complete visit schedule from a reference date.
export type VisitDef = { name: string; day: number; before: number; after: number };
export type VisitRow = { name: string; target: string; earliest: string; latest: string };
export function visitSchedule(baseline: string, visits: VisitDef[]): Res<{ rows: VisitRow[] }> {
  if (!addDays(baseline, 0)) return { ok: false, error: "Invalid reference date (YYYY-MM-DD)." };
  if (!visits.length) return { ok: false, error: "Add at least one visit." };
  const rows: VisitRow[] = [];
  for (const v of visits) {
    if (!v.name.trim()) return { ok: false, error: "Each visit must have a name." };
    if (![v.day, v.before, v.after].every(Number.isInteger) || v.before < 0 || v.after < 0) return { ok: false, error: `${v.name}: whole day number, windows ≥ 0.` };
    rows.push({ name: v.name, target: addDays(baseline, v.day)!, earliest: addDays(baseline, v.day - v.before)!, latest: addDays(baseline, v.day + v.after)! });
  }
  return { ok: true, rows };
}
export const scheduleToCsv = (rows: VisitRow[]) => ["visit;target;earliest;latest", ...rows.map(r => `${r.name};${r.target};${r.earliest};${r.latest}`)].join("\n");
