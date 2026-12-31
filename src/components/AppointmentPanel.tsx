import { useState } from 'react';
import { isDoubleBooked, uid, waLink } from '../lib/business';
import type { Appointment } from '../lib/types';

export default function AppointmentPanel({ items, setItems }: { items: Appointment[]; setItems: (a: Appointment[]) => void }) {
  const [form, setForm] = useState({ client: '', phone: '', service: '', date: '', time: '' });
  const add = () => {
    if (!form.client || !form.date || !form.time) return alert('Client, date and time are required.');
    if (isDoubleBooked(items, form.date, form.time)) return alert('That date and time is already booked. Please choose another slot.');
    setItems([{ id: uid(), ...form, status: 'Booked' }, ...items]);
    setForm({ client: '', phone: '', service: '', date: '', time: '' });
  };
  const setStatus = (id: string, status: Appointment['status']) =>
    setItems(items.map((a) => (a.id === id ? { ...a, status } : a)));
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="mb-3 font-black text-[#172333]">Book appointment</h2>
        <div className="grid gap-3 md:grid-cols-5">
          {(['client', 'phone', 'service', 'date', 'time'] as const).map((k) => (
            <div key={k}><label className="label">{k}</label>
              <input className="input" type={k === 'date' ? 'date' : k === 'time' ? 'time' : 'text'} value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></div>
          ))}
        </div>
        <button className="btn-primary mt-3" onClick={add}>Book appointment</button>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((a) => (
          <article key={a.id} className="card">
            <p className="font-black text-[#172333]">{a.client} <span className="float-right rounded-full bg-[#f8ede5] px-2 text-xs">{a.status}</span></p>
            <p className="text-sm text-gray-600">{a.service}</p>
            <p className="font-semibold">{a.date} at {a.time}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              <a className="btn-soft" target="_blank" rel="noreferrer"
                href={waLink(a.phone, `Assalamualaikum ${a.client}, reminder for your ${a.service} on ${a.date} at ${a.time}. Please confirm.`)}>WhatsApp reminder</a>
              <button className="btn-soft" onClick={() => setStatus(a.id, 'Completed')}>Complete</button>
              <button className="btn-soft" onClick={() => setStatus(a.id, 'Cancelled')}>Cancel</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
