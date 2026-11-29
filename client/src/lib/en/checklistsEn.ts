// English copy of checklists.ts: generic educational checklists, to adapt to the protocol, the SOPs and the jurisdiction.
export type ChecklistDef = { id: string; title: string; phase: string; items: string[] };
export const CHECKLISTS: ChecklistDef[] = [
  { id: "selection-centre", title: "Site selection and qualification", phase: "Set-up", items: [
    "Eligible population estimated from aggregate data",
    "Investigator and team available, research experience documented",
    "Premises and equipment suited to the protocol assessments",
    "Workflows for the investigational product and samples are feasible",
    "Contracting and ethics review timelines are realistic",
    "Qualification report written and filed"] },
  { id: "mise-en-place", title: "Site initiation visit and activation", phase: "Set-up", items: [
    "Protocol, current version and information documents given to the team",
    "Protocol and systems training documented",
    "Delegation of tasks signed before any study activity",
    "System access (eCRF, randomisation) created and tested",
    "Investigational product and supplies received and checked",
    "Required approvals and opinions available in the file",
    "Site activation decision recorded"] },
  { id: "monitoring", title: "Monitoring visit: preparation outline", phase: "Conduct", items: [
    "Monitoring plan and points to check reviewed",
    "Actions and queries from the previous visit reviewed",
    "Consent and protocol versions checked",
    "Source data to compare with the eCRF identified",
    "Deviations and safety events to discuss listed",
    "Investigational product: receipt, storage, traceability",
    "Visit report and follow-up letter planned within the procedure timelines"] },
  { id: "tmf-isf", title: "Completeness of the trial master file (TMF) and the investigator site file (ISF)", phase: "Documentation", items: [
    "List of essential documents for the chosen framework defined",
    "Versions, dates and signatures checked",
    "Team CVs and training records up to date",
    "Delegations, opinions and approvals filed",
    "Pending documents identified with an owner",
    "Completeness check dated and recorded"] },
  { id: "audit", title: "Audit or inspection preparation", phase: "Quality", items: [
    "Scope and schedule known, people available",
    "Essential files up to date and accessible",
    "Open deviations and CAPAs reviewed",
    "Training and delegations checked",
    "Room, system access and a contact person arranged",
    "Factual answers prepared, without extrapolation"] },
  { id: "gel-base", title: "Data review and database lock", phase: "Data", items: [
    "Open queries resolved or justified",
    "Consistency checks run and reviewed",
    "Coding (events, treatments) finalised",
    "Missing data and deviations documented",
    "Access rights reviewed before lock",
    "Lock decision signed according to the procedure"] },
  { id: "cloture", title: "Site close-out and end of study", phase: "Close-out", items: [
    "Last visit of the last participant confirmed",
    "Data and queries finalised",
    "Investigational product: reconciliation, return or destruction recorded",
    "Investigator file complete and archiving planned",
    "End-of-study information sent according to the applicable framework",
    "Study report and dissemination of results planned"] },
];
export const checklistProgress = (def: ChecklistDef, done: Record<string, boolean>) => {
  const n = def.items.filter((_, i) => done[`${def.id}:${i}`]).length;
  return { done: n, total: def.items.length, percent: Math.round((n / def.items.length) * 100) };
};
export function checklistToText(def: ChecklistDef, done: Record<string, boolean>): string {
  return [def.title, ...def.items.map((t, i) => `${done[`${def.id}:${i}`] ? "[x]" : "[ ]"} ${t}`), "", "Generic list: adapt it to the protocol, the procedures and the jurisdiction."].join("\n");
}
export const parseStored = (raw: string | null): Record<string, boolean> => {
  try { const v = JSON.parse(raw ?? "{}"); return v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x === "boolean")) as Record<string, boolean> : {}; } catch { return {}; }
};
