import Link from 'next/link';
import {
  ArrowRight, Sparkles, CheckCircle2, Zap, Flame, Play, Map, Type, Mic, LineChart,
  Trophy, BookOpenCheck, Users, Globe, ChevronRight, Star, Layers, ClipboardCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ALL_LESSONS, totalActivityCount, COURSES } from '@/data/courses';
import { VOCABULARY } from '@/data/vocabulary';
import { SPANISH_ALPHABET } from '@/data/alphabet';

export default function HomePage() {
  const totalLessons = ALL_LESSONS.length;
  const totalActivities = totalActivityCount();
  const totalWords = VOCABULARY.length;

  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-sun/30 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-64 h-96 w-96 rounded-full bg-leaf-400/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24">
            <div className="relative lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">
                <Sparkles size={14} /> The friendliest way to learn Spanish
              </span>
              <h1 className="mt-5 text-5xl font-black leading-[1.02] tracking-tight text-navy-900 sm:text-6xl xl:text-7xl dark:text-cream-100">
                Your Spanish<br />
                journey{' '}
                <span className="relative inline-block text-brand-500">
                  starts here.
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 220 12" fill="none" aria-hidden="true">
                    <path d="M2 8c60-5 156-5 216 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="text-sun" strokeDasharray="1 14" />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-lg font-semibold leading-relaxed text-navy-700/85 dark:text-cream-200/75">
                LetraGo takes complete beginners from the alphabet to real conversations — with bite-size
                lessons, instant feedback, quizzes, flashcards, and a parrot cheering you on the whole way.
              </p>
              <p className="mt-3 text-xs font-black uppercase tracking-[0.25em] text-navy-700/50 dark:text-cream-200/40">
                Learn Spanish. One lesson at a time.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/auth?mode=signup" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 text-lg font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5">
                  Start Learning <ArrowRight size={20} strokeWidth={2.5} />
                </Link>
                <Link href="/learn" className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-navy-900/15 bg-white/60 px-7 py-4 text-lg font-black text-navy-900 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-navy-900/30 dark:border-cream-100/20 dark:bg-cream-100/5 dark:text-cream-100 dark:hover:border-cream-100/40">
                  <Play size={19} fill="currentColor" /> Explore Lessons
                </Link>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-navy-700/70 dark:text-cream-200/55">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-leaf-600 dark:text-leaf-400" /> Free forever plan</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-leaf-600 dark:text-leaf-400" /> No credit card</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-leaf-600 dark:text-leaf-400" /> Progress saved automatically</span>
              </div>
            </div>

            {/* Hero visual — mascot + floating dashboard preview */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-md">
                <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-br from-sun/40 via-brand-400/20 to-leaf-400/30 blur-3xl" aria-hidden="true" />
                <img
                  src="/leto.png"
                  alt="Leto, the LetraGo parrot mascot, waving hello"
                  className="relative mx-auto w-72 select-none rounded-4xl object-cover shadow-card ring-8 ring-sun/40 sm:w-80 lg:w-96"
                />
                {/* Floating stat cards */}
                <div className="absolute -left-2 top-6 w-40 animate-float rounded-2xl border border-navy-900/10 bg-white/90 p-3 shadow-card backdrop-blur sm:w-44 dark:border-cream-100/10 dark:bg-navy-900/90" style={{ animationDelay: '0.6s' }}>
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sun/30 text-brand-600"><Zap size={17} fill="currentColor" /></span>
                    <div><p className="text-base font-black leading-none text-navy-900 dark:text-cream-100">250 XP</p><p className="mt-1 text-[9px] font-black uppercase tracking-widest text-navy-700/50 dark:text-cream-200/45">This week</p></div>
                  </div>
                </div>
                <div className="absolute -right-1 top-32 w-40 animate-float rounded-2xl border border-navy-900/10 bg-white/90 p-3 shadow-card backdrop-blur sm:-right-6 sm:w-44 dark:border-cream-100/10 dark:bg-navy-900/90" style={{ animationDelay: '1.4s' }}>
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500/15 text-brand-600"><Flame size={17} fill="currentColor" /></span>
                    <div><p className="text-base font-black leading-none text-navy-900 dark:text-cream-100">12 days</p><p className="mt-1 text-[9px] font-black uppercase tracking-widest text-navy-700/50 dark:text-cream-200/45">Streak</p></div>
                  </div>
                </div>
                <div className="absolute -left-2 bottom-16 w-44 animate-float rounded-2xl border border-navy-900/10 bg-white/90 p-3 shadow-card backdrop-blur sm:-left-8 sm:w-52 dark:border-cream-100/10 dark:bg-navy-900/90" style={{ animationDelay: '2.1s' }}>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-leaf-700 dark:text-leaf-300">Daily goal</p>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-navy-900/10 dark:bg-cream-100/10"><div className="h-full w-4/5 rounded-full bg-leaf-500" /></div>
                  <p className="mt-1.5 text-[10px] font-bold text-navy-700/60 dark:text-cream-200/50">24 / 30 XP — almost there!</p>
                </div>
                <div className="absolute -right-1 bottom-2 flex animate-float items-center gap-2 rounded-2xl bg-navy-900 px-3.5 py-2.5 shadow-card dark:bg-cream-100" style={{ animationDelay: '0.9s' }}>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500 text-sm font-black text-white">Ñ</span>
                  <div><p className="text-[10px] font-black leading-none text-cream-100 dark:text-navy-950">¡Aprende la eñe!</p><p className="mt-1 text-[8px] font-bold uppercase tracking-widest text-cream-200/60 dark:text-navy-700/70">Level 1 · Lesson 4</p></div>
                </div>
              </div>
            </div>
          </div>
          {/* Stats strip */}
          <div className="border-y border-navy-900/10 bg-navy-900 py-4 text-cream-100 dark:border-cream-100/10 dark:bg-navy-950">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 text-center sm:grid-cols-4 sm:px-6 lg:px-8">
              {[
                { n: String(totalLessons), d: 'Bite-size lessons' },
                { n: `${totalActivities}+`, d: 'Interactive exercises' },
                { n: String(totalWords), d: 'Dictionary entries' },
                { n: String(SPANISH_ALPHABET.length), d: 'Letters to master' },
              ].map((s) => (
                <div key={s.d}>
                  <p className="text-2xl font-black text-sun sm:text-3xl">{s.n}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-cream-200/70 sm:text-[11px]">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FEATURES ─────────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-center text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Why LetraGo</p>
          <h2 className="mt-2 text-center text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Everything you need,<br className="hidden sm:block" /> nothing you don't.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Type, title: 'Alphabet Mastery', desc: 'All 27 letters with Spanish names, sounds, examples, audio and special lessons for Ñ, RR, J, LL and more.', href: '/alphabet', tint: 'bg-sun/25 text-amber-700' },
              { icon: Map, title: 'Guided Learning Path', desc: 'Five levels from foundations to conversation. Lessons unlock as you master the ones before them.', href: '/learn', tint: 'bg-leaf-500/20 text-leaf-700 dark:text-leaf-300' },
              { icon: ClipboardCheck, title: 'Quizzes & Tests', desc: 'Unit quizzes and level assessments built from real lesson content — with explanations for every answer.', href: '/quizzes', tint: 'bg-brand-500/15 text-brand-700 dark:text-brand-300' },
              { icon: Mic, title: 'Listening & Speaking', desc: 'Hear native-style Spanish audio and practice saying it out loud with built-in speech recognition.', href: '/listening', tint: 'bg-navy-900/10 text-navy-800 dark:bg-cream-100/10 dark:text-cream-100' },
              { icon: Layers, title: 'Smart Flashcards', desc: 'Flip, shuffle, mark as learned or flag for review — with your own personal review pile.', href: '/flashcards', tint: 'bg-leaf-500/20 text-leaf-700 dark:text-leaf-300' },
              { icon: LineChart, title: 'Real Progress Tracking', desc: 'XP, streaks, daily goals, achievement badges, charts, and printable certificates for every level.', href: '/progress', tint: 'bg-brand-500/15 text-brand-700 dark:text-brand-300' },
            ].map(({ icon: Icon, title, desc, href, tint }) => (
              <Link key={title} href={href} className="group rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card dark:border-cream-100/10 dark:bg-navy-900">
                <span className={`inline-flex items-center justify-center rounded-2xl p-3 ${tint}`}><Icon size={26} /></span>
                <h3 className="mt-4 text-lg font-black text-navy-900 dark:text-cream-100">{title}</h3>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-navy-700/75 dark:text-cream-200/60">{desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-brand-600 transition-all group-hover:gap-2 dark:text-brand-300">Explore <ChevronRight size={14} /></span>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── LEARNING PATH PREVIEW ────────────────────────────── */}
        <section className="bg-navy-950 py-16 text-cream-100 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-400">The path</p>
                <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">From <span className="text-sun">“hola”</span> to <span className="text-leaf-300">¡conversaciones reales!</span></h2>
              </div>
              <Link href="/learn" className="inline-flex items-center gap-2 rounded-2xl border-2 border-cream-100/20 px-5 py-3 text-sm font-black text-cream-100 transition-colors hover:border-brand-400 hover:text-brand-300">View full path <ArrowRight size={16} /></Link>
            </div>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {COURSES.map((level) => (
                <li key={level.id} className="relative rounded-3xl border border-cream-100/10 bg-navy-900 p-5 transition-colors hover:border-brand-500/50">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-lg font-black text-white">{level.number}</span>
                  <h3 className="mt-3 font-black leading-tight">{level.title}</h3>
                  <p className="mt-1 text-[11px] font-semibold leading-snug text-cream-200/55">{level.subtitle}</p>
                  <p className="mt-2 text-[9px] font-black uppercase tracking-[0.25em] text-sun/80">{level.units.reduce((n, u) => n + u.lessons.length, 0)} lessons</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── DAILY PRACTICE CTA ───────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 p-8 text-white shadow-card sm:p-12">
            <Flame className="absolute -right-6 -top-6 h-48 w-48 text-white/10" aria-hidden="true" />
            <div className="relative max-w-2xl">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-sun">Daily practice</p>
              <h2 className="mt-2 text-3xl font-black leading-tight sm:text-5xl">Five minutes a day. Una vida hablando español.</h2>
              <p className="mt-4 font-semibold text-white/90">Short, focused sessions beat weekend marathons. Build a streak, hit your daily XP goal, and watch the grammar stick.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/practice" className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-4 font-black text-brand-700 transition-transform hover:-translate-y-0.5">Start today's practice <ArrowRight size={19} /></Link>
                <Link href="/auth?mode=signup" className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 px-6 py-4 font-black text-white transition-colors hover:border-white">Create free account</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SOCIAL PROOF-ish STRIP ───────────────────────────── */}
        <section className="border-t border-navy-900/10 bg-cream-50 py-10 dark:border-cream-100/10 dark:bg-navy-900">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 text-sun" aria-hidden="true">{[...Array(5)].map((_, i) => <Star key={i} size={22} fill="currentColor" />)}</div>
            <p className="max-w-2xl text-lg font-extrabold leading-snug text-navy-900 dark:text-cream-100">“From pointing at menus to laughing with my host family — ten focused minutes a day is what made the difference.”</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-navy-700/55 dark:text-cream-200/50">The journey every LetraGo learner is on</p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-6 text-[11px] font-black uppercase tracking-[0.2em] text-navy-700/45 dark:text-cream-200/40">
              <span className="inline-flex items-center gap-2"><Users size={15} /> Built for beginners</span>
              <span className="inline-flex items-center gap-2"><Globe size={15} /> Latin &amp; Spain Spanish audio</span>
              <span className="inline-flex items-center gap-2"><BookOpenCheck size={15} /> Content reviewed for correctness</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
