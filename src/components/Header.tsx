import type { Module } from '../lib/types';

const modules: Module[] = ['Overview', 'CRM', 'Invoices', 'Appointments', 'WhatsApp', 'Analytics'];

export default function Header({ active, setActive }: { active: Module; setActive: (m: Module) => void }) {
  return (
    <header className="sticky top-0 z-10 bg-[#172333] text-white shadow">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8cfc0] font-black text-[#172333]">AQ</div>
          <div>
            <h1 className="leading-tight font-black">AI Business Operating System</h1>
            <p className="text-xs text-[#e8cfc0]">by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor</p>
          </div>
        </div>
        <nav className="ml-auto flex flex-wrap gap-1">
          {modules.map((m) => (
            <button key={m} onClick={() => setActive(m)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${active === m ? 'bg-[#e8cfc0] text-[#172333]' : 'hover:bg-white/10'}`}>
              {m}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
