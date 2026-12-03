'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, XCircle, X, RotateCcw, Map as MapIcon, Zap, Trophy } from 'lucide-react';
import { getLesson } from '@/data/courses';
import { useApp } from '@/lib/store';
import ProgressBar from './ProgressBar';
import XPDisplay from './XPDisplay';
import { ActivityRenderer, type ActivityResult } from './lesson/activities';

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Increíble!', '¡Fantástico!', '¡Genial!'];

function Confetti() {
  const pieces = useMemo(
    () => Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1.6,
      duration: 2.4 + Math.random() * 1.8,
      size: 6 + Math.random() * 8,
      color: ['#FF6B2C', '#58B368', '#FFC53D', '#24466B', '#E15A97', '#7C5CFC'][i % 6],
    })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.5, backgroundColor: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s` }}
        />
      ))}
    </div>
  );
}

export default function LessonPlayer({ lessonId }: { lessonId: string }) {
  const entry = getLesson(lessonId);
  const { completeLesson, pendingUnlocks, progress } = useApp();

  const [index, setIndex] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [quitOpen, setQuitOpen] = useState(false);
  const [praise] = useState(() => PRAISE[Math.floor(Math.random() * PRAISE.length)]);
  const saved = useRef(false);

  const lesson = entry?.lesson;
  const total = lesson?.activities.length ?? 0;
  const xpForExercises = xpEarned;
  const lessonBonus = lesson?.xp ?? 0;
  const finalXP = xpEarned + lessonBonus;

  useEffect(() => {
    if (finished && lesson && !saved.current) {
      saved.current = true;
      const correct = results.filter(Boolean).length;
      completeLesson(lesson.id, { correct, total: results.length, xpEarned: finalXP });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (!entry || !lesson) {
    return (
      <div className="py-16 text-center">
        <p className="font-bold text-navy-700/70 dark:text-cream-200/60">We couldn't find that lesson.</p>
        <Link href="/learn" className="mt-4 inline-block rounded-2xl bg-brand-500 px-6 py-3 font-black text-white">Back to the path</Link>
      </div>
    );
  }

  const activity = lesson.activities[index];
  const progressPct = finished ? 100 : (index / total) * 100;

  const handleChecked = (r: ActivityResult) => {
    setXpEarned((v) => v + r.xp);
    if (r.scored) setResults((v) => [...v, r.correct]);
    setFeedback({
      correct: r.correct,
      explanation:
        'explanation' in activity ? activity.explanation :
        activity.type === 'flashcard' ? 'Cards reviewed — keep them fresh with the Flashcard deck.' :
        '',
    });
  };

  const next = () => {
    setFeedback(null);
    if (index + 1 < total) setIndex((i) => i + 1);
    else setFinished(true);
  };

  if (finished) {
    const correct = results.filter(Boolean).length;
    const scored = results.length;
    const accuracy = scored > 0 ? Math.round((correct / scored) * 100) : 100;
    const perfect = accuracy === 100 && scored > 0;
    return (
      <div className="relative overflow-hidden rounded-4xl border border-navy-900/10 bg-cream-50 px-6 py-14 text-center shadow-card dark:border-cream-100/10 dark:bg-navy-900">
        <Confetti />
        <div className="relative mx-auto flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-cream-200 ring-8 ring-sun/40 sm:h-56 sm:w-56"><img src="/leto.png" alt="Leto the parrot cheering" className="h-full w-full object-cover" /></div>
        <p className="relative mt-2 text-[11px] font-black uppercase tracking-[0.3em] text-leaf-600 dark:text-leaf-300">Lesson complete</p>
        <h1 className="relative mt-1 text-3xl font-black text-navy-900 sm:text-4xl dark:text-cream-100">{praise}</h1>
        <div className="relative mx-auto mt-6 grid max-w-lg grid-cols-3 gap-3">
          <div className="rounded-3xl bg-sun/20 p-4 ring-1 ring-sun/50">
            <Zap className="mx-auto text-brand-500" size={22} fill="currentColor" />
            <p className="mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">+{finalXP}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/50">XP earned</p>
          </div>
          <div className="rounded-3xl bg-leaf-500/15 p-4 ring-1 ring-leaf-500/40">
            <CheckCircle2 className="mx-auto text-leaf-600 dark:text-leaf-400" size={22} />
            <p className="mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">{correct}/{scored}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/50">Correct</p>
          </div>
          <div className="rounded-3xl bg-navy-900/5 p-4 ring-1 ring-navy-900/10 dark:bg-cream-100/5 dark:ring-cream-100/10">
            <Trophy className="mx-auto text-navy-800 dark:text-sun" size={22} />
            <p className="mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">{accuracy}%</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/50">Accuracy</p>
          </div>
        </div>
        {perfect && <p className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-leaf-500/20 px-5 py-2 text-sm font-black text-leaf-700 ring-1 ring-leaf-500/50 dark:text-leaf-300">Perfect lesson — bonus pride earned!</p>}
        {pendingUnlocks.length > 0 && (
          <div className="relative mx-auto mt-5 max-w-md rounded-3xl border border-sun/60 bg-sun/15 p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-brand-700 dark:text-sun">New achievement{pendingUnlocks.length > 1 ? 's' : ''}</p>
            <ul className="mt-1.5 space-y-1 text-sm font-bold text-navy-900 dark:text-cream-100">
              {pendingUnlocks.map((a) => <li key={a.id}>{a.title}</li>)}
            </ul>
          </div>
        )}
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/learn" className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-7 py-4 font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5">
            <MapIcon size={20} /> Continue the path
          </Link>
          <button onClick={() => window.location.reload()} className="inline-flex items-center gap-2 rounded-2xl border-2 border-navy-900/15 px-7 py-4 font-black text-navy-800 transition-colors hover:bg-navy-900/5 dark:border-cream-100/20 dark:text-cream-100 dark:hover:bg-cream-100/10">
            <RotateCcw size={19} /> Practice again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Lesson top bar */}
      <div className="flex items-center gap-3 sm:gap-5">
        <button onClick={() => setQuitOpen(true)} aria-label="Quit lesson" className="rounded-2xl border-2 border-navy-900/10 p-2.5 text-navy-700 transition-colors hover:bg-navy-900/5 dark:border-cream-100/15 dark:text-cream-200 dark:hover:bg-cream-100/10">
          <X size={20} />
        </button>
        <ProgressBar value={progressPct} color="bg-leaf-500" height="h-4" className="flex-1" />
        <XPDisplay xp={progress.xp + xpEarned} size="sm" />
      </div>
      <p className="mt-3 text-[11px] font-black uppercase tracking-[0.25em] text-navy-700/50 dark:text-cream-200/40">
        {lesson.title} · Activity {index + 1} of {total}
      </p>

      {/* Exercise card */}
      <div key={index} className="mt-3 animate-slide-up rounded-4xl border border-navy-900/10 bg-cream-50 p-5 shadow-card sm:p-8 dark:border-cream-100/10 dark:bg-navy-900">
        <ActivityRenderer activity={activity} onChecked={handleChecked} />
      </div>

      {/* Feedback banner */}
      {feedback && (
        <div
          role="status"
          aria-live="assertive"
          className={`fixed inset-x-0 bottom-0 z-40 border-t-4 px-4 py-4 backdrop-blur-md sm:px-8 ${
            feedback.correct
              ? 'border-leaf-600 bg-leaf-500/95'
              : 'border-brand-700 bg-brand-500/95'
          }`}
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3 text-white">
              {feedback.correct ? <CheckCircle2 size={30} className="mt-0.5 shrink-0" /> : <XCircle size={30} className="mt-0.5 shrink-0" />}
              <div>
                <p className="text-lg font-black leading-tight">{feedback.correct ? '¡Correcto!' : 'Not quite — here’s why'}</p>
                <p className="text-sm font-semibold leading-snug text-white/95">{feedback.explanation}</p>
              </div>
            </div>
            <button onClick={next} autoFocus className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-black text-navy-900 shadow transition-transform hover:scale-[1.02]">
              Continue <ArrowRight size={19} />
            </button>
          </div>
        </div>
      )}

      {/* Quit confirmation */}
      {quitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Leave lesson?">
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setQuitOpen(false)} />
          <div className="relative w-full max-w-sm rounded-4xl bg-cream-50 p-6 text-center shadow-card dark:bg-navy-900">
            <div className="mx-auto h-32 w-32 overflow-hidden rounded-full bg-cream-200 ring-4 ring-brand-500/30"><img src="/leto-read.png" alt="Leto reading" className="h-full w-full object-cover" /></div>
            <h2 className="mt-2 text-xl font-black text-navy-900 dark:text-cream-100">Leave the lesson?</h2>
            <p className="mt-1 text-sm font-semibold text-navy-700/70 dark:text-cream-200/60">Your XP from this session so far will be lost. Leto believes in you — stay?</p>
            <div className="mt-5 grid gap-2">
              <button onClick={() => setQuitOpen(false)} className="rounded-2xl bg-leaf-500 px-5 py-3.5 font-black text-white shadow-button-leaf hover:-translate-y-0.5 transition-transform">Keep learning</button>
              <Link href="/learn" className="rounded-2xl border-2 border-navy-900/15 px-5 py-3.5 font-black text-navy-800 transition-colors hover:bg-navy-900/5 dark:border-cream-100/20 dark:text-cream-100">Leave lesson</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
