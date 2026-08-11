import { Briefcase, Crown, PenSquare, ShieldCheck } from 'lucide-react';

export const values = [
  'AI-assisted decision intelligence',
  'Automated insight generation and reporting',
  'Explainable recommendations for managers',
  'Continuous learning with human oversight',
  'AI-powered data analysis',
  'Adaptive program management',
];

export const carouselSlides = [
  {
    title: 'Government Organizations',
    subtitle: 'AI-enabled governance for national and local programs',
    body: 'Use AI to summarize field signals, identify delivery gaps, and support policy-level performance decisions with structured PMEL evidence.',
    gradient: 'from-[#0B1E3D] via-[#123C7A] to-[#1E63C7]',
  },
  {
    title: 'NGO Programs',
    subtitle: 'AI-driven accountability at field execution level',
    body: 'Automate progress interpretation, anomaly detection, and narrative reporting so program teams can act faster and smarter.',
    gradient: 'from-[#12351D] via-[#1F6B36] to-[#2FA157]',
  },
  {
    title: 'International Agencies',
    subtitle: 'Scale AI insight across multi-country portfolios',
    body: 'Harmonize indicators and use AI-assisted analysis to compare outcomes across regions, partners, and implementation models.',
    gradient: 'from-[#2B1D4A] via-[#4B2D8A] to-[#6C44BF]',
  },
  {
    title: 'Donor & Funding Partners',
    subtitle: 'See funding performance with AI-backed evidence',
    body: 'Generate board-ready summaries, variance explanations, and risk signals automatically for milestone and compliance reviews.',
    gradient: 'from-[#1F1A4A] via-[#3A2F8A] to-[#5A4CC7]',
  },
];

export const stats = [
  { label: 'AI Insights Generated', value: 24000, suffix: '+' },
  { label: 'Indicators Interpreted', value: 12000, suffix: '+' },
  { label: 'Reporting Turnaround Gain', value: 68, suffix: '%' },
];

export const rbacRoles = [
  { role: 'Super Admin', access: ['Organizations', 'User Management', 'All Modules', 'Audit & Settings'], color: 'bg-slate-900 text-white', icon: Crown },
  { role: 'M&E Focal', access: ['Project Setup', 'Monitoring', 'Evaluation', 'Reports'], color: 'bg-indigo-600 text-white', icon: ShieldCheck },
  { role: 'Management', access: ['Dashboards', 'Results Review', 'Risk Review', 'Approval'], color: 'bg-emerald-600 text-white', icon: Briefcase },
  { role: 'Collector', access: ['Data Entry', 'Assigned Modules', 'Submit Updates'], color: 'bg-violet-600 text-white', icon: PenSquare },
];
