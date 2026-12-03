import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What LetraGo does and does not do with your data — in plain English.' };

const SECTIONS: { title: string; body: string[] }[] = [
  { title: 'The short version', body: ['LetraGo is a demonstration build designed to run entirely in your browser. Your account, XP, streaks, completed lessons, achievements, saved words and settings are stored in your browser\'s localStorage on your device. We do not transmit any of it to a server, because there is no server holding it.'] },
  { title: 'What we store, and where', body: ['Account: a username, an email address, and a salted SHA-256 hash of your password — never the password itself. This lives in localStorage under “letrago.users.v1”.', 'Progress: XP, streak, completed lessons, quiz results, achievements, learned/saved words and daily-goal settings — under “letrago.progress.v1”.', 'Preferences: theme (light/dark), newsletter signups and contact-form messages — all stored locally under their own keys.'] },
  { title: 'What we do NOT do', body: ['We do not sell, rent or share your data (we don\'t have it).', 'We do not run third-party trackers or advertising pixels.', 'We do not use your likeness or voice anywhere — audio is generated locally by your browser\'s speech synthesis.', 'We do not build advertising profiles.'] },
  { title: 'Audio and speech features', body: ['Audio in lessons uses the Web Speech API (speech synthesis) built into your browser. Speech recognition for speaking practice, where supported, likewise runs through the browser. Chrome may send audio to its own speech service when recognition is active — that is governed by your browser vendor\'s privacy policy, not ours. If you are not comfortable with that, use the typing fallback in every speaking exercise.'] },
  { title: 'Clearing your data', body: ['Use Settings → Reset learning progress to wipe XP and progress but keep your account. Use Settings → Delete account to remove the account and wipe everything tied to it on this device. Clearing your browser\'s site data for LetraGo also removes everything, permanently.'] },
  { title: 'If we enable cloud sync later', body: ['A future hosted version would authenticate you with Supabase (email + salted password or magic link), store your progress in a Postgres database protected by row-level security, and process data only to run the learning service. This policy will be updated before that change ships, and local data would remain yours.'] },
  { title: 'Children', body: ['LetraGo is appropriate for learners of any age. Because data stays on the device and no profile is created online, using this build does not require parental consent.'] },
  { title: 'Contact', body: ['Questions about privacy? Email hola@letrago.app or visit the Contact page. We answer like humans, not legal departments.'] },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Privacy</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-navy-900 sm:text-5xl dark:text-cream-100">Plain-English<br />Privacy Policy</h1>
        <p className="mt-3 text-sm font-bold uppercase tracking-widest text-navy-700/45 dark:text-cream-200/40">Last updated: December 2026</p>
        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-black text-navy-900 dark:text-cream-100">{s.title}</h2>
              {s.body.map((p, i) => <p key={i} className="mt-2 font-semibold leading-relaxed text-navy-800/90 dark:text-cream-100/80">{p}</p>)}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
