import logo from '../../../assets/pmel-logo.svg';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="PMEL Logo" className="h-10 w-10 rounded-xl object-cover shadow-sm" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">PMEL Platform</p>
            <p className="text-lg font-extrabold tracking-tight text-slate-950">PMEL AI System</p>
          </div>
        </div>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative -translate-y-0 text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:text-indigo-700"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-indigo-600 transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a href="https://pmel.ai/app" className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-300/60 transition hover:-translate-y-0.5 hover:bg-slate-800">
          Open App
        </a>
      </div>
    </header>
  );
}
