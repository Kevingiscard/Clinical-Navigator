// Outils étendus : fonctions pures, sans donnée patient, calculs indicatifs à faire valider.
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
  if (!Number.isInteger(x) || !Number.isInteger(n) || n <= 0 || x < 0 || x > n) return { ok: false, error: "Entrez des entiers : 0 ≤ événements ≤ total, total > 0." };
  if (!inUnit(conf)) return { ok: false, error: "Le niveau de confiance doit être entre 0 et 1 (exclus)." };
  const z = invNorm(1 - (1 - conf) / 2), p = x / n, z2 = z * z, den = 1 + z2 / n;
  const centre = (p + z2 / (2 * n)) / den, half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / den;
  return { ok: true, p, low: Math.max(0, centre - half), high: Math.min(1, centre + half) };
}

export function inflateForDropout(n: number, dropoutPct: number): Res<{ enrol: number; extra: number }> {
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: "L'effectif de départ doit être positif." };
  if (!(dropoutPct >= 0 && dropoutPct < 100)) return { ok: false, error: "Le taux de perdus de vue doit être entre 0 et moins de 100 %." };
  const enrol = Math.ceil(n / (1 - dropoutPct / 100));
  return { ok: true, enrol, extra: enrol - Math.ceil(n) };
}

export function nonInferiorityBinary(pControl: number, pTest: number, margin: number, alphaOneSided: number, power: number): Res<{ perArm: number; total: number }> {
  if (![pControl, pTest].every(inUnit)) return { ok: false, error: "Les proportions doivent être entre 0 et 1 (exclus)." };
  if (!(margin > 0 && margin < 1)) return { ok: false, error: "La marge doit être entre 0 et 1 (exclus)." };
  if (!inUnit(alphaOneSided) || !inUnit(power)) return { ok: false, error: "Alpha unilatéral et puissance doivent être entre 0 et 1 (exclus)." };
  const diff = pTest - pControl + margin;
  if (diff <= 0) return { ok: false, error: "Hypothèse incompatible : la différence attendue dépasse déjà la marge de non-infériorité." };
  const z = invNorm(1 - alphaOneSided) + invNorm(power);
  const perArm = Math.ceil((z * z * (pControl * (1 - pControl) + pTest * (1 - pTest))) / (diff * diff));
  return { ok: true, perArm, total: perArm * 2 };
}

export function diagnosticAccuracySample(sens: number, spec: number, prevalence: number, precision: number, conf = 0.95): Res<{ cases: number; nonCases: number; total: number }> {
  if (![sens, spec, prevalence, conf].every(inUnit)) return { ok: false, error: "Sensibilité, spécificité, prévalence et confiance doivent être entre 0 et 1 (exclus)." };
  if (!(precision > 0 && precision < 0.5)) return { ok: false, error: "La précision (demi-largeur) doit être entre 0 et 0,5 (exclus)." };
  const z = invNorm(1 - (1 - conf) / 2), z2 = z * z;
  const cases = Math.ceil((z2 * sens * (1 - sens)) / (precision * precision));
  const nonCases = Math.ceil((z2 * spec * (1 - spec)) / (precision * precision));
  const total = Math.max(Math.ceil(cases / prevalence), Math.ceil(nonCases / (1 - prevalence)));
  return { ok: true, cases, nonCases, total };
}

// Liste de randomisation par blocs permutés, reproductible (graine). Plan abstrait : aucun identifiant de participant.
export function mulberry32(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export type RandRow = { seq: number; stratum: string; block: number; arm: string };
export function randomizationList(arms: string[], ratio: number[], blockSizes: number[], perStratum: number, strata: string[], seed: number): Res<{ rows: RandRow[] }> {
  if (arms.length < 2 || arms.some(a => !a.trim())) return { ok: false, error: "Indiquez au moins deux bras avec un nom." };
  if (ratio.length !== arms.length || ratio.some(r => !Number.isInteger(r) || r < 1)) return { ok: false, error: "Le ratio doit contenir un entier ≥ 1 par bras." };
  const unit = ratio.reduce((s, r) => s + r, 0);
  if (!blockSizes.length || blockSizes.some(b => !Number.isInteger(b) || b < unit || b % unit !== 0)) return { ok: false, error: `Chaque taille de bloc doit être un multiple de ${unit} (somme du ratio).` };
  if (!Number.isInteger(perStratum) || perStratum < 1 || perStratum > 5000) return { ok: false, error: "Le nombre de places par strate doit être un entier entre 1 et 5000." };
  if (!Number.isInteger(seed)) return { ok: false, error: "La graine doit être un entier." };
  const names = strata.length ? strata : ["Unique"];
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
export const randToCsv = (rows: RandRow[]) => ["ordre;strate;bloc;bras", ...rows.map(r => `${r.seq};${r.stratum};${r.block};${r.arm}`)].join("\n");

// Cohérence arithmétique d'un diagramme de flux de type CONSORT.
export type Flow = { assessed: number; excluded: number; randomised: number; arms: { name: string; allocated: number; received: number; lost: number; analysed: number }[] };
export function checkFlow(f: Flow): string[] {
  const e: string[] = [];
  const all = [f.assessed, f.excluded, f.randomised, ...f.arms.flatMap(a => [a.allocated, a.received, a.lost, a.analysed])];
  if (all.some(v => !Number.isInteger(v) || v < 0)) return ["Tous les nombres doivent être des entiers positifs ou nuls."];
  if (f.assessed !== f.excluded + f.randomised) e.push(`Évalués (${f.assessed}) ≠ exclus (${f.excluded}) + randomisés (${f.randomised}).`);
  const sum = f.arms.reduce((s, a) => s + a.allocated, 0);
  if (sum !== f.randomised) e.push(`Somme des bras alloués (${sum}) ≠ randomisés (${f.randomised}).`);
  for (const a of f.arms) {
    if (a.received > a.allocated) e.push(`${a.name} : reçus (${a.received}) > alloués (${a.allocated}).`);
    if (a.lost > a.allocated) e.push(`${a.name} : perdus de vue (${a.lost}) > alloués (${a.allocated}).`);
    if (a.analysed > a.allocated - a.lost) e.push(`${a.name} : analysés (${a.analysed}) > alloués − perdus (${a.allocated - a.lost}).`);
  }
  return e;
}

// Réconciliation de produit expérimental (comptes saisis, aucune donnée patient).
export type Accountability = { received: number; dispensed: number; returnedByParticipants: number; destroyed: number; returnedToSponsor: number; lostOrDamaged: number; counted: number };
export function reconcile(a: Accountability): Res<{ expected: number; discrepancy: number }> {
  if (Object.values(a).some(v => !Number.isInteger(v) || v < 0)) return { ok: false, error: "Tous les comptes doivent être des entiers positifs ou nuls." };
  const expected = a.received + a.returnedByParticipants - a.dispensed - a.destroyed - a.returnedToSponsor - a.lostOrDamaged;
  if (expected < 0) return { ok: false, error: `Incohérent : les sorties dépassent les entrées de ${-expected} unité(s). Vérifier les saisies.` };
  return { ok: true, expected, discrepancy: a.counted - expected };
}

// Délais de déclaration. Valeurs par défaut ICH E2A (7 j puis +8 j ; 15 j). La règle locale prévaut.
export const SAE_DEFAULTS = { fatalInitial: 7, fatalFollowUp: 8, otherSerious: 15 } as const;
export const addDays = (iso: string, n: number): string | null => { if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null; const d = new Date(iso + "T00:00:00Z"); if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso) return null; d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export function saeDeadlines(awareness: string, kind: "mortel-menace" | "autre-grave", rules: { fatalInitial: number; fatalFollowUp: number; otherSerious: number }): Res<{ initial: string; complete: string | null }> {
  if ([rules.fatalInitial, rules.fatalFollowUp, rules.otherSerious].some(v => !Number.isInteger(v) || v < 0 || v > 365)) return { ok: false, error: "Les délais doivent être des entiers de 0 à 365 jours." };
  if (kind === "mortel-menace") { const initial = addDays(awareness, rules.fatalInitial); if (!initial) return { ok: false, error: "Date de prise de connaissance invalide (AAAA-MM-JJ)." }; return { ok: true, initial, complete: addDays(initial, rules.fatalFollowUp) }; }
  const initial = addDays(awareness, rules.otherSerious);
  if (!initial) return { ok: false, error: "Date de prise de connaissance invalide (AAAA-MM-JJ)." };
  return { ok: true, initial, complete: null };
}

// Budget : uniquement les montants saisis par l'utilisateur.
export type BudgetLine = { label: string; unit: number; qty: number };
export function budget(perParticipant: BudgetLine[], fixed: BudgetLine[], participants: number, overheadPct: number, contingencyPct: number): Res<{ variable: number; fixedTotal: number; subtotal: number; overhead: number; contingency: number; total: number; perParticipantTotal: number }> {
  const all = [...perParticipant, ...fixed];
  if (!Number.isInteger(participants) || participants < 1) return { ok: false, error: "Le nombre de participants doit être un entier ≥ 1." };
  if (all.some(l => !(l.unit >= 0) || !(l.qty >= 0) || !Number.isFinite(l.unit) || !Number.isFinite(l.qty))) return { ok: false, error: "Montants et quantités : nombres positifs ou nuls." };
  if (!(overheadPct >= 0 && overheadPct <= 100) || !(contingencyPct >= 0 && contingencyPct <= 100)) return { ok: false, error: "Frais indirects et imprévus : entre 0 et 100 %." };
  const perP = perParticipant.reduce((s, l) => s + l.unit * l.qty, 0), variable = perP * participants, fixedTotal = fixed.reduce((s, l) => s + l.unit * l.qty, 0), subtotal = variable + fixedTotal;
  const overhead = (subtotal * overheadPct) / 100, contingency = ((subtotal + overhead) * contingencyPct) / 100;
  return { ok: true, variable, fixedTotal, subtotal, overhead, contingency, total: subtotal + overhead + contingency, perParticipantTotal: perP };
}

// Calendrier complet des visites à partir d'une date de référence.
export type VisitDef = { name: string; day: number; before: number; after: number };
export type VisitRow = { name: string; target: string; earliest: string; latest: string };
export function visitSchedule(baseline: string, visits: VisitDef[]): Res<{ rows: VisitRow[] }> {
  if (!addDays(baseline, 0)) return { ok: false, error: "Date de référence invalide (AAAA-MM-JJ)." };
  if (!visits.length) return { ok: false, error: "Ajoutez au moins une visite." };
  const rows: VisitRow[] = [];
  for (const v of visits) {
    if (!v.name.trim()) return { ok: false, error: "Chaque visite doit avoir un nom." };
    if (![v.day, v.before, v.after].every(Number.isInteger) || v.before < 0 || v.after < 0) return { ok: false, error: `${v.name} : jour entier, fenêtres ≥ 0.` };
    rows.push({ name: v.name, target: addDays(baseline, v.day)!, earliest: addDays(baseline, v.day - v.before)!, latest: addDays(baseline, v.day + v.after)! });
  }
  return { ok: true, rows };
}
export const scheduleToCsv = (rows: VisitRow[]) => ["visite;cible;au_plus_tot;au_plus_tard", ...rows.map(r => `${r.name};${r.target};${r.earliest};${r.latest}`)].join("\n");
