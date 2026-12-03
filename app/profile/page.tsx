'use client';
import { useState } from 'react';
import Link from 'next/link';
import { UserRound, LogOut, Zap, Flame, BookOpenCheck, BookA, ClipboardCheck, Layers, Pencil, Check, X, GraduationCap, CalendarDays } from 'lucide-react';
import AppShell from '@/components/AppShell';
import XPDisplay from '@/components/XPDisplay';
import StreakDisplay from '@/components/StreakDisplay';
import AchievementBadge from '@/components/AchievementBadge';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { ACHIEVEMENTS } from '@/data/achievements';
import { ALL_LESSONS } from '@/data/courses';
import { formatLongDate } from '@/lib/utils';

const AVATAR_COLORS = ['#FF6B2C', '#58B368', '#FFC53D', '#24466B', '#E15A97', '#7C5CFC'];

export default function ProfilePage() {
  const { user, progress, logOut, updateProfile } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.username ?? '');

  if (!user) return null;
  const completedIds = Object.keys(progress.lessonsCompleted);
  const totalLessons = ALL_LESSONS.length;
  const lessonsCompleted = completedIds.length;
  const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

  const history = ALL_LESSONS
    .filter(({ lesson }) => progress.lessonsCompleted[lesson.id])
    .map(({ lesson, level }) => ({ lesson, level, record: progress.lessonsCompleted[lesson.id] }))
    .sort((a, b) => b.record.completedAt.localeCompare(a.record.completedAt));

  const saveName = () => {
    const clean = name.trim();
    if (clean.length >= 2) updateProfile({ username: clean });
    setEditing(false);
  };

  return (
    <AppShell>
      {/* Header card */}
      <div className="relative overflow-hidden rounded-4xl border border-navy-900/10 bg-gradient-to-br from-navy-900 to-navy-950 p-6 text-cream-100 shadow-card sm:p-8 dark:border-cream-100/10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative flex flex-col items-center gap-6 sm:flex-row">
          <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-4xl text-5xl font-black text-white shadow-card" style={{ backgroundColor: user.avatarColor }} aria-hidden="true">
            {user.username.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1 text-center sm:text-left">
            {editing ? (
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') saveName(); if (e.key === 'Escape') setEditing(false); }}
                  autoFocus
                  aria-label="Username"
                  className="w-56 rounded-2xl border-2 border-cream-100/20 bg-cream-100/10 px-4 py-2.5 font-black text-cream-100 outline-none focus:border-brand-400"
                />
                <button onClick={saveName} aria-label="Save name" className="rounded-xl bg-leaf-500 p-2.5 text-white hover:bg-leaf-400"><Check size={18} /></button>
                <button onClick={() => setEditing(false)} aria-label="Cancel" className="rounded-xl bg-cream-100/10 p-2.5 text-cream-200/70 hover:bg-cream-100/20"><X size={18} /></button>
              </div>
            ) : (
              <button onClick={() => { setName(user.username); setEditing(true); }} className="group inline-flex items-center gap-2 text-3xl font-black tracking-tight hover:text-sun">
                {user.username}
                <Pencil size={17} className="opacity-0 transition-opacity group-hover:opacity-70" />
              </button>
            )}
            <p className="mt-1 inline-flex items-center gap-2 text-xs font-semibold text-cream-200/60"><UserRound size={13} /> {user.email}</p>
            <p className="mt-0.5 inline-flex items-center gap-2 text-xs font-semibold text-cream-200/45"><CalendarDays size={13} /> Learning since {memberSince}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <XPDisplay xp={progress.xp} />
              <StreakDisplay streak={progress.streak} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-cream-200/80"><GraduationCap size={13} /> {lessonsCompleted >= ALL_LESSONS.length ? 'Graduate' : `${lessonsCompleted} lessons`}</span>
            </div>
            {/* Avatar color picker */}
            <div className="mt-4 flex items-center justify-center gap-2 sm:justify-start">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-cream-200/45">Avatar</span>
              {AVATAR_COLORS.map((c) => (
                <button key={c} onClick={() => updateProfile({ avatarColor: c })} aria-label={`Avatar color ${c}`} aria-pressed={user.avatarColor === c} className={`h-7 w-7 rounded-full transition-transform hover:scale-110 ${user.avatarColor === c ? 'ring-2 ring-white ring-offset-2 ring-offset-navy-950' : 'opacity-70'}`} style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { icon: Zap, n: progress.xp.toLocaleString(), d: 'Total XP', cls: 'text-brand-500' },
          { icon: Flame, n: String(progress.streak), d: 'Day streak', cls: 'text-brand-500' },
          { icon: BookOpenCheck, n: String(lessonsCompleted), d: 'Lessons', cls: 'text-leaf-600 dark:text-leaf-400' },
          { icon: BookA, n: String(progress.wordsLearned.length), d: 'Words learned', cls: 'text-navy-800 dark:text-sun' },
          { icon: Layers, n: String(progress.myWords.length), d: 'Saved words', cls: 'text-navy-800 dark:text-sun' },
          { icon: ClipboardCheck, n: String(progress.quizzesCompleted), d: 'Quizzes', cls: 'text-leaf-600 dark:text-leaf-400' },
        ].map(({ icon: Icon, n, d, cls }) => (
          <div key={d} className="rounded-3xl border border-navy-900/10 bg-cream-50 p-4 text-center shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
            <Icon size={20} className={`mx-auto ${cls}`} />
            <p className="mt-1.5 text-2xl font-black text-navy-900 dark:text-cream-100">{n}</p>
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-navy-700/50 dark:text-cream-200/45">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* Achievements */}
        <section className="lg:col-span-3" aria-labelledby="achievements-title">
          <div className="flex items-center justify-between">
            <h2 id="achievements-title" className="text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50">Achievements ({Object.keys(progress.achievements).length}/{ACHIEVEMENTS.length})</h2>
            <ProgressBar value={Object.keys(progress.achievements).length} max={ACHIEVEMENTS.length} color="bg-sun" height="h-2" className="w-36" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {ACHIEVEMENTS.map((a) => (
              <AchievementBadge key={a.id} achievement={a} unlockedAt={progress.achievements[a.id]} />
            ))}
          </div>
        </section>

        {/* Learning history */}
        <section className="lg:col-span-2" aria-labelledby="history-title">
          <h2 id="history-title" className="text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50">Learning history</h2>
          <div className="mt-3 max-h-[34rem] space-y-2 overflow-y-auto pr-1">
            {history.length === 0 && (
              <div className="rounded-3xl border border-dashed border-navy-900/15 p-6 text-center dark:border-cream-100/15">
                <p className="font-bold text-navy-700/65 dark:text-cream-200/55">Nothing here yet.</p>
                <Link href="/learn" className="mt-3 inline-flex items-center gap-1.5 rounded-2xl bg-brand-500 px-5 py-3 text-sm font-black text-white">Take your first lesson</Link>
              </div>
            )}
            {history.map(({ lesson, level, record }) => (
              <Link key={lesson.id} href={`/learn/${lesson.id}`} className="flex items-center gap-3 rounded-3xl border border-navy-900/10 bg-cream-50 p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card dark:border-cream-100/10 dark:bg-navy-900">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-black ${record.perfect ? 'bg-sun/25 text-amber-700 dark:text-sun' : 'bg-leaf-500/20 text-leaf-700 dark:text-leaf-300'}`}>{record.score}%</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-black text-navy-900 dark:text-cream-100">{lesson.title}</span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-navy-700/50 dark:text-cream-200/45">Level {level.number} · {formatLongDate(record.completedAt)}</span>
                </span>
                <span className="shrink-0 text-xs font-black text-brand-600 dark:text-brand-300">+{record.xpEarned} XP</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-8 flex justify-center">
        <button onClick={logOut} className="inline-flex items-center gap-2 rounded-2xl border-2 border-brand-600/30 px-8 py-4 font-black text-brand-700 transition-colors hover:bg-brand-500/10 dark:text-brand-300"><LogOut size={19} /> Log out of LetraGo</button>
      </div>
    </AppShell>
  );
}
