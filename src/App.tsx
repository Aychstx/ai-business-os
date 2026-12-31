import { useMemo, useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import CrmBoard from './components/CrmBoard';
import InvoicePanel from './components/InvoicePanel';
import AppointmentPanel from './components/AppointmentPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedAppointments, seedInvoices, seedLeads } from './lib/data';
import { money, stats } from './lib/business';
import type { Appointment, Invoice, Lead, MessageLog, Module } from './lib/types';

export default function App() {
  const [module, setModule] = useState<Module>('Overview');
  const [leads, setLeads] = useLocalStorage<Lead[]>('bizos-leads', seedLeads);
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('bizos-invoices', seedInvoices);
  const [appointments, setAppointments] = useLocalStorage<Appointment[]>('bizos-appointments', seedAppointments);
  const [log, setLog] = useLocalStorage<MessageLog[]>('bizos-messages', []);
  const s = useMemo(() => stats(leads, invoices, appointments), [leads, invoices, appointments]);

  return (
    <div className="min-h-screen">
      <Header active={module} setActive={setModule} />
      <main className="mx-auto max-w-7xl space-y-4 px-4 py-5">
        <section className="rounded-3xl bg-[#172333] p-6 text-white">
          <p className="text-sm font-bold tracking-widest text-[#e8cfc0] uppercase">One system for the whole business</p>
          <h2 className="mt-1 text-3xl font-black">CRM, invoices, appointments, WhatsApp and analytics — together.</h2>
          <p className="mt-2 max-w-3xl text-[#f8ede5]">
            Stop losing customers between chats, notebooks and spreadsheets. Track every lead, send every invoice,
            book every appointment and follow up on WhatsApp from one professional dashboard.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(['CRM', 'Invoices', 'Appointments', 'WhatsApp', 'Analytics'] as Module[]).map((m) => (
              <button key={m} onClick={() => setModule(m)} className="rounded-xl bg-[#e8cfc0] px-4 py-2 font-bold text-[#172333]">Open {m}</button>
            ))}
          </div>
        </section>

        <StatsBar s={s} />

        {module === 'Overview' && (
          <section className="grid gap-4 lg:grid-cols-3">
            <div className="card">
              <h3 className="font-black text-[#172333]">Today's follow-ups</h3>
              {leads.filter((l) => l.followUp === 'Today').map((l) => (
                <p key={l.id} className="mt-2 text-sm"><b>{l.name}</b> — {l.interest} ({money(l.value)})</p>
              ))}
            </div>
            <div className="card">
              <h3 className="font-black text-[#172333]">Money waiting</h3>
              {invoices.filter((i) => i.status !== 'Paid').map((i) => (
                <p key={i.id} className="mt-2 text-sm"><b>{i.client}</b> — {money(i.amount)} · {i.status}</p>
              ))}
            </div>
            <div className="card">
              <h3 className="font-black text-[#172333]">Upcoming appointments</h3>
              {appointments.filter((a) => a.status === 'Booked').map((a) => (
                <p key={a.id} className="mt-2 text-sm"><b>{a.client}</b> — {a.date} {a.time}</p>
              ))}
            </div>
          </section>
        )}
        {module === 'CRM' && <CrmBoard leads={leads} setLeads={setLeads} />}
        {module === 'Invoices' && <InvoicePanel invoices={invoices} setInvoices={setInvoices} />}
        {module === 'Appointments' && <AppointmentPanel items={appointments} setItems={setAppointments} />}
        {module === 'WhatsApp' && <WhatsAppPanel leads={leads} log={log} setLog={setLog} />}
        {module === 'Analytics' && <AnalyticsPanel leads={leads} invoices={invoices} appointments={appointments} />}

        <footer className="rounded-2xl bg-white p-5 text-center text-sm ring-1 ring-[#e8cfc0]">
          <p className="font-black text-[#172333]">Want this for your business?</p>
          <p>Custom full-stack version with secure logins, real WhatsApp API, online payments, team roles, reports and cloud database.</p>
          <p className="mt-1">Ayesha Qaisar — Professional Web Developer, Researcher and Mentor · aychstx@gmail.com · https://ayeshaqaisar.aychstx.workers.dev</p>
          <p className="text-xs text-gray-500">Demo data is sample data for presentation. Copyright © 2026 Ayesha Qaisar. All Rights Reserved.</p>
        </footer>
      </main>
    </div>
  );
}
