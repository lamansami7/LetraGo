'use client';
import { useRouter } from 'next/navigation';
import { Type, Lock, RotateCcw, CheckCircle2 } from 'lucide-react';
import AppShell from '@/components/AppShell';
import CourseCard from '@/components/CourseCard';
import LessonCard from '@/components/LessonCard';
import { useApp } from '@/lib/store';
import { COURSES, isLevelUnlocked, isLessonUnlocked, levelLessons } from '@/data/courses';

export default function LearnPage() {
  const { progress } = useApp();
  const router = useRouter();
  const completed = progress.lessonsCompleted;

  const startLesson = (id: string) => router.push(`/learn/${id}`);

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">The path</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Your Learning Path</h1>
          <p className="mt-1 max-w-md text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Finish lessons to unlock the next ones. Replay any completed lesson for free review — your best score counts.</p>
        </div>
        <a href="/alphabet" className="inline-flex items-center gap-2 rounded-2xl border-2 border-brand-500/40 bg-brand-500/10 px-5 py-3 text-sm font-black text-brand-700 transition-colors hover:bg-brand-500/20 dark:text-brand-300">
          <Type size={17} /> Alphabet Center
        </a>
      </div>

      {/* Alphabet mastery callout */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-sun/60 bg-sun/15 px-5 py-3.5">
        <p className="text-xs font-bold text-amber-800 dark:text-sun"><span className="font-black uppercase tracking-widest">Pro tip</span> — the Alphabet Center complements Level 1 with audio for every letter.</p>
        <a href="/alphabet" className="text-xs font-black uppercase tracking-widest text-amber-800 underline underline-offset-4 hover:text-amber-900 dark:text-sun">Open it</a>
      </div>

      <div className="mt-6 space-y-10">
        {COURSES.map((level) => {
          const lessons = levelLessons(level);
          const unlocked = isLevelUnlocked(level, completed);
          const doneCount = lessons.filter((l) => completed[l.id]).length;
          const allDone = doneCount === lessons.length;

          return (
            <section key={level.id} id={level.id} aria-label={`Level ${level.number}: ${level.title}`}>
              <CourseCard level={level} done={doneCount} total={lessons.length} locked={!unlocked} />

              {!unlocked && (
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-3xl border border-navy-900/10 bg-navy-900/[0.04] px-5 py-4 dark:border-cream-100/10 dark:bg-cream-100/5">
                  <Lock size={20} className="text-navy-700/60 dark:text-cream-200/50" />
                  <p className="flex-1 text-sm font-bold text-navy-800 dark:text-cream-100/80">
                    Complete every lesson in <span className="text-brand-600 dark:text-brand-300">Level {level.number - 1}</span> to unlock this level.
                  </p>
                  <a href={`/learn#${COURSES[level.number - 2]?.id ?? 'level-1'}`} className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-black text-cream-100 hover:bg-navy-800 dark:bg-cream-100 dark:text-navy-950">
                    <RotateCcw size={13} /> Review Level {level.number - 1}
                  </a>
                </div>
              )}

              {/* Zig-zag path per unit */}
              <div className={`mt-6 space-y-8 ${!unlocked ? 'pointer-events-none select-none opacity-45 saturate-0' : ''}`} aria-hidden={!unlocked}>
                {level.units.map((unit) => (
                  <div key={unit.id}>
                    <div className="flex items-center gap-3">
                      <span className="h-px flex-1 bg-navy-900/10 dark:bg-cream-100/10" />
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-navy-700/50 dark:text-cream-200/45">{unit.title}</p>
                      <span className="h-px flex-1 bg-navy-900/10 dark:bg-cream-100/10" />
                    </div>
                    <div className="mt-5 flex flex-wrap items-start justify-center gap-y-6">
                      {unit.lessons.map((lesson, i) => {
                        const done = Boolean(completed[lesson.id]);
                        const lessonOpen = isLessonUnlocked(lesson.id, completed);
                        const state = done ? 'completed' : lessonOpen ? 'current' : 'locked';
                        const offset = [0, 60, 0, -60, 0, 60, 0, -60, 0][i % 9];
                        return (
                          <LessonCard key={lesson.id} lesson={lesson} state={state} onStart={startLesson} offset={offset} />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              {allDone && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-leaf-500/15 px-5 py-2 text-xs font-black uppercase tracking-widest text-leaf-700 ring-1 ring-leaf-500/40 dark:text-leaf-300"><CheckCircle2 size={14} /> Level complete — {level.title} mastered</p>
              )}
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
