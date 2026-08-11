import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const emptyForm = { name: '', organization: '', email: '', message: '' };

export function ContactSection() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const reveal = useReveal();

  const updateField = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill Name, Email, and Message.');
      return;
    }

    const submission = Object.fromEntries(new FormData(event.currentTarget));

    const formId = import.meta.env.VITE_FORMSPREE_FORM_ID || 'mppawgpy';
    if (!formId) {
      setError('The contact form is not configured yet. Please email us directly.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submission),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        const message = result?.errors?.map((item) => item.message).filter(Boolean).join(' ');
        throw new Error(message || 'Formspree could not send the message.');
      }

      setSuccess('Thank you. Your message has been sent.');
      setForm(emptyForm);
    } catch (submissionError) {
      setError(submissionError.message || 'We could not send your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={reveal.ref}
      className={`reveal scroll-mt-28 ${reveal.visible ? 'show' : ''} mt-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-[#f5f8ff] to-[#edf2ff] p-8 shadow-sm md:p-10`}
    >
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">Contact Us</h2>
      <p className="mt-3 text-slate-600">Talk to us about deploying PMEL AI System to automate reporting, improve decision quality, and scale program intelligence.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-white to-indigo-50 p-4 shadow-[0_14px_30px_rgba(30,64,175,0.10)] transition hover:-translate-y-0.5">
          <div className="inline-flex rounded-lg border border-indigo-200 bg-white p-2 text-indigo-600 shadow-sm">
            <Mail className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-bold text-slate-900">Email</p>
          <a href="mailto:hello@pmel.ai" className="text-sm text-slate-600 transition hover:text-indigo-600">hello@pmel.ai</a>
        </div>
        <div className="rounded-2xl border border-violet-200/70 bg-gradient-to-br from-white to-violet-50 p-4 shadow-[0_14px_30px_rgba(109,40,217,0.10)] transition hover:-translate-y-0.5">
          <div className="inline-flex rounded-lg border border-violet-200 bg-white p-2 text-violet-600 shadow-sm">
            <Phone className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-bold text-slate-900">Phone</p>
          <div className="space-y-1 text-sm text-slate-600">
            <a href="tel:+8801711809761" className="block transition hover:text-indigo-600">Bangladesh: +880 1711-809761</a>
            <a href="tel:+16478318235" className="block transition hover:text-indigo-600">Canada: +1 647-831-8235</a>
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-white to-emerald-50 p-4 shadow-[0_14px_30px_rgba(5,150,105,0.10)] transition hover:-translate-y-0.5">
          <div className="inline-flex rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700 shadow-sm">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-bold text-slate-900">Address</p>
          <div className="space-y-1 text-sm text-slate-600">
            <p>Dhaka, Bangladesh</p>
            <p>136 Kitchener Road, Scarborough, ON M1E 2Y3, Canada</p>
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4 shadow-[0_18px_34px_rgba(15,23,42,0.08)] md:p-6">
        <div className="grid gap-3 md:grid-cols-2">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={updateField('name')}
            placeholder="Your Name *"
            autoComplete="name"
            required
            className="w-full rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          <input
            type="text"
            name="organization"
            value={form.organization}
            onChange={updateField('organization')}
            placeholder="Organization"
            className="w-full rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField('email')}
            placeholder="Email *"
            autoComplete="email"
            required
            className="w-full rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 md:col-span-2"
          />
          <textarea
            rows={4}
            name="message"
            value={form.message}
            onChange={updateField('message')}
            placeholder="Message *"
            required
            className="w-full rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 md:col-span-2"
          />
        </div>
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
        {error && <p role="alert" className="mt-3 text-sm font-semibold text-rose-600">{error}</p>}
        {success && <p role="status" className="mt-3 text-sm font-semibold text-emerald-600">{success}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_24px_rgba(79,70,229,0.35)] transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Sending...' : 'Submit Message'} <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
}
