import { Flame } from 'lucide-react';

export default function StreakDisplay({ streak, size = 'md' }: { streak: number; size?: 'sm' | 'md' | 'lg' }) {
  const text = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';
  const icon = size === 'sm' ? 14 : size === 'lg' ? 22 : 18;
  const active = streak > 0;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-black ring-1 ${text} ${
        active
          ? 'bg-brand-500/15 text-brand-600 ring-brand-500/40 dark:bg-brand-500/20 dark:text-brand-300'
          : 'bg-navy-900/5 text-navy-700/60 ring-navy-900/10 dark:bg-cream-100/5 dark:text-cream-200/50 dark:ring-cream-100/10'
      }`}
      title={active ? `${streak}-day streak — keep it burning!` : 'Practice today to start a streak'}
    >
      <Flame size={icon} strokeWidth={2.5} fill={active ? 'currentColor' : 'none'} aria-hidden="true" />
      {streak} {streak === 1 ? 'day' : 'days'}
    </span>
  );
}
