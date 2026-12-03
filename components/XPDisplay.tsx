import { Zap } from 'lucide-react';

export default function XPDisplay({ xp, size = 'md' }: { xp: number; size?: 'sm' | 'md' | 'lg' }) {
  const text = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';
  const icon = size === 'sm' ? 14 : size === 'lg' ? 22 : 18;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-sun/25 px-3 py-1 font-black text-navy-900 ring-1 ring-sun/60 dark:bg-sun/15 dark:text-sun ${text}`}
      title={`${xp} total XP`}
    >
      <Zap size={icon} strokeWidth={2.5} fill="currentColor" aria-hidden="true" />
      {xp.toLocaleString()} XP
    </span>
  );
}
