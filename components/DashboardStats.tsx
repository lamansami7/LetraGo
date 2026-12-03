import { Zap, Flame, BookOpenCheck, TrendingUp } from 'lucide-react';
import XPDisplay from './XPDisplay';
import StreakDisplay from './StreakDisplay';
import ProgressBar from './ProgressBar';

export default function DashboardStats({
  xp, streak, lessonsCompleted, totalLessons, goalXP, todayXP,
}: { xp: number; streak: number; lessonsCompleted: number; totalLessons: number; goalXP: number; todayXP: number }) {
  const pct = totalLessons > 0 ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;
  const goalPct = Math.min(100, Math.round((todayXP / Math.max(1, goalXP)) * 100));

  const cards = [
    {
      label: 'Total XP',
      value: <XPDisplay xp={xp} size="lg" />,
      sub: 'Keep earning with lessons & quizzes',
      icon: <Zap className="text-brand-500" size={26} fill="currentColor" />,
    },
    {
      label: 'Learning Streak',
      value: <StreakDisplay streak={streak} size="lg" />,
      sub: streak > 0 ? '¡Fuego! Come back tomorrow to extend it.' : 'Complete any lesson to ignite it',
      icon: <Flame className="text-brand-500" size={26} fill={streak > 0 ? 'currentColor' : 'none'} />,
    },
    {
      label: 'Lessons Completed',
      value: <span className="text-3xl font-black text-navy-900 dark:text-cream-100">{lessonsCompleted}<span className="text-base text-navy-700/40 dark:text-cream-200/40">/{totalLessons}</span></span>,
      sub: `${pct}% of the whole path mastered`,
      icon: <BookOpenCheck className="text-leaf-600 dark:text-leaf-400" size={26} />,
    },
    {
      label: "Today's Goal",
      value: <span className="text-3xl font-black text-navy-900 dark:text-cream-100">{todayXP}<span className="text-base text-navy-700/40 dark:text-cream-200/40">/{goalXP} XP</span></span>,
      sub: goalPct >= 100 ? 'Daily goal crushed — ¡lo lograste!' : `${goalXP - todayXP} XP to clear today's goal`,
      icon: <TrendingUp className="text-navy-800 dark:text-sun" size={26} />,
      bar: { value: todayXP, max: goalXP },
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-3xl border border-navy-900/10 bg-cream-50 p-5 shadow-soft transition-transform duration-200 hover:-translate-y-0.5 dark:border-cream-100/10 dark:bg-navy-900">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-700/55 dark:text-cream-200/50">{c.label}</p>
            {c.icon}
          </div>
          <div className="mt-2">{c.value}</div>
          {c.bar && <ProgressBar value={c.bar.value} max={c.bar.max} color="bg-brand-500" height="h-2" className="mt-2" />}
          <p className="mt-2 text-[11px] font-semibold leading-snug text-navy-700/60 dark:text-cream-200/50">{c.sub}</p>
        </div>
      ))}
    </div>
  );
}
