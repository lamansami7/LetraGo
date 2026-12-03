'use client';
import { useState } from 'react';
import { Mail, Send, CheckCircle2, MapPin, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { storage } from '@/lib/storage';

const TOPICS = ['General question', 'Feedback on lessons', 'Bug report', 'Partnership', 'Content correction', 'Other'] as const;

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('General question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) return setError('Please tell us your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email so we can reply.');
    if (message.trim().length < 10) return setError('Give us a little more detail — at least 10 characters.');
    const messages = storage.get<unknown[]>('letrago.contactMessages', []);
    storage.set('letrago.contactMessages', [...messages, { name: name.trim(), email: email.trim(), topic, message: message.trim(), at: new Date().toISOString() }]);
    setSent(true);
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Contact</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-navy-900 sm:text-5xl dark:text-cream-100">We read<br />every message.</h1>
            <p className="mt-4 font-semibold leading-relaxed text-navy-700/80 dark:text-cream-200/70">Found a mistake in a lesson? Want a feature? Just want to say hola? Leto and the team are listening.</p>
            <ul className="mt-8 space-y-4 text-sm font-semibold text-navy-800 dark:text-cream-100/85">
              <li className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300"><Mail size={20} /></span>hola@letrago.app</li>
              <li className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-leaf-500/20 text-leaf-700 dark:text-leaf-300"><MapPin size={20} /></span>Built with caffeine in West Des Moines, Iowa</li>
              <li className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sun/25 text-amber-700 dark:text-sun"><Clock size={20} /></span>Replies within 1–2 business days</li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            {sent ? (
              <div className="rounded-4xl border border-leaf-500/30 bg-leaf-500/10 p-10 text-center shadow-soft">
                <CheckCircle2 size={48} className="mx-auto text-leaf-600 dark:text-leaf-400" />
                <h2 className="mt-4 text-2xl font-black text-navy-900 dark:text-cream-100">¡Mensaje recibido!</h2>
                <p className="mt-2 font-semibold text-navy-700/75 dark:text-cream-200/65">Gracias, {name.split(' ')[0] || 'friend'} — we got it and we will get back to you at <span className="font-black">{email.trim()}</span> soon.</p>
                <button onClick={() => { setSent(false); setName(''); setEmail(''); setMessage(''); setTopic('General question'); }} className="mt-6 rounded-2xl bg-navy-900 px-6 py-3.5 font-black text-cream-100 dark:bg-brand-500 dark:text-navy-950">Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-card sm:p-8 dark:border-cream-100/10 dark:bg-navy-900">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Name</label>
                    <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-2xl border-2 border-navy-900/10 bg-white px-4 py-3.5 font-semibold outline-none focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100" placeholder="Diego Ramírez" />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Email</label>
                    <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-2xl border-2 border-navy-900/10 bg-white px-4 py-3.5 font-semibold outline-none focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100" placeholder="you@example.com" />
                  </div>
                </div>
                <label htmlFor="topic" className="mt-4 block text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Topic</label>
                <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value as (typeof TOPICS)[number])} className="mt-1.5 w-full rounded-2xl border-2 border-navy-900/10 bg-white px-4 py-3.5 font-semibold outline-none focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100">
                  {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <label htmlFor="message" className="mt-4 block text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Message</label>
                <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className="mt-1.5 w-full rounded-2xl border-2 border-navy-900/10 bg-white px-4 py-3.5 font-semibold outline-none focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100" placeholder="¿Qué tal? I noticed that…" />
                {error && <p role="alert" className="mt-3 rounded-2xl border border-brand-600/30 bg-brand-500/10 px-4 py-3 text-sm font-bold text-brand-700 dark:text-brand-300">{error}</p>}
                <button type="submit" className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5"><Send size={18} /> Send message</button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
