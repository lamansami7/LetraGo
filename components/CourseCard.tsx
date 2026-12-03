import { CheckCircle2 } from 'lucide-react';
import type { Level } from '@/data/courses';
import ProgressBar from './ProgressBar';
import LIcon from './Icon';

const TINTS: Record<string, string> = {
  brand: 'from-brand-500 to-brand-600 text-white',
  leaf: 'from-leaf-500 to-leaf-600 text-white',
  sun: 'from-sun to-amber-400 text-navy-950',
  navy: 'from-navy-800 to-navy-950 text-cream-100',
};
const ICON_BY_LEVEL: Record<number, string> = { 1: 'Type', 2: 'BookOpen', 3: 'PenLine', 4: 'MessagesSquare', 5: 'Rocket' };

export default function CourseCard({
  level, done, total, locked,
}: { level: Level; done: number; total: number; locked: boolean }) {
  const tint = TINTS[level.color] ?? TINTS.brand;
  const complete = done === total && total > 0;
  return (
    <div className={`flex flex-col gap-3 rounded-4xl bg-gradient-to-br p-5 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:p-6 ${tint} ${locked ? 'opacity-80 saturate-50' : ''}`}>
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm">
        {complete ? <CheckCircle2 size={34} /> : <LIcon name={ICON_BY_LEVEL[level.number] ?? 'BookOpen'} size={32} />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] opacity-80">Level {level.number} · {level.difficulty}</p>
        <h2 className="text-xl font-black leading-tight sm:text-2xl">{level.title}</h2>
        <p className="mt-0.5 text-xs font-semibold opacity-85 sm:text-sm">{level.subtitle}</p>
        <div className="mt-2.5 flex items-center gap-3">
          <ProgressBar value={done} max={total} color="bg-white/90" height="h-2.5" className="max-w-xs flex-1" />
          <span className="text-[11px] font-black uppercase tracking-wider opacity-90">{done}/{total} lessons</span>
        </div>
      </div>
    </div>
  );
}
