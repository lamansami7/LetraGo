'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Dumbbell, ArrowLeft, CheckCircle2, XCircle, RotateCcw, ArrowRight, Zap, Headphones } from 'lucide-react';
import AppShell from '@/components/AppShell';
import AudioButton from '@/components/AudioButton';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { buildPracticePool, PRACTICE_MODES, type PracticeMode, type PracticeQuestion } from '@/lib/practice';
import { checkAnswer } from '@/lib/utils';
import { speakSpanish } from '@/lib/speech';
import LIcon from '@/components/Icon';
import type { Difficulty } from '@/data/courses';

const SESSION_SIZE = 10;
const TINTS: Record<string, string> = {
  brand: 'bg-brand-500/15 text-brand-600 dark:text-brand-300',
  leaf: 'bg-leaf-500/20 text-leaf-700 dark:text-leaf-300',
  sun: 'bg-sun/25 text-amber-700 dark:text-sun',
  navy: 'bg-navy-900/10 text-navy-800 dark:bg-cream-100/10 dark:text-cream-100',
};
const ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];

type Stage = 'pick' | 'session' | 'done';

export default function PracticePage() {
  const { completePracticeSession } = useApp();
  const [mode, setMode] = useState<PracticeMode | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [stage, setStage] = useState<Stage>('pick');
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const saved = useRef(false);

  const start = (m: PracticeMode) => {
    setMode(m);
    const pool = buildPracticePool(m, difficulty);
    setQuestions(pool.slice(0, SESSION_SIZE));
    setIndex(0);
    setAnswers([]);
    setSelected(null);
    setTyped('');
    setChecked(false);
    setXpEarned(0);
    saved.current = false;
    setStage('session');
  };

  const restart = () => { if (mode) start(mode); };

  const q = questions[index];
  const correctCount = answers.filter(Boolean).length;

  const submitChoice = (i: number) => {
    if (checked) return;
    setSelected(i);
    setChecked(true);
    const ok = i === q.answerIndex;
    if (ok) setXpEarned((v) => v + 5);
    setAnswers((a) => [...a, ok]);
  };

  const submitTyped = () => {
    if (checked || typed.trim().length === 0) return;
    setChecked(true);
    const ok = checkAnswer(typed, q.answer ?? '', q.accept);
    if (ok) setXpEarned((v) => v + 5);
    setAnswers((a) => [...a, ok]);
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setTyped('');
      setChecked(false);
    } else {
      setStage('done');
    }
  };

  // Auto-play listening questions when they appear
  const currentQ = questions[index];
  useEffect(() => {
    if (stage === 'session' && currentQ?.audioText) {
      const t = window.setTimeout(() => speakSpanish(currentQ.audioText!), 350);
      return () => window.clearTimeout(t);
    }
  }, [stage, index, currentQ]);

  // Persist session once when it finishes
  useEffect(() => {
    if (stage === 'done' && !saved.current) {
      saved.current = true;
      completePracticeSession(xpEarned);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  /* ── MODE PICKER ─────────────────────────────────────────── */
  if (stage === 'pick') {
    return (
      <AppShell>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Practice Center</p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Sharpen your Spanish</h1>
            <p className="mt-1 max-w-md text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Fresh questions generated from real lesson content every session — ten quick exercises, five XP each.</p>
          </div>
          <Dumbbell size={44} className="text-brand-500" strokeWidth={1.8} />
        </div>

        <div className="mt-5 flex items-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50">Difficulty</span>
          <div role="tablist" aria-label="Difficulty" className="flex gap-1.5 rounded-2xl bg-navy-900/5 p-1.5 dark:bg-cream-100/5">
            {(['beginner', 'intermediate', 'advanced'] as Difficulty[]).map((d) => (
              <button key={d} role="tab" aria-selected={difficulty === d} onClick={() => setDifficulty(d)}
                className={`rounded-xl px-4 py-2 text-xs font-black uppercase tracking-wider transition-all ${difficulty === d ? 'bg-navy-900 text-cream-100 shadow-soft dark:bg-brand-500 dark:text-navy-950' : 'text-navy-700/65 hover:text-navy-900 dark:text-cream-200/55'}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {PRACTICE_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => start(m.id)}
              className="group rounded-4xl border border-navy-900/10 bg-cream-50 p-6 text-left shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-400 hover:shadow-card dark:border-cream-100/10 dark:bg-navy-900"
            >
              <span className={`inline-flex items-center justify-center rounded-2xl p-3 ${TINTS[m.tint]}`}><LIcon name={m.icon} size={26} /></span>
              <h2 className="mt-4 font-black text-navy-900 transition-colors group-hover:text-brand-600 dark:text-cream-100 dark:group-hover:text-brand-300">{m.title}</h2>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-navy-700/65 dark:text-cream-200/55">{m.description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-brand-600 dark:text-brand-300">Start session <ArrowRight size={13} /></span>
            </button>
          ))}
        </div>
      </AppShell>
    );
  }

  /* ── RESULTS ─────────────────────────────────────────────── */
  if (stage === 'done') {
    const total = questions.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    return (
      <AppShell>
        <div className="mx-auto max-w-lg rounded-4xl border border-navy-900/10 bg-cream-50 p-8 text-center shadow-card dark:border-cream-100/10 dark:bg-navy-900">
          <img src="/leto-read.png" alt="Leto reading a book" className="mx-auto h-36 w-36 rounded-full bg-cream-200 object-cover ring-4 ring-brand-500/25" />
          <p className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-leaf-600 dark:text-leaf-300">Session complete</p>
          <h1 className="mt-1 text-3xl font-black text-navy-900 dark:text-cream-100">{accuracy >= 80 ? '¡Imparable!' : accuracy >= 50 ? '¡Buen trabajo!' : '¡Sigue practicando!'}</h1>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-3xl bg-sun/20 p-4 ring-1 ring-sun/50"><Zap className="mx-auto text-brand-500" size={20} fill="currentColor" /><p className="mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">+{xpEarned}</p><p className="text-[9px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">XP</p></div>
            <div className="rounded-3xl bg-leaf-500/15 p-4 ring-1 ring-leaf-500/40"><CheckCircle2 className="mx-auto text-leaf-600 dark:text-leaf-400" size={20} /><p className="mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">{correctCount}/{total}</p><p className="text-[9px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">Correct</p></div>
            <div className="rounded-3xl bg-navy-900/5 p-4 ring-1 ring-navy-900/10 dark:bg-cream-100/5 dark:ring-cream-100/10"><p className="mx-auto mt-1 text-2xl font-black text-navy-900 dark:text-cream-100">{accuracy}%</p><p className="mt-1 text-[9px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">Accuracy</p></div>
          </div>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button onClick={restart} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5"><RotateCcw size={18} /> Practice again</button>
            <button onClick={() => setStage('pick')} className="rounded-2xl border-2 border-navy-900/15 px-6 py-4 font-black text-navy-800 transition-colors hover:bg-navy-900/5 dark:border-cream-100/20 dark:text-cream-100">All modes</button>
          </div>
        </div>
      </AppShell>
    );
  }

  /* ── SESSION ─────────────────────────────────────────────── */
  if (!q) return null;
  const isCorrect = checked && (q.kind === 'choice' ? selected === q.answerIndex : checkAnswer(typed, q.answer ?? '', q.accept));

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <button onClick={() => setStage('pick')} aria-label="Exit session" className="rounded-2xl border-2 border-navy-900/10 p-2.5 text-navy-700 hover:bg-navy-900/5 dark:border-cream-100/15 dark:text-cream-200"><ArrowLeft size={19} /></button>
        <ProgressBar value={(index / questions.length) * 100} color="bg-leaf-500" height="h-4" className="flex-1" />
        <span className="text-xs font-black text-navy-700/60 dark:text-cream-200/55">{index + 1}/{questions.length}</span>
      </div>
      <p className="mt-2 text-[10px] font-black uppercase tracking-[0.25em] text-navy-700/45 dark:text-cream-200/40">{q.source} · {difficulty}</p>

      <div className="mt-2 rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-card sm:p-8 dark:border-cream-100/10 dark:bg-navy-900">
        {q.audioText && (
          <div className="mb-4 flex items-center gap-4 rounded-3xl bg-navy-900 p-4 dark:bg-cream-100/10">
            <AudioButton text={q.audioText} size="lg" />
            <div>
              <p className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-cream-200/60"><Headphones size={12} /> Spanish audio</p>
              <button onClick={() => speakSpanish(q.audioText!)} className="mt-1 block text-xs font-extrabold text-sun hover:underline">Tap to hear it again</button>
            </div>
          </div>
        )}
        <h1 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">{q.prompt}</h1>

        {q.kind === 'choice' ? (
          <div className="mt-5 grid gap-3">
            {(q.options ?? []).map((opt, i) => {
              const showState = checked ? (i === q.answerIndex ? 'correct' : i === selected ? 'wrong' : 'idle') : (selected === i ? 'selected' : 'idle');
              const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
              return (
                <button key={i} onClick={() => submitChoice(i)} disabled={checked}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-bold transition-all ${
                    showState === 'correct' ? 'border-leaf-500 bg-leaf-500/15 text-leaf-700 dark:text-leaf-300'
                    : showState === 'wrong' ? 'border-brand-600 bg-brand-500/15 text-brand-700 dark:text-brand-300'
                    : showState === 'selected' ? 'border-navy-900 bg-navy-900/5 text-navy-900 dark:border-brand-400 dark:bg-brand-500/10 dark:text-cream-100'
                    : 'border-navy-900/12 bg-white text-navy-900 hover:border-navy-900/30 dark:border-cream-100/15 dark:bg-cream-100/5 dark:text-cream-100'
                  }`}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-navy-900/15 text-xs font-black dark:border-cream-100/15">{labels[i]}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-5">
            <input
              type="text"
              value={typed}
              disabled={checked}
              autoFocus
              autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false}
              aria-label="Your answer"
              placeholder="Type your answer…"
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') (checked ? next() : submitTyped()); }}
              className={`w-full rounded-2xl border-2 bg-white px-5 py-4 text-lg font-bold outline-none transition-colors placeholder:text-navy-700/35 dark:bg-cream-100/5 dark:placeholder:text-cream-200/30 ${
                checked ? (isCorrect ? 'border-leaf-500 text-leaf-700 dark:text-leaf-300' : 'border-brand-600 text-brand-700 dark:text-brand-300') : 'border-navy-900/12 focus:border-brand-500 dark:border-cream-100/15 dark:text-cream-100'
              }`}
            />
            {!checked && (
              <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Spanish accent keys">
                {ACCENTS.map((ch) => (
                  <button key={ch} type="button" tabIndex={-1} onClick={() => setTyped((v) => v + ch)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900/8 font-black text-navy-800 ring-1 ring-navy-900/15 hover:bg-navy-900/15 dark:bg-cream-100/10 dark:text-cream-100 dark:ring-cream-100/15">{ch}</button>
                ))}
              </div>
            )}
            {!checked && (
              <div className="mt-4 flex justify-end">
                <button onClick={submitTyped} disabled={typed.trim().length === 0} className="rounded-2xl bg-brand-500 px-8 py-3.5 font-black text-white shadow-button-brand enabled:hover:-translate-y-0.5 disabled:opacity-40">Check</button>
              </div>
            )}
          </div>
        )}

        {checked && (
          <div role="status" className={`mt-5 flex items-start gap-3 rounded-3xl p-4 ${isCorrect ? 'bg-leaf-500/15 text-leaf-800 dark:text-leaf-300' : 'bg-brand-500/12 text-brand-800 dark:text-brand-300'}`}>
            {isCorrect ? <CheckCircle2 size={24} className="mt-0.5 shrink-0" /> : <XCircle size={24} className="mt-0.5 shrink-0" />}
            <div className="min-w-0 text-sm font-semibold leading-snug">
              <p className="font-black">{isCorrect ? '¡Correcto! +5 XP' : 'Not quite.'}{q.kind === 'type' && q.answer && !isCorrect && <> The answer was <span className="font-black">{q.answer}</span>.</>}</p>
              <p className="mt-1 opacity-90">{q.explanation}</p>
            </div>
          </div>
        )}
        {checked && (
          <div className="mt-4 flex justify-end">
            <button onClick={next} autoFocus className="inline-flex items-center gap-2 rounded-2xl bg-navy-900 px-7 py-3.5 font-black text-cream-100 transition-transform hover:-translate-y-0.5 dark:bg-brand-500 dark:text-navy-950">{index + 1 === questions.length ? 'Finish' : 'Continue'} <ArrowRight size={18} /></button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
