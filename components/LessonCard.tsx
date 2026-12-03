'use client';
import { Check, Lock, Play, RotateCcw } from 'lucide-react';
import LIcon from './Icon';
import type { Lesson } from '@/data/courses';

export type LessonNodeState = 'completed' | 'current' | 'locked';

export default function LessonCard({
  lesson, state, onStart, offset = 0,
}: { lesson: Lesson; state: LessonNodeState; onStart: (id: string) => void; offset?: number }) {
  const isLocked = state === 'locked';
  const isDone = state === 'completed';

  const ring =
    state === 'completed'
      ? 'bg-leaf-500 ring-leaf-600 text-white'
      : state === 'current'
        ? 'bg-brand-500 ring-brand-700 text-white animate-pulse-ring'
        : 'bg-navy-900/15 ring-navy-900/10 text-navy-700/40 dark:bg-cream-100/10 dark:text-cream-100/25 dark:ring-cream-100/10';

  return (
    <div className="relative flex w-40 flex-col items-center text-center" style={{ transform: `translateX(${offset}px)` }}>
      <button
        onClick={() => !isLocked && onStart(lesson.id)}
        disabled={isLocked}
        aria-label={isLocked ? `${lesson.title} — locked` : `${isDone ? 'Review' : 'Start'} ${lesson.title}`}
        className={`group relative flex h-20 w-20 items-center justify-center rounded-full ring-8 transition-all duration-200 sm:h-24 sm:w-24 ${ring} ${
          isLocked ? 'cursor-not-allowed' : 'hover:-translate-y-1 hover:shadow-card'
        }`}
      >
        {isDone ? (
          <Check size={38} strokeWidth={3.5} />
        ) : isLocked ? (
          <Lock size={30} />
        ) : (
          <LIcon name={lesson.icon} size={34} className="transition-transform duration-200 group-hover:scale-110" />
        )}
        {state === 'current' && (
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy-900 px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-sun shadow dark:bg-cream-100 dark:text-navy-950">
            Start
          </span>
        )}
        {isDone && (
          <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-sun text-navy-950 ring-4 ring-cream-100 dark:ring-navy-950" title="Completed — click to review">
            <RotateCcw size={14} strokeWidth={3} />
          </span>
        )}
      </button>
      <p className={`mt-3 text-xs font-black leading-tight sm:text-[13px] ${isLocked ? 'text-navy-700/45 dark:text-cream-200/35' : 'text-navy-900 dark:text-cream-100'}`}>
        {lesson.title}
      </p>
      <p className="mt-0.5 flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-brand-600/80 dark:text-brand-300/80">
        {isLocked ? <><Lock size={9} /> Locked</> : <><Play size={9} fill="currentColor" /> {lesson.xp + lesson.activities.length * 10} XP</>}
      </p>
    </div>
  );
}
