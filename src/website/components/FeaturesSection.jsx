import {
  BellRing,
  BrainCircuit,
  CalendarRange,
  ChartNoAxesCombined,
  Check,
  CircleDollarSign,
  ClipboardCheck,
  Database,
  Gauge,
  Lightbulb,
  Network,
  Radar,
  ShieldAlert,
  Sparkles,
  Target,
  UsersRound,
  Workflow,
} from 'lucide-react';
import { platformFeatures, pricingPackages } from '../featuresData';
import { useReveal } from '../hooks/useReveal';

const featureIcons = [
  Target,
  CircleDollarSign,
  CalendarRange,
  BrainCircuit,
  Gauge,
  ChartNoAxesCombined,
  Radar,
  ClipboardCheck,
  UsersRound,
  Workflow,
  ShieldAlert,
  BrainCircuit,
  Database,
  BellRing,
  Lightbulb,
  UsersRound,
  ChartNoAxesCombined,
  Sparkles,
  Gauge,
];

export function FeaturesSection() {
  const reveal = useReveal();

  return (
    <section
      id="features"
      ref={reveal.ref}
      className={`reveal scroll-mt-28 ${reveal.visible ? 'show' : ''} mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm`}
    >
      <div className="relative overflow-hidden bg-slate-950 px-6 py-10 text-white md:px-10 md:py-12">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-200">
            <Sparkles className="h-4 w-4" />
            Complete PMEL capability
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">AI-integrated, results-focused features</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Plan, monitor, evaluate, learn, and act from one connected system built for accountable program delivery.
          </p>
        </div>
      </div>

      <div className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {platformFeatures.map((feature, index) => {
          const FeatureIcon = featureIcons[index % featureIcons.length];
          return (
            <article key={feature} className="group flex min-h-32 gap-4 bg-white p-5 transition hover:bg-indigo-50/60">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                <FeatureIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">Feature {String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-1.5 text-sm font-extrabold leading-5 text-slate-900">{feature}</h3>
              </div>
            </article>
          );
        })}
      </div>

      <div id="pricing" className="scroll-mt-28 bg-slate-50 px-6 py-10 md:px-10 md:py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-indigo-600">Plans and deployment</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">Choose the package that fits your team</h2>
          <p className="mt-3 leading-7 text-slate-600">Start with hosted access or deploy the complete PMEL System within your organization’s own infrastructure.</p>
        </div>

        <div className="mt-8 grid items-start gap-5 xl:grid-cols-3">
          {pricingPackages.map((plan) => (
            <article key={plan.name} className={`relative overflow-hidden rounded-3xl border bg-white p-6 shadow-sm ${plan.featured ? 'border-indigo-300 shadow-lg shadow-indigo-100' : 'border-slate-200'}`}>
              {plan.featured && <span className="absolute right-5 top-5 rounded-full bg-indigo-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">Most complete</span>}
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-950">{plan.name}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{plan.description}</p>

              <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Access payment</p>
                <p className="mt-1 text-3xl font-extrabold">{plan.accessPayment}</p>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                  <div><p className="text-slate-400">Yearly subscription</p><p className="mt-1 font-bold text-white">{plan.yearlySubscription}</p></div>
                  <div><p className="text-slate-400">Minimum users</p><p className="mt-1 font-bold text-white">{plan.minimumUsers}</p></div>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500">What’s included</p>
                <ul className="mt-4 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm leading-5 text-slate-700">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="h-3.5 w-3.5" /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {plan.note && <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs font-medium leading-5 text-amber-900">{plan.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
