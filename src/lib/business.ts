import type { Appointment, Invoice, Lead } from './types';

export const money = (n: number) => 'PKR ' + n.toLocaleString('en-PK');
export const uid = () => Math.random().toString(36).slice(2, 9);
export const waLink = (phone: string, text: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export function leadScore(lead: Lead): number {
  const stageScore: Record<string, number> = {
    'New Lead': 25, Contacted: 45, Interested: 65, Negotiation: 85, Won: 100, Lost: 5,
  };
  const valueBonus = lead.value >= 150000 ? 10 : lead.value >= 100000 ? 5 : 0;
  return Math.min(100, (stageScore[lead.stage] ?? 25) + valueBonus);
}

export function stats(leads: Lead[], invoices: Invoice[], appointments: Appointment[]) {
  const open = leads.filter((l) => l.stage !== 'Won' && l.stage !== 'Lost');
  return {
    pipeline: open.reduce((s, l) => s + l.value, 0),
    won: leads.filter((l) => l.stage === 'Won').reduce((s, l) => s + l.value, 0),
    collected: invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0),
    outstanding: invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + i.amount, 0),
    booked: appointments.filter((a) => a.status === 'Booked').length,
    leads: leads.length,
    winRate: leads.length
      ? Math.round((leads.filter((l) => l.stage === 'Won').length / leads.length) * 100)
      : 0,
  };
}

export function isDoubleBooked(list: Appointment[], date: string, time: string): boolean {
  return list.some((a) => a.date === date && a.time === time && a.status === 'Booked');
}
