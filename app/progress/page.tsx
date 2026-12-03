'use client';
import { BarChart3, Flame, Zap, BookOpenCheck, BookA, Printer, Lock, CheckCircle2 } from 'lucide-react';
import AppShell from '@/components/AppShell';
import ProgressBar from '@/components/ProgressBar';
import Certificate from '@/components/Certificate';
import { useApp } from '@/lib/store';
import { COURSES, levelLessons } from '@/data/courses';
import { todayKey } from '@/lib/utils';

export default function ProgressPage() {
  const { progress, user } = useApp();

  const completedIds = new Set(Object.keys(progress.lessonsCompleted));
  const totalLessons = COURSES.reduce((n, l) => n + levelLessons(l).length, 0);
  const lessonsCompleted = completedIds.size;

  // Last 14 days XP series
  const days = Array.from({ length: 14 }, (_, i) => {
    const offset = i - 13;
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const key = todayKey(d);
    return { key, label: d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }), xp: progress.activityLog[key] ?? 0, isToday: offset === 0 };
  });
  const maxXP = Math.max(...days.map((d) => d.xp), 10);
  const weekXP = days.slice(-7).reduce((s, d) => s + d.xp, 0);
  const weekGoal = progress.dailyGoalXP * 7;
  const activeDays = days.filter((d) => d.xp > 0).length;

  // Chart geometry
  const W = 720, H = 180, PAD = 8;
  const barW = (W - PAD * 2) / days.length;

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Your Report</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Progress &amp; Achievements</h1>
          <p className="mt-1 max-w-md text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Every number here comes straight from your real lessons — nothing is faked.</p>
        </div>
        <BarChart3 size={44} className="text-brand-500" strokeWidth={1.6} />
      </div>

      {/* Headline stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Zap, label: 'Total XP', value: progress.xp.toLocaleString(), tint: 'text-brand-500' },
          { icon: Flame, label: 'Day streak', value: String(progress.streak), tint: 'text-brand-500' },
          { icon: BookOpenCheck, label: 'Lessons done', value: `${lessonsCompleted}/${totalLessons}`, tint: 'text-leaf-600' },
          { icon: BookA, label: 'Words learned', value: String(progress.wordsLearned.length), tint: 'text-navy-800 dark:text-sun' },
        ].map(({ icon: Icon, label, value, tint }) => (
          <div key={label} className="rounded-3xl border border-navy-900/10 bg-cream-50 p-4 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
            <Icon size={20} className={tint} />
            <p className="mt-2 text-2xl font-black text-navy-900 dark:text-cream-100">{value}</p>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-navy-700/50 dark:text-cream-200/45">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* XP chart */}
        <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft lg:col-span-3 dark:border-cream-100/10 dark:bg-navy-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-black text-navy-900 dark:text-cream-100">XP — last 14 days</h2>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-700/50 dark:text-cream-200/45">{activeDays} active {activeDays === 1 ? 'day' : 'days'}</p>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 28}`} className="mt-4 w-full" role="img" aria-label="Bar chart of XP earned per day over the last 14 days">
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <line key={f} x1={PAD} x2={W - PAD} y1={H - H * f} y2={H - H * f} className="stroke-navy-900/10 dark:stroke-cream-100/10" strokeDasharray="4 6" strokeWidth={1} />
            ))}
            {days.map((d, i) => {
              const h = (d.xp / maxXP) * (H - 16);
              const x = PAD + i * barW + 3;
              return (
                <g key={d.key}>
                  <title>{`${d.key}: ${d.xp} XP`}</title>
                  <rect x={x} y={H - h} width={barW - 6} height={Math.max(h, 3)} rx={5} className={d.isToday ? 'fill-brand-500' : d.xp > 0 ? 'fill-leaf-500' : 'fill-navy-900/12 dark:fill-cream-100/12'} />
                  {(i % 2 === 0 || d.isToday) && (
                    <text x={x + (barW - 6) / 2} y={H + 17} textAnchor="middle" className="fill-navy-700/55 text-[10px] font-bold dark:fill-cream-200/50">{d.label}</text>
                  )}
                </g>
              );
            })}
          </svg>
          <div className="mt-2 border-t border-navy-900/10 pt-4 dark:border-cream-100/10">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em] text-navy-700/50 dark:text-cream-200/45"><span>This week: {weekXP} XP</span><span>Goal: {weekGoal} XP</span></div>
            <ProgressBar value={weekXP} max={weekGoal} color="bg-brand-500" height="h-3" className="mt-1.5" />
          </div>
        </div>

        {/* Level completion */}
        <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft lg:col-span-2 dark:border-cream-100/10 dark:bg-navy-900">
          <h2 className="font-black text-navy-900 dark:text-cream-100">Level completion</h2>
          <ul className="mt-4 space-y-4">
            {COURSES.map((level) => {
              const lessons = levelLessons(level);
              const done = lessons.filter((l) => completedIds.has(l.id)).length;
              const pct = Math.round((done / lessons.length) * 100);
              const complete = done === lessons.length;
              return (
                <li key={level.id}>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-navy-800 dark:text-cream-100/85">
                    <span className="inline-flex items-center gap-1.5">{complete && <CheckCircle2 size={13} className="text-leaf-600 dark:text-leaf-400" />}Level {level.number} — {level.title}</span>
                    <span className="tabular-nums text-navy-700/60 dark:text-cream-200/55">{pct}%</span>
                  </div>
                  <ProgressBar value={done} max={lessons.length} color={complete ? 'bg-leaf-500' : 'bg-brand-500'} height="h-2.5" className="mt-1.5" />
                </li>
              );
            })}
          </ul>
          <div className="mt-5 border-t border-navy-900/10 pt-4 dark:border-cream-100/10">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-navy-700/50 dark:text-cream-200/45">Quizzes taken</p>
            <p className="mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">{progress.quizzesCompleted}</p>
          </div>
        </div>
      </div>

      {/* Certificates */}
      <div className="mt-6">
        <h2 className="text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50">Certificates</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {COURSES.map((level) => {
            const lessons = levelLessons(level);
            const done = lessons.filter((l) => completedIds.has(l.id)).length;
            if (done < lessons.length) {
              return (
                <div key={level.id} className="flex items-center gap-4 rounded-3xl border border-dashed border-navy-900/20 p-5 dark:border-cream-100/20">
                  <Lock size={26} className="shrink-0 text-navy-700/30 dark:text-cream-200/25" />
                  <div>
                    <p className="text-sm font-black text-navy-800 dark:text-cream-100/80">Level {level.number} certificate locked</p>
                    <p className="text-xs font-semibold text-navy-700/55 dark:text-cream-200/50">Complete all {lessons.length} lessons in {level.title} ({done}/{lessons.length} done) to earn it.</p>
                  </div>
                </div>
              );
            }
            const lastDate = lessons.map((l) => progress.lessonsCompleted[l.id]?.completedAt ?? '').sort().at(-1) ?? new Date().toISOString();
            return (
              <div key={level.id}>
                <Certificate username={user?.username ?? 'Learner'} levelTitle={`Level ${level.number} — ${level.title}`} dateISO={lastDate} />
                <button onClick={() => window.print()} className="mt-2 inline-flex items-center gap-2 rounded-2xl border-2 border-navy-900/12 px-4 py-2.5 text-xs font-black uppercase tracking-widest text-navy-800 hover:border-brand-500 hover:text-brand-600 dark:border-cream-100/15 dark:text-cream-100"><Printer size={14} /> Print certificate</button>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

