import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Target, Heart, Zap, GraduationCap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'About Us', description: 'Why LetraGo exists and who Leto is.' };

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">About LetraGo</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-navy-900 sm:text-6xl dark:text-cream-100">We believe anyone can speak Spanish.</h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold leading-relaxed text-navy-700/85 dark:text-cream-200/75">LetraGo was built on a stubborn, hopeful idea: that the alphabet is where every great Spanish conversation begins. Not with grammar jargon, not with shame about mistakes — just one letter, one word, one lesson at a time.</p>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 -z-10 scale-105 rounded-full bg-gradient-to-br from-sun/40 to-brand-400/20 blur-3xl" />
              <div className="mx-auto max-w-sm overflow-hidden rounded-4xl border border-navy-900/10 bg-cream-100 shadow-card">
                <img src="/leto-read.png" alt="Leto the parrot sitting on a stack of books, reading" className="h-full w-full object-cover" />
              </div>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-2xl font-black text-navy-900 dark:text-cream-100"><Heart size={24} className="text-brand-500" fill="currentColor" /> Meet Leto, your coach</h2>
              <p className="mt-3 font-semibold leading-relaxed text-navy-700/80 dark:text-cream-200/70">Leto is a scarlet-macaw parrot with a very strong opinion: languages are learned by <em>using</em> them, not by fearing them. Leto wrote every example sentence, celebrates every 5 XP, and refuses to let you quit a lesson you almost finished.</p>
              <h2 className="mt-8 flex items-center gap-2 text-2xl font-black text-navy-900 dark:text-cream-100"><Target size={24} className="text-brand-500" /> What we stand for</h2>
              <ul className="mt-3 space-y-3">
                {[
                  'Content that is actually correct — every example reviewed for natural, modern Spanish',
                  'Honest feedback: we explain mistakes in plain English, we never fake audio, and we never grade your pronunciation behind your back',
                  'Progress you can see — XP, streaks, and certificates earned from real work, not vanity',
                  'Free to start, friendly to finish',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-navy-800 dark:text-cream-100/85">
                    <Zap size={16} className="mt-0.5 shrink-0 text-sun" fill="currentColor" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 rounded-4xl bg-navy-950 p-8 text-center text-cream-100">
            <GraduationCap size={36} className="mx-auto text-sun" />
            <h2 className="mt-3 text-2xl font-black sm:text-3xl">Ready to earn your first “First Lesson” badge?</h2>
            <Link href="/auth?mode=signup" className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5">Start free <ArrowRight size={18} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
