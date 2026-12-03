'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, LifeBuoy, Mail } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const FAQS: { q: string; a: string }[] = [
  { q: 'Do I need to pay anything?', a: 'No. This build of LetraGo is free, and your progress is saved locally on your device. No card, no trial countdown, no “premium” nags.' },
  { q: 'My progress disappeared after switching browsers. Why?', a: 'Progress is stored in your browser\'s localStorage — it does not travel between browsers or devices yet. Use the same browser on the same device, and resist “clear site data”. Cloud sync is on the roadmap (see Settings → Backend-ready).' },
  { q: 'The audio speaks with a robot voice — is that okay?', a: 'Yes. Audio uses your browser\'s built-in Spanish text-to-speech, which is genuine Spanish audio generated on your device. Voice quality depends on the voices installed in your OS/browser. If nothing plays, check your volume and that your browser supports speechSynthesis (all modern ones do).' },
  { q: 'El micrófono no me escucha… how do I fix speaking practice?', a: 'Check the mic icon in your browser\'s address bar and allow microphone access on HTTPS or localhost. Chrome works best. If recognition repeatedly fails, use “Type it instead” — every phrase in Speak & Check has a text alternative that awards the same XP.' },
  { q: 'Why are later levels locked?', a: 'LetraGo follows a real curriculum: each level unlocks when you finish every lesson in the previous level. It protects you from grammar gaps. Completed lessons stay replayable forever, so reviewing is encouraged.' },
  { q: 'Can I retake a quiz to improve my score?', a: 'Absolutely — as many times as you like. Your best score is kept, and the quiz screen shows every missed question with an explanation.' },
  { q: 'How is XP awarded?', a: '+10 XP per correctly answered graded activity, plus a completion bonus per lesson (its listed XP). Flashcards give flat review XP, quizzes pay 10–15 XP per correct answer, and marking vocabulary “learned” pays +5 XP. Streaks grow when you earn XP on consecutive calendar days.' },
  { q: 'I found a wrong answer in a lesson. What should I do?', a: 'Thank you! Tell us via the Contact page — every report is checked by a human, and corrections ship in content updates. Include the lesson name and what you saw.' },
  { q: 'Does LetraGo teach Spain Spanish or Latin American Spanish?', a: 'Both are legitimate, wonderful Spanish. Audio defaults to a Latin American voice where available, lessons accept both ceceo (“th”) and seseo (“s”) variants, and we mention regional differences in special-sound notes.' },
  { q: 'Can I print a certificate?', a: 'Yes! Finish every lesson in a level, open Progress, and use “Print certificate”. Your name and the completion date are rendered on it.' },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300"><LifeBuoy size={15} /> Help Center</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-navy-900 sm:text-5xl dark:text-cream-100">Frequently asked<br />questions</h1>
        <p className="mt-3 font-semibold text-navy-700/75 dark:text-cream-200/65">Everything about accounts, streaks, audio, locking and certificates — answered straight.</p>

        <div className="mt-10 divide-y divide-navy-900/10 rounded-4xl border border-navy-900/10 bg-cream-50 shadow-soft dark:divide-cream-100/10 dark:border-cream-100/10 dark:bg-navy-900">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                  <span className="font-black leading-snug text-navy-900 dark:text-cream-100">{item.q}</span>
                  <ChevronDown size={20} className={`shrink-0 text-navy-700/55 transition-transform duration-300 dark:text-cream-200/55 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && <div className="px-6 pb-5 text-sm font-semibold leading-relaxed text-navy-800/90 dark:text-cream-100/80">{item.a}</div>}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-4xl bg-navy-950 p-6 text-center text-cream-100">
          <Mail size={26} className="mx-auto text-sun" />
          <h2 className="mt-2 font-black">Still stuck?</h2>
          <p className="mt-1 text-sm font-semibold text-cream-200/70">Write to us — a real human reads it.</p>
          <Link href="/contact" className="mt-4 inline-block rounded-2xl bg-brand-500 px-6 py-3.5 font-black text-white transition-transform hover:-translate-y-0.5">Contact the team</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
