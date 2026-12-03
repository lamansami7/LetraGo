import { Lock, Footprints, Type, BookOpenCheck, Flame, ClipboardCheck, PenLine, Zap, Rocket, Crown, Star, Mountain, Sun, Dumbbell, Trophy } from 'lucide-react';
import type { Achievement } from '@/data/achievements';

const ICONS: Record<string, typeof Flame> = {
  Footprints, Type, BookOpenCheck, Flame, ClipboardCheck, PenLine, Zap, Rocket, Crown, Star, Mountain, Sun, Dumbbell,
};
const COLOR: Record<string, string> = {
  brand: 'from-brand-400 to-brand-600 text-white',
  leaf: 'from-leaf-400 to-leaf-600 text-white',
  sun: 'from-sun to-amber-400 text-navy-950',
  navy: 'from-navy-700 to-navy-900 text-cream-100',
};

export default function AchievementBadge({ achievement, unlockedAt }: { achievement: Achievement; unlockedAt?: string }) {
  const Icon = ICONS[achievement.icon] ?? Trophy;
  const unlocked = Boolean(unlockedAt);
  const gradient = COLOR[achievement.color] ?? COLOR.brand;

  return (
    <div
      className={`flex flex-col items-center rounded-3xl border p-4 text-center transition-all duration-300 ${
        unlocked
          ? 'border-sun/50 bg-sun/10 shadow-soft'
          : 'border-navy-900/10 bg-navy-900/[0.03] grayscale opacity-55 dark:border-cream-100/10 dark:bg-cream-100/5'
      }`}
      title={unlocked ? `Unlocked ${new Date(unlockedAt!).toLocaleDateString()}` : 'Locked — keep learning to unlock'}
    >
      <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shadow-sm ${unlocked ? gradient : 'from-navy-900/15 to-navy-900/25 text-navy-700/50 dark:from-cream-100/10 dark:to-cream-100/20 dark:text-cream-200/40'}`}>
        {unlocked ? <Icon size={30} strokeWidth={2.1} /> : <Lock size={24} />}
      </div>
      <p className="mt-2.5 text-xs font-black leading-tight text-navy-900 dark:text-cream-100">{achievement.title}</p>
      <p className="mt-1 text-[10px] font-semibold leading-snug text-navy-700/60 dark:text-cream-200/50">{achievement.description}</p>
    </div>
  );
}
