import { useState } from 'react';
import { money, uid, waLink } from '../lib/business';
import type { Invoice } from '../lib/types';

export default function InvoicePanel({ invoices, setInvoices }: { invoices: Invoice[]; setInvoices: (i: Invoice[]) => void }) {
  const [form, setForm] = useState({ client: '', phone: '', service: '', amount: '', due: '' });
  const add = () => {
    if (!form.client || !form.amount) return alert('Client and amount are required.');
    const number = 'INV-2026-' + String(invoices.length + 1).padStart(3, '0');
    setInvoices([{ id: uid(), number, ...form, amount: Number(form.amount), status: 'Unpaid' }, ...invoices]);
    setForm({ client: '', phone: '', service: '', amount: '', due: '' });
  };
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="mb-3 font-black text-[#172333]">Create invoice</h2>
        <div className="grid gap-3 md:grid-cols-5">
          {(['client', 'phone', 'service', 'amount', 'due'] as const).map((k) => (
            <div key={k}><label className="label">{k === 'due' ? 'Due date' : k}</label>
              <input className="input" type={k === 'due' ? 'date' : 'text'} value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></div>
          ))}
        </div>
        <button className="btn-primary mt-3" onClick={add}>Create invoice</button>
        <button className="btn-soft ml-2" onClick={() => window.print()}>Print invoices</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b">{['Number', 'Client', 'Service', 'Amount', 'Due', 'Status', 'Actions'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b last:border-0">
                <td className="p-2 font-bold">{inv.number}</td><td className="p-2">{inv.client}</td>
                <td className="p-2">{inv.service}</td><td className="p-2 font-semibold">{money(inv.amount)}</td>
                <td className="p-2">{inv.due}</td>
                <td className="p-2"><span className={`rounded-full px-2 py-1 text-xs font-bold ${inv.status === 'Paid' ? 'bg-green-100 text-green-800' : inv.status === 'Overdue' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>{inv.status}</span></td>
                <td className="p-2 whitespace-nowrap">
                  {inv.status !== 'Paid' && <button className="btn-soft mr-1" onClick={() => setInvoices(invoices.map((i) => i.id === inv.id ? { ...i, status: 'Paid' } : i))}>Mark paid</button>}
                  <a className="btn-soft" target="_blank" rel="noreferrer"
                    href={waLink(inv.phone, `Assalamualaikum ${inv.client}, invoice ${inv.number} for ${money(inv.amount)} (${inv.service}) is due ${inv.due}. Thank you.`)}>WhatsApp invoice</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
