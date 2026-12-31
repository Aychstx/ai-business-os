import { useState } from 'react';
import { stages } from '../lib/data';
import { leadScore, money, uid, waLink } from '../lib/business';
import type { Lead, Stage } from '../lib/types';

export default function CrmBoard({ leads, setLeads }: { leads: Lead[]; setLeads: (l: Lead[]) => void }) {
  const [form, setForm] = useState({ name: '', business: '', phone: '', interest: '', value: '' });
  const [query, setQuery] = useState('');
  const shown = leads.filter((l) => (l.name + l.business + l.interest).toLowerCase().includes(query.toLowerCase()));

  const add = () => {
    if (!form.name || !form.phone) return alert('Name and WhatsApp number are required.');
    setLeads([{ id: uid(), ...form, value: Number(form.value) || 0, source: 'Manual', stage: 'New Lead', followUp: 'Today' }, ...leads]);
    setForm({ name: '', business: '', phone: '', interest: '', value: '' });
  };
  const move = (lead: Lead, dir: 1 | -1) => {
    const i = stages.indexOf(lead.stage);
    const next = stages[Math.min(stages.length - 1, Math.max(0, i + dir))] as Stage;
    setLeads(leads.map((l) => (l.id === lead.id ? { ...l, stage: next } : l)));
  };

  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="mb-3 font-black text-[#172333]">Add lead</h2>
        <div className="grid gap-3 md:grid-cols-5">
          {(['name', 'business', 'phone', 'interest', 'value'] as const).map((k) => (
            <div key={k}><label className="label">{k === 'value' ? 'Deal value (PKR)' : k}</label>
              <input className="input" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></div>
          ))}
        </div>
        <div className="mt-3 flex gap-3">
          <button className="btn-primary" onClick={add}>Add lead</button>
          <input className="input max-w-xs" placeholder="Search leads..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {stages.map((stage) => (
          <div key={stage} className="rounded-2xl bg-white/60 p-3 ring-1 ring-[#e8cfc0]">
            <h3 className="mb-2 font-black text-[#172333]">{stage} <span className="text-sm text-[#8a6d5c]">({shown.filter((l) => l.stage === stage).length})</span></h3>
            <div className="space-y-2">
              {shown.filter((l) => l.stage === stage).map((lead) => (
                <article key={lead.id} className="rounded-xl bg-white p-3 shadow-sm">
                  <p className="font-bold">{lead.name} <span className="float-right rounded-full bg-[#f8ede5] px-2 text-xs">{leadScore(lead)}% match</span></p>
                  <p className="text-sm text-gray-600">{lead.business} — {lead.interest}</p>
                  <p className="text-sm font-semibold text-[#172333]">{money(lead.value)} · {lead.source} · Follow-up: {lead.followUp}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <button className="btn-soft" onClick={() => move(lead, -1)}>Back</button>
                    <button className="btn-soft" onClick={() => move(lead, 1)}>Next</button>
                    <a className="btn-soft" target="_blank" rel="noreferrer"
                      href={waLink(lead.phone, `Assalamualaikum ${lead.name}, following up on your ${lead.interest}. Would you like a free live demo?`)}>WhatsApp</a>
                    <button className="btn-soft" onClick={() => setLeads(leads.filter((l) => l.id !== lead.id))}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
