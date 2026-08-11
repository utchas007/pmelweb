import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import logo from '../../../assets/pmel-logo.svg';
import { stats } from '../data';
import { useReveal } from '../hooks/useReveal';
import { AnimatedCount } from './AnimatedCount';

export function HeroSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const reveal = useReveal();

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x, y });
  };

  return (
    <>
      <div id="home" className="scroll-mt-28" />
      <section
        ref={reveal.ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className={`reveal ${reveal.visible ? 'show' : ''} relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-16 text-white shadow-2xl shadow-indigo-900/20 md:px-14 md:py-28`}
      >
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-indigo-400/20 blur-2xl transition-transform duration-300"
          style={{ transform: `translate(${parallax.x * 24}px, ${parallax.y * 24}px)` }}
        />
        <div
          className="pointer-events-none absolute -bottom-16 left-12 h-56 w-56 rounded-full bg-violet-300/20 blur-2xl transition-transform duration-300"
          style={{ transform: `translate(${parallax.x * -18}px, ${parallax.y * -18}px)` }}
        />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex flex-wrap items-center gap-40">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-2 py-1 pr-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-100">
                <img src={logo} alt="PMEL" className="h-6 w-6 rounded-md object-cover" />
                <span>AI-Powered PMEL Platform</span>
              </div>
              <div className="group/inorizon relative inline-flex">
                <div
                  className="inorizon-credit inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-gradient-to-r from-slate-950/55 via-indigo-950/45 to-violet-950/40 py-1 pl-3 pr-1.5 text-white shadow-lg shadow-black/20 backdrop-blur-md"
                  aria-label="Developed by Inorizon AI"
                >
                  <span className="text-[10px] font-medium tracking-[0.08em] text-indigo-100/70">
                    developed by
                  </span>
                  <a
                    href="https://inorizon.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 rounded-lg transition duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950"
                    aria-label="Visit the Inorizon AI website"
                    aria-describedby="inorizon-tagline"
                  >
                    <span className="inorizon-mark rounded-lg border border-white/60 bg-black/40 px-3.5 py-1.5 text-[13px] font-medium leading-none tracking-[0.12em] text-white shadow-sm transition duration-300 group-hover:border-cyan-200/80 group-hover:bg-cyan-300/10 group-hover:text-cyan-50 group-hover:shadow-[0_0_18px_rgba(103,232,249,0.2)]">
                      INORIZON
                    </span>
                    <span className="inorizon-mark inorizon-ai-mark rounded-lg border border-white/55 bg-black/40 px-1 py-1 text-[11px] font-medium leading-none tracking-[0.08em] text-white/90 shadow-sm transition duration-300 group-hover:border-cyan-200/60 group-hover:bg-cyan-300/10 group-hover:text-cyan-50">
                      AI
                    </span>
                  </a>
                </div>
                <div
                  id="inorizon-tagline"
                  role="tooltip"
                  className="pointer-events-none invisible absolute right-1 top-full z-20 mt-1.5 translate-y-1.5 whitespace-nowrap text-[9px] font-medium tracking-[0.1em] text-white opacity-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out group-hover/inorizon:visible group-hover/inorizon:translate-y-0 group-hover/inorizon:opacity-100 group-focus-within/inorizon:visible group-focus-within/inorizon:translate-y-0 group-focus-within/inorizon:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  Intelligence Beyond Horizons
                </div>
              </div>
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight md:text-[50px]">
              AI Driven intelligence for PMEL - Planning, Monitoring, Evaluation, and Learning.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-indigo-100/95">
              PMEL AI System turns project data into actionable intelligence with automated summaries, risk signals, and management-ready recommendations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://pmel.ai/app" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/25 transition hover:-translate-y-0.5 hover:bg-emerald-600">
                Launch Workspace <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                Request Demo
              </a>
            </div>
          </div>
          <div className="grid gap-3 md:auto-rows-fr">
            <div className="flex min-h-[116px] items-center rounded-2xl border border-slate-700/80 bg-slate-900/85 p-4 shadow-xl shadow-black/30">
              <div className="flex items-center gap-3">
                <img src={logo} alt="PMEL Logo" className="h-14 w-14 rounded-2xl object-cover shadow-md" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">Official Logo</p>
                  <p className="text-lg font-extrabold text-white">PMEL AI System</p>
                </div>
              </div>
            </div>
            {stats.map((item) => (
              <div key={item.label} className="flex min-h-[116px] items-center rounded-2xl border border-slate-700/80 bg-slate-900/85 p-4 shadow-xl shadow-black/30">
                <div>
                  <p className="text-3xl font-extrabold tracking-tight">
                    <AnimatedCount end={item.value} suffix={item.suffix} />
                  </p>
                  <p className="text-sm text-slate-300">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
