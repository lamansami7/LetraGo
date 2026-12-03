'use client';
import Link from 'next/link';
import {
  ArrowRight, Flame, Target, Sparkles, Lock, ChevronRight, CalendarDays, Trophy, CheckCircle2,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import DashboardStats from '@/components/DashboardStats';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { ALL_LESSONS, COURSES, isLessonUnlocked, levelLessons } from '@/data/courses';
import { ACHIEVEMENTS } from '@/data/achievements';
import { dateKeyOffset, formatLongDate, todayKey } from '@/lib/utils';
import LIcon from '@/components/Icon';

export default function DashboardPage() {
  const { user, progress } = useApp();

  const totalLessons = ALL_LESSONS.length;
  const completedIds = new Set(Object.keys(progress.lessonsCompleted));
  const lessonsCompleted = completedIds.size;
  const progressPct = Math.round((lessonsCompleted / totalLessons) * 100);

  // Next up: first unlocked, unfinished lesson in curriculum order
  const nextEntry = ALL_LESSONS.find(({ lesson }) => !completedIds.has(lesson.id) && isLessonUnlocked(lesson.id, progress.lessonsCompleted));
  const nextLockedEntry = ALL_LESSONS.find(({ lesson }) => !completedIds.has(lesson.id));
  const next = nextEntry ?? nextLockedEntry;
  const currentLevel = next?.level ?? COURSES[COURSES.length - 1];

  const todayXP = progress.activityLog[todayKey()] ?? 0;
  const goal = progress.dailyGoalXP;
  const goalDone = todayXP >= goal;

  // Current level completion
  const levelLessonIds = levelLessons(currentLevel).map((l) => l.id);
  const levelDone = levelLessonIds.filter((id) => completedIds.has(id)).length;

  // Last 7 days XP chart
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = dateKeyOffset(i - 6);
    const date = new Date(Date.now() + (i - 6) * 86400000);
    return { key: d, label: date.toLocaleDateString('en-US', { weekday: 'short' }), xp: progress.activityLog[d] ?? 0, isToday: i === 6 };
  });
  const maxXP = Math.max(...week.map((w) => w.xp), goal, 10);

  const recentAchievements = Object.entries(progress.achievements)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .slice(0, 4)
    .map(([id, date]) => ({ ach: ACHIEVEMENTS.find((a) => a.id === id)!, date }))
    .filter((x) => x.ach);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? '¡Buenos días' : hour < 19 ? '¡Buenas tardes' : '¡Buenas noches';

  return (
    <AppShell>
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">{greeting}, {user?.username}!</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Welcome back to your<br className="hidden sm:block" /> <span className="text-brand-500">Spanish journey</span>.</h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-sun dark:bg-cream-100 dark:text-navy-950">
          <LIcon name="GraduationCap" size={15} /> Level {currentLevel.number} · {currentLevel.title}
        </span>
      </div>

      {/* Stats */}
      <div className="mt-6">
        <DashboardStats xp={progress.xp} streak={progress.streak} lessonsCompleted={lessonsCompleted} totalLessons={totalLessons} goalXP={goal} todayXP={todayXP} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Continue learning */}
        <div className="lg:col-span-2">
          <div className="relative overflow-hidden rounded-4xl border border-navy-900/10 bg-gradient-to-br from-navy-900 to-navy-950 p-6 text-cream-100 shadow-card sm:p-8 dark:border-cream-100/10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl" />
            <p className="relative text-[11px] font-black uppercase tracking-[0.3em] text-sun">Continue where you left off</p>
            {next ? (
              <>
                <h2 className="relative mt-3 text-2xl font-black sm:text-3xl">{next.lesson.title}</h2>
                <p className="relative mt-1 max-w-md text-sm font-semibold text-cream-200/70">{next.lesson.description}</p>
                <div className="relative mt-4 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-cream-200/55">
                  <span className="rounded-full border border-cream-100/15 px-3 py-1">{next.level.title}</span>
                  <span className="rounded-full border border-cream-100/15 px-3 py-1">{next.lesson.activities.length} activities</span>
                  <span className="rounded-full border border-cream-100/15 px-3 py-1">+{next.lesson.xp + next.lesson.activities.length * 10} XP</span>
                </div>
                <Link href={`/learn/${next.lesson.id}`} className="relative mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 text-lg font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5">
                  Continue Learning <ArrowRight size={20} />
                </Link>
              </>
            ) : (
              <>
                <h2 className="relative mt-3 text-2xl font-black sm:text-3xl">¡Felicidades, maestro!</h2>
                <p className="relative mt-1 text-sm font-semibold text-cream-200/70">You've completed every lesson. Review any level from the Alphabet Center or chase a 5-day streak.</p>
                <Link href="/learn" className="relative mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 font-black text-white">Review the path <ArrowRight size={19} /></Link>
              </>
            )}
          </div>

          {/* Weekly activity */}
          <div className="mt-6 rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 font-black text-navy-900 dark:text-cream-100"><CalendarDays size={19} className="text-brand-500" /> This week</h2>
              <Link href="/progress" className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-brand-600 hover:underline dark:text-brand-300">Full report <ChevronRight size={13} /></Link>
            </div>
            <div className="mt-4 flex h-32 items-end gap-2" role="img" aria-label="XP earned per day over the last 7 days">
              {week.map((d) => (
                <div key={d.key} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[10px] font-black text-navy-700/60 dark:text-cream-200/50">{d.xp > 0 ? d.xp : ''}</span>
                  <div
                    className={`w-full rounded-t-xl transition-all duration-500 ${d.isToday ? 'bg-brand-500' : d.xp > 0 ? 'bg-leaf-500' : 'bg-navy-900/10 dark:bg-cream-100/10'}`}
                    style={{ height: `${Math.max(6, (d.xp / maxXP) * 100)}%` }}
                    title={`${d.key}: ${d.xp} XP`}
                  />
                  <span className={`text-[10px] font-black uppercase ${d.isToday ? 'text-brand-600 dark:text-brand-300' : 'text-navy-700/55 dark:text-cream-200/45'}`}>{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right rail */}
        <div className="space-y-6">
          {/* Overall progress */}
          <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
            <div className="flex items-center justify-between">
              <h2 className="inline-flex items-center gap-2 font-black text-navy-900 dark:text-cream-100"><Target size={19} className="text-brand-500" /> Overall progress</h2>
              <span className="text-2xl font-black text-brand-600 dark:text-brand-300">{progressPct}%</span>
            </div>
            <ProgressBar value={progressPct} color="bg-brand-500" height="h-3.5" className="mt-3" />
            <p className="mt-2 text-[11px] font-bold text-navy-700/60 dark:text-cream-200/50">{lessonsCompleted} of {totalLessons} lessons complete</p>
            <div className="mt-4 border-t border-navy-900/10 pt-4 dark:border-cream-100/10">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">
                <span>{currentLevel.title}</span>
                <span>{levelDone}/{levelLessonIds.length}</span>
              </div>
              <ProgressBar value={levelDone} max={levelLessonIds.length} color="bg-leaf-500" height="h-2.5" className="mt-1.5" />
            </div>
          </div>

          {/* Daily challenge */}
          <div className={`rounded-4xl border p-6 shadow-soft ${goalDone ? 'border-leaf-500/40 bg-leaf-500/10' : 'border-sun/50 bg-sun/10'}`}>
            <p className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-amber-700 dark:text-sun"><Flame size={14} fill="currentColor" /> Daily challenge</p>
            <h2 className="mt-2 text-lg font-black leading-snug text-navy-900 dark:text-cream-100">{goalDone ? 'Daily goal crushed!' : `Earn ${goal} XP today`}</h2>
            <p className="mt-1 text-xs font-semibold text-navy-700/70 dark:text-cream-200/60">{goalDone ? '¡Lo lograste! Come back tomorrow to keep your streak alive.' : 'Any lesson, quiz, or practice session counts.'}</p>
            <ProgressBar value={Math.min(todayXP, goal)} max={goal} color={goalDone ? 'bg-leaf-500' : 'bg-brand-500'} height="h-3" className="mt-3" />
            <div className="mt-2 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">
              <span>{todayXP}/{goal} XP</span>
              {goalDone && <span className="inline-flex items-center gap-1 text-leaf-700 dark:text-leaf-300"><CheckCircle2 size={12} /> Done</span>}
            </div>
          </div>

          {/* Recent achievements */}
          <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
            <div className="flex items-center justify-between">
              <h2 className="inline-flex items-center gap-2 font-black text-navy-900 dark:text-cream-100"><Trophy size={18} className="text-sun" /> Recent badges</h2>
              <Link href="/profile" className="text-xs font-black uppercase tracking-widest text-brand-600 hover:underline dark:text-brand-300">All</Link>
            </div>
            {recentAchievements.length > 0 ? (
              <ul className="mt-3 divide-y divide-navy-900/8 dark:divide-cream-100/10">
                {recentAchievements.map(({ ach, date }) => (
                  <li key={ach.id} className="flex items-center gap-3 py-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sun/25 text-amber-700 dark:text-sun"><LIcon name={ach.icon} size={19} /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-black text-navy-900 dark:text-cream-100">{ach.title}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-navy-700/50 dark:text-cream-200/45">{formatLongDate(date)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-3 rounded-3xl border border-dashed border-navy-900/15 p-4 text-center dark:border-cream-100/15">
                <Sparkles size={22} className="mx-auto text-sun" />
                <p className="mt-2 text-xs font-bold text-navy-700/65 dark:text-cream-200/55">Complete your first lesson to earn the <span className="text-brand-600 dark:text-brand-300">First Lesson</span> badge.</p>
                <Link href={next ? `/learn/${next.lesson.id}` : '/learn'} className="mt-3 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-brand-600 hover:underline dark:text-brand-300">Earn it now <ChevronRight size={13} /></Link>
              </div>
            )}
          </div>

          {/* Locked levels teaser */}
          <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
            <h2 className="inline-flex items-center gap-2 font-black text-navy-900 dark:text-cream-100"><Lock size={17} className="text-navy-700/60 dark:text-cream-200/50" /> What's ahead</h2>
            <ul className="mt-2 space-y-1.5">
              {COURSES.filter((l) => l.id !== currentLevel.id).slice(0, 3).map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-2 text-xs font-bold text-navy-700/65 dark:text-cream-200/55">
                  <span>Level {l.number} — {l.title}</span>
                  {levelLessons(l).every((x) => completedIds.has(x.id)) ? <CheckCircle2 size={14} className="text-leaf-600" /> : <Lock size={13} />}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
