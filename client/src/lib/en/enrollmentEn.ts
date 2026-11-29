// English copy of enrollment.ts: same calculation, English messages.
export type EnrollmentInput = { completers: number; centres: number; screenedPerCentreMonth: number; screenFailPct: number; dropoutPct: number; activationLagMonths: number };
export type EnrollmentResult = { ok: true; randomised: number; screened: number; randomisedPerMonth: number; monthsToTarget: number; perMonth: { month: number; cumulative: number }[]; explanation: string[] } | { ok: false; error: string };
const MAX_MONTHS = 240;
export function simulateEnrollment(i: EnrollmentInput): EnrollmentResult {
  const isInt = (n: number) => Number.isInteger(n);
  if (!isInt(i.completers) || i.completers < 1 || i.completers > 100000) return { ok: false, error: "The number of participants to complete must be a whole number from 1 to 100,000." };
  if (!isInt(i.centres) || i.centres < 1 || i.centres > 1000) return { ok: false, error: "The number of sites must be a whole number from 1 to 1,000." };
  if (!(i.screenedPerCentreMonth > 0) || i.screenedPerCentreMonth > 1000) return { ok: false, error: "The number of people pre-screened per site per month must be above 0 (maximum 1,000)." };
  if (!(i.screenFailPct >= 0 && i.screenFailPct < 100)) return { ok: false, error: "The pre-screening failure rate must be at least 0 and below 100%." };
  if (!(i.dropoutPct >= 0 && i.dropoutPct < 100)) return { ok: false, error: "The study dropout rate must be at least 0 and below 100%." };
  if (!isInt(i.activationLagMonths) || i.activationLagMonths < 0 || i.activationLagMonths > 36) return { ok: false, error: "The activation delay must be a whole number from 0 to 36 months." };
  const randomised = Math.ceil(i.completers / (1 - i.dropoutPct / 100) - 1e-9);
  const screened = Math.ceil(randomised / (1 - i.screenFailPct / 100) - 1e-9);
  const randomisedPerMonth = i.centres * i.screenedPerCentreMonth * (1 - i.screenFailPct / 100);
  const perMonth: { month: number; cumulative: number }[] = [];
  let cumulative = 0, month = 0;
  while (cumulative < randomised && month < MAX_MONTHS) {
    month += 1;
    if (month > i.activationLagMonths) cumulative += randomisedPerMonth;
    perMonth.push({ month, cumulative: Math.min(Math.round(cumulative * 10) / 10, randomised) });
  }
  if (cumulative < randomised) return { ok: false, error: "The rate is too low: the target is not reached within 20 years. Review the assumptions." };
  return { ok: true, randomised, screened, randomisedPerMonth: Math.round(randomisedPerMonth * 100) / 100, monthsToTarget: month, perMonth,
    explanation: [
      `Participants to randomise = ${i.completers} ÷ (1 − ${i.dropoutPct}%) = ${randomised}, rounded up to the next whole number.`,
      `People to pre-screen = ${randomised} ÷ (1 − ${i.screenFailPct}%) = ${screened}.`,
      `Rate = ${i.centres} site(s) × ${i.screenedPerCentreMonth} × (1 − ${i.screenFailPct}%) = ${Math.round(randomisedPerMonth * 100) / 100} randomisation(s) per month once the sites are active.`,
      `All sites are assumed to be active from month ${i.activationLagMonths + 1}, at a constant rate. Reality varies: this calculation is a discussion aid.`,
    ] };
}
