'use client';
import { useEffect } from 'react';
import { X, Footprints, Type, BookOpenCheck, Flame, ClipboardCheck, PenLine, Zap, Rocket, Crown, Star, Mountain, Sun, Dumbbell, Trophy } from 'lucide-react';
import { useApp } from '@/lib/store';

const ICONS: Record<string, typeof Flame> = {
  Footprints, Type, BookOpenCheck, Flame, ClipboardCheck, PenLine, Zap, Rocket, Crown, Star, Mountain, Sun, Dumbbell,
};

export default function UnlockToast() {
  const { pendingUnlocks, clearPendingUnlocks } = useApp();

  useEffect(() => {
    if (pendingUnlocks.length === 0) return;
    const t = window.setTimeout(clearPendingUnlocks, 6000);
    return () => window.clearTimeout(t);
  }, [pendingUnlocks, clearPendingUnlocks]);

  if (pendingUnlocks.length === 0) return null;
  const unlock = pendingUnlocks[pendingUnlocks.length - 1];
  const Icon = ICONS[unlock.icon] ?? Trophy;

  return (
    <div className="fixed bottom-6 right-4 z-[60] w-80 animate-slide-up rounded-3xl border-2 border-sun/60 bg-navy-950 p-4 text-cream-100 shadow-card dark:bg-navy-900" role="status" aria-live="polite">
      <div className="flex items-start gap-3">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sun text-navy-950">
          <Icon size={28} strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sun">Achievement unlocked</p>
          <p className="mt-0.5 font-black leading-tight">{unlock.title}</p>
          <p className="text-xs font-semibold text-cream-200/75">{unlock.description}</p>
        </div>
        <button onClick={clearPendingUnlocks} className="rounded-lg p-1 text-cream-200/60 hover:bg-cream-100/10" aria-label="Dismiss">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
