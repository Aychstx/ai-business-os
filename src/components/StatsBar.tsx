import { money } from '../lib/business';

export default function StatsBar({ s }: { s: ReturnType<typeof import('../lib/business').stats> }) {
  const cards: [string, string][] = [
    ['Open pipeline', money(s.pipeline)],
    ['Won deals', money(s.won)],
    ['Collected', money(s.collected)],
    ['Outstanding', money(s.outstanding)],
    ['Appointments booked', String(s.booked)],
    ['Win rate', s.winRate + '%'],
  ];
  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {cards.map(([label, value]) => (
        <div key={label} className="card">
          <p className="text-xs font-bold tracking-wide text-[#8a6d5c] uppercase">{label}</p>
          <p className="mt-1 text-lg font-black text-[#172333]">{value}</p>
        </div>
      ))}
    </section>
  );
}
