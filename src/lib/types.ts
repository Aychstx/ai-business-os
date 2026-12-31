export type Stage = 'New Lead' | 'Contacted' | 'Interested' | 'Negotiation' | 'Won' | 'Lost';
export type Module = 'Overview' | 'CRM' | 'Invoices' | 'Appointments' | 'WhatsApp' | 'Analytics';

export interface Lead {
  id: string;
  name: string;
  business: string;
  phone: string;
  interest: string;
  value: number;
  source: string;
  stage: Stage;
  followUp: string;
}

export interface Invoice {
  id: string;
  number: string;
  client: string;
  phone: string;
  service: string;
  amount: number;
  due: string;
  status: 'Unpaid' | 'Paid' | 'Overdue';
}

export interface Appointment {
  id: string;
  client: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  status: 'Booked' | 'Completed' | 'Cancelled';
}

export interface MessageLog {
  id: string;
  to: string;
  template: string;
  text: string;
  at: string;
}
