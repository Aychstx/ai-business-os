import { useState } from 'react';
import { templates } from '../lib/data';
import { uid, waLink } from '../lib/business';
import type { Lead, MessageLog } from '../lib/types';

export default function WhatsAppPanel({ leads, log, setLog }: { leads: Lead[]; log: MessageLog[]; setLog: (m: MessageLog[]) => void }) {
  const [leadId, setLeadId] = useState(leads[0]?.id ?? '');
  const [template, setTemplate] = useState(templates[0].name);
  const lead = leads.find((l) => l.id === leadId) ?? leads[0];
  const tpl = templates.find((t) => t.name === template) ?? templates[0];
  const text = lead ? tpl.text.replace('{name}', lead.name).replace('{interest}', lead.interest) : '';
  const send = () => {
    if (!lead) return;
    setLog([{ id: uid(), to: lead.name, template, text, at: new Date().toLocaleString() }, ...log]);
    window.open(waLink(lead.phone, text), '_blank');
  };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card">
        <h2 className="mb-3 font-black text-[#172333]">WhatsApp message centre</h2>
        <label className="label">Customer</label>
        <select className="input" value={leadId} onChange={(e) => setLeadId(e.target.value)}>
          {leads.map((l) => <option key={l.id} value={l.id}>{l.name} — {l.business}</option>)}
        </select>
        <label className="label mt-3">Template</label>
        <select className="input" value={template} onChange={(e) => setTemplate(e.target.value)}>
          {templates.map((t) => <option key={t.name}>{t.name}</option>)}
        </select>
        <div className="mt-3 rounded-2xl bg-[#e7f6ec] p-4 text-sm whitespace-pre-wrap">{text}</div>
        <button className="btn-primary mt-3" onClick={send}>Send on WhatsApp</button>
        <p className="mt-2 text-xs text-gray-500">Demo planner: opens WhatsApp with the message ready. The custom full-stack version connects the real WhatsApp API, team inbox and automation.</p>
      </div>
      <div className="card">
        <h2 className="mb-3 font-black text-[#172333]">Message log</h2>
        {log.length === 0 && <p className="text-sm text-gray-500">No messages sent yet in this demo.</p>}
        <div className="space-y-2">
          {log.map((m) => (
            <div key={m.id} className="rounded-xl bg-[#f8ede5] p-3 text-sm">
              <p className="font-bold">{m.to} · {m.template}</p><p>{m.text}</p>
              <p className="text-xs text-gray-500">{m.at}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
