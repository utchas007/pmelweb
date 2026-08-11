import { values } from '../data';
import { useReveal } from '../hooks/useReveal';

const valueStyles = [
  {
    card: 'border-indigo-200 bg-gradient-to-br from-indigo-50 to-indigo-100/70 text-indigo-800',
    badge: 'bg-indigo-600 text-white',
  },
  {
    card: 'border-violet-200 bg-gradient-to-br from-violet-50 to-violet-100/70 text-violet-800',
    badge: 'bg-violet-600 text-white',
  },
  {
    card: 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/70 text-emerald-800',
    badge: 'bg-emerald-600 text-white',
  },
  {
    card: 'border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-fuchsia-100/70 text-fuchsia-800',
    badge: 'bg-fuchsia-600 text-white',
  },
  {
    card: 'border-cyan-200 bg-gradient-to-br from-cyan-50 to-cyan-100/70 text-cyan-800',
    badge: 'bg-cyan-600 text-white',
  },
  {
    card: 'border-amber-200 bg-gradient-to-br from-amber-50 to-amber-100/70 text-amber-800',
    badge: 'bg-amber-600 text-white',
  },
];

export function AboutSection() {
  const reveal = useReveal();

  return (
    <section
      id="about"
      ref={reveal.ref}
      className={`reveal scroll-mt-28 ${reveal.visible ? 'show' : ''} mt-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-[#f8fbff] to-[#f3f7ff] p-10 shadow-sm md:p-14`}
    >
      <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">About Us</h2>
      <p className="mt-5 max-w-5xl text-xl leading-relaxed text-slate-600">
        We build AI-native PMEL systems that turn operational complexity into measurable intelligence. Our platform combines project setup,
        stakeholder analysis, planning, monitoring, evaluation, and adaptive learning with decision-grade AI assistance.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {values.map((value, index) => {
          const style = valueStyles[index];
          return (
            <div
              key={value}
              className={`group rounded-2xl border px-5 py-5 text-base font-bold transition duration-300 hover:-translate-y-1 ${style.card}`}
              style={{
                transformStyle: 'preserve-3d',
                boxShadow: '0 1px 0 rgba(255,255,255,0.9) inset, 0 18px 34px rgba(15,23,42,0.08), 0 6px 12px rgba(15,23,42,0.06)',
              }}
            >
              <div
                className={`mb-3 inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold shadow-sm ${style.badge}`}
                style={{ transform: 'translateZ(14px)' }}
              >
                AI
              </div>
              <div style={{ transform: 'translateZ(10px)' }}>{value}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
