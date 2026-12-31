import type { Appointment, Invoice, Lead } from './types';

export const stages = ['New Lead', 'Contacted', 'Interested', 'Negotiation', 'Won', 'Lost'] as const;

export const seedLeads: Lead[] = [
  { id: 'l1', name: 'Fatima Noor', business: 'Noor Boutique', phone: '923001234567', interest: 'E-commerce store', value: 120000, source: 'Instagram', stage: 'Negotiation', followUp: 'Today' },
  { id: 'l2', name: 'Ali Raza', business: 'Raza Dental Clinic', phone: '923211234567', interest: 'Clinic management system', value: 150000, source: 'LinkedIn', stage: 'Interested', followUp: 'Tomorrow' },
  { id: 'l3', name: 'Hassan Javed', business: 'Javed Foods', phone: '923331234567', interest: 'Restaurant POS', value: 95000, source: 'Referral', stage: 'Contacted', followUp: 'Today' },
  { id: 'l4', name: 'Maryam Aslam', business: 'Aslam Academy', phone: '923451234567', interest: 'Online course platform', value: 180000, source: 'Website', stage: 'New Lead', followUp: 'This week' },
  { id: 'l5', name: 'Usman Tariq', business: 'Tariq Properties', phone: '923121234567', interest: 'Real estate CRM', value: 110000, source: 'WhatsApp', stage: 'Won', followUp: 'Done' },
];

export const seedInvoices: Invoice[] = [
  { id: 'i1', number: 'INV-2026-001', client: 'Tariq Properties', phone: '923121234567', service: 'Real estate CRM — advance', amount: 55000, due: '2027-01-05', status: 'Paid' },
  { id: 'i2', number: 'INV-2026-002', client: 'Noor Boutique', phone: '923001234567', service: 'E-commerce store — milestone 1', amount: 40000, due: '2027-01-08', status: 'Unpaid' },
  { id: 'i3', number: 'INV-2026-003', client: 'Javed Foods', phone: '923331234567', service: 'Restaurant POS setup', amount: 30000, due: '2026-12-28', status: 'Overdue' },
];

export const seedAppointments: Appointment[] = [
  { id: 'a1', client: 'Fatima Noor', phone: '923001234567', service: 'Project discovery call', date: '2027-01-02', time: '11:00', status: 'Booked' },
  { id: 'a2', client: 'Ali Raza', phone: '923211234567', service: 'Clinic system demo', date: '2027-01-02', time: '15:00', status: 'Booked' },
  { id: 'a3', client: 'Maryam Aslam', phone: '923451234567', service: 'Academy platform consultation', date: '2027-01-03', time: '12:30', status: 'Booked' },
];

export const templates = [
  { name: 'Follow-up', text: 'Assalamualaikum {name}, following up on your {interest}. Would you like a free live demo today?' },
  { name: 'Invoice reminder', text: 'Assalamualaikum {name}, a gentle reminder about your invoice. Please let me know if you need the payment details again.' },
  { name: 'Appointment reminder', text: 'Assalamualaikum {name}, reminder for your appointment. Please confirm if the time still works for you.' },
  { name: 'Thank you', text: 'Thank you {name} for trusting us with your project. We will keep you updated at every step.' },
];
