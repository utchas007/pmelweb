import { rbacRoles } from '../data';

const roleCardStyles = [
  'border-slate-300 bg-gradient-to-br from-slate-100 to-slate-50',
  'border-indigo-200 bg-gradient-to-br from-indigo-50 to-white',
  'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white',
  'border-violet-200 bg-gradient-to-br from-violet-50 to-white',
];

export function TeamVisualization() {
  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-[#f5f8ff] to-[#eef3ff] p-8 shadow-sm md:p-10">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">Team Visualization</h2>
      <p className="mt-3 text-slate-600">Role-based access control for secure team collaboration in PMEL AI System.</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-4">
        {rbacRoles.map((item, index) => {
          const RoleIcon = item.icon;
          return (
            <article
              key={item.role}
              className={`group relative overflow-hidden rounded-2xl border p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${roleCardStyles[index]}`}
              style={{
                transformStyle: 'preserve-3d',
                boxShadow: '0 1px 0 rgba(255,255,255,0.9) inset, 0 14px 26px rgba(15,23,42,0.08), 0 4px 10px rgba(15,23,42,0.06)',
              }}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-white/30 blur-2xl" />
              <div className="flex items-center justify-between gap-2">
                <div className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] ${item.color}`}>
                  {item.role}
                </div>
                <div className="rounded-lg border border-white/50 bg-white/70 p-1.5 text-slate-700 shadow-sm">
                  <RoleIcon className="h-4 w-4" />
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {item.access.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-lg border border-slate-200 bg-white/95 px-3 py-2 shadow-sm transition group-hover:translate-x-0.5"
                    style={{ transform: 'translateZ(8px)' }}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
