'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';
import { storage } from '@/lib/storage';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Learn',
    links: [
      { label: 'Learning Path', href: '/learn' },
      { label: 'Alphabet Center', href: '/alphabet' },
      { label: 'Practice Center', href: '/practice' },
      { label: 'Flashcards', href: '/flashcards' },
      { label: 'Quizzes & Tests', href: '/quizzes' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Vocabulary Dictionary', href: '/vocabulary' },
      { label: 'Listening & Speaking', href: '/listening' },
      { label: 'Your Progress', href: '/progress' },
      { label: 'Dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Help & FAQ', href: '/help' },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setError('Please enter a valid email.');
      return;
    }
    const list = storage.get<string[]>('letrago.newsletter', []);
    if (!list.includes(clean)) storage.set('letrago.newsletter', [...list, clean]);
    setSubscribed(true);
    setError('');
  };

  return (
    <footer className="border-t border-navy-900/10 bg-navy-950 text-cream-100 dark:border-cream-100/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm font-semibold leading-relaxed text-cream-200/80">
              Learn Spanish. One lesson at a time. From your first letter to real conversations — free.
            </p>
            <form onSubmit={subscribe} className="mt-6 max-w-xs">
              <label htmlFor="newsletter" className="text-xs font-black uppercase tracking-widest text-cream-200/60">
                Leto's weekly Spanish tip
              </label>
              {subscribed ? (
                <p className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-leaf-500/20 px-4 py-3 text-sm font-bold text-leaf-300">
                  <CheckCircle2 size={18} /> ¡Gracias! You're on the list.
                </p>
              ) : (
                <div className="mt-2 flex overflow-hidden rounded-2xl bg-cream-100/10 ring-1 ring-cream-100/20 focus-within:ring-2 focus-within:ring-brand-400">
                  <input
                    id="newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="you@example.com"
                    className="w-full bg-transparent px-4 py-3 text-sm text-cream-100 placeholder-cream-200/40 outline-none"
                    aria-label="Email for newsletter"
                  />
                  <button type="submit" aria-label="Subscribe" className="px-4 text-brand-400 transition-colors hover:bg-brand-500 hover:text-white">
                    <Send size={18} />
                  </button>
                </div>
              )}
              {error && <p className="mt-2 text-xs font-bold text-brand-300">{error}</p>}
            </form>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} className="lg:col-span-2" aria-label={col.title}>
              <h3 className="text-xs font-black uppercase tracking-widest text-cream-200/60">{col.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm font-bold text-cream-100/85 transition-colors hover:text-brand-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-cream-200/60">Motto</h3>
            <p className="mt-3 text-sm font-bold italic text-cream-100/85">“Aprende un poquito cada día.”</p>
            <p className="text-xs text-cream-200/50">Learn a little every day.</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cream-100/10 pt-6 text-xs font-semibold text-cream-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} LetraGo. Made with demasiado café y muchas ganas.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-cream-100">Privacy</Link>
            <Link href="/help" className="hover:text-cream-100">Help</Link>
            <Link href="/contact" className="hover:text-cream-100">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
