import { stages } from '../lib/data';
import { money } from '../lib/business';
import type { Appointment, Invoice, Lead } from '../lib/types';

function Bar({ label, value, max, display }: { label: string; value: number; max: number; display: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm"><span className="font-semibold">{label}</span><span>{display}</span></div>
      <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#f8ede5]">
        <div className="h-full rounded-full bg-[#172333]" style={{ width: `${max ? Math.max(4, (value / max) * 100) : 0}%` }} />
      </div>
    </div>
  );
}

export default function AnalyticsPanel({ leads, invoices, appointments }: { leads: Lead[]; invoices: Invoice[]; appointments: Appointment[] }) {
  const stageValues = stages.map((s) => ({ s, v: leads.filter((l) => l.stage === s).reduce((a, l) => a + l.value, 0) }));
  const maxStage = Math.max(...stageValues.map((x) => x.v), 1);
  const sources = [...new Set(leads.map((l) => l.source))].map((src) => ({ src, n: leads.filter((l) => l.source === src).length }));
  const paid = invoices.filter((i) => i.status === 'Paid').reduce((a, i) => a + i.amount, 0);
  const unpaid = invoices.filter((i) => i.status !== 'Paid').reduce((a, i) => a + i.amount, 0);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card space-y-3">
        <h2 className="font-black text-[#172333]">Pipeline value by stage</h2>
        {stageValues.map(({ s, v }) => <Bar key={s} label={s} value={v} max={maxStage} display={money(v)} />)}
      </div>
      <div className="card space-y-3">
        <h2 className="font-black text-[#172333]">Money and activity</h2>
        <Bar label="Collected" value={paid} max={Math.max(paid, unpaid, 1)} display={money(paid)} />
        <Bar label="Outstanding" value={unpaid} max={Math.max(paid, unpaid, 1)} display={money(unpaid)} />
        <Bar label="Appointments booked" value={appointments.filter((a) => a.status === 'Booked').length} max={Math.max(appointments.length, 1)} display={String(appointments.filter((a) => a.status === 'Booked').length)} />
        <h3 className="pt-2 font-black text-[#172333]">Leads by source</h3>
        {sources.map(({ src, n }) => <Bar key={src} label={src} value={n} max={Math.max(...sources.map((x) => x.n), 1)} display={String(n)} />)}
      </div>
    </div>
  );
}
