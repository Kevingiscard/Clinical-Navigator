import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { simulateEnrollment, type EnrollmentResult } from "@/lib/en/enrollmentEn";
import { useState } from "react";

const fields: { key: string; label: string; step?: string }[] = [
  { key: "completers", label: "Participants to complete the study" },
  { key: "centres", label: "Number of sites" },
  { key: "screenedPerCentreMonth", label: "Pre-screened per site per month", step: "any" },
  { key: "screenFailPct", label: "Pre-screening failures (%)", step: "any" },
  { key: "dropoutPct", label: "Study dropouts (%)", step: "any" },
  { key: "activationLagMonths", label: "Site activation delay (months)" },
];
export function EnrollmentSimEn() {
  const [v, setV] = useState<Record<string, string>>({ completers: "90", centres: "5", screenedPerCentreMonth: "4", screenFailPct: "20", dropoutPct: "10", activationLagMonths: "2" });
  const [res, setRes] = useState<EnrollmentResult | null>(null);
  const run = () => setRes(simulateEnrollment({ completers: Number(v.completers), centres: Number(v.centres), screenedPerCentreMonth: Number(v.screenedPerCentreMonth), screenFailPct: Number(v.screenFailPct), dropoutPct: Number(v.dropoutPct), activationLagMonths: Number(v.activationLagMonths) }));
  return <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm lg:col-span-2" aria-labelledby="enr-title">
    <h3 id="enr-title" className="text-xl font-bold text-[#183f43]">Enrolment simulator</h3>
    <p className="mt-1 text-sm leading-6 text-[#526d68]">Estimates the recruitment duration from aggregate assumptions. Do not enter any participant data. Local calculation, nothing is sent.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">{fields.map(f => <label key={f.key} className="grid gap-1 text-xs font-bold text-[#3f635b]">{f.label}<Input type="number" inputMode="decimal" step={f.step} value={v[f.key]} onChange={e => setV({ ...v, [f.key]: e.target.value })} /></label>)}</div>
    <div className="mt-4 flex flex-wrap gap-2"><Button className="bg-[#0d2b36] hover:bg-[#164451]" onClick={run}>Simulate recruitment</Button><Button variant="outline" className="border-[#bed8ce]" onClick={() => setRes(null)}>Clear the result</Button></div>
    {res && !res.ok && <p role="alert" className="mt-4 text-sm font-semibold text-red-800">{res.error}</p>}
    {res && res.ok && <div role="status" className="mt-5"><div className="grid gap-3 sm:grid-cols-3">
      <p className="rounded-xl bg-[#f2f8f5] p-3 text-sm"><span className="block text-xs font-bold text-[#3f635b]">To randomise</span>{res.randomised}</p>
      <p className="rounded-xl bg-[#f2f8f5] p-3 text-sm"><span className="block text-xs font-bold text-[#3f635b]">To pre-screen</span>{res.screened}</p>
      <p className="rounded-xl bg-[#f2f8f5] p-3 text-sm"><span className="block text-xs font-bold text-[#3f635b]">Estimated duration</span>{res.monthsToTarget} months</p></div>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-xs leading-5 text-[#526d68]">{res.explanation.map(l => <li key={l}>{l}</li>)}</ul></div>}
  </article>;
}
