'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ClipboardCheck, GraduationCap, ArrowLeft, CheckCircle2, XCircle, RotateCcw, Trophy, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import AppShell from '@/components/AppShell';
import AudioButton from '@/components/AudioButton';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { QUIZZES, buildQuizQuestions, type QuizDef, type QuizQuestion } from '@/lib/quiz';
import { COURSES } from '@/data/courses';
import { speakSpanish } from '@/lib/speech';

export default function QuizzesPage() {
  const { progress, recordQuiz } = useApp();
  const [activeQuiz, setActiveQuiz] = useState<QuizDef | null>(null);

  const bestByQuiz = useMemo(() => {
    // No stable quiz id stored per result — match by title equality instead.
    const map = new Map<string, { correct: number; total: number }>();
    for (const r of progress.quizResults) {
      const prev = map.get(r.title);
      if (!prev || r.correct / r.total > prev.correct / prev.total) map.set(r.title, { correct: r.correct, total: r.total });
    }
    return map;
  }, [progress.quizResults]);

  if (activeQuiz) {
    return <QuizRunner quiz={activeQuiz} onExit={() => setActiveQuiz(null)} onFinish={(r) => recordQuiz(r)} />;
  }

  const tests = QUIZZES.filter((q) => q.isTest);
  const unitQuizzes = QUIZZES.filter((q) => !q.isTest);

  return (
    <AppShell>
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Quiz Center</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Test yourself,<br className="hidden sm:block" /> prove your Spanish.</h1>
        <p className="mt-1 max-w-lg text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Unit quizzes and full level assessments generated from real lesson content. Retake any time — your best score is remembered.</p>
      </div>

      {/* Level tests */}
      <h2 className="mt-8 flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50"><GraduationCap size={17} /> Level assessments</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tests.map((quiz) => {
          const level = COURSES.find((l) => l.id === quiz.levelId)!;
          const best = bestByQuiz.get(quiz.title);
          return (
            <div key={quiz.id} className="flex flex-col rounded-4xl border border-navy-900/10 bg-gradient-to-br from-navy-900 to-navy-950 p-6 text-cream-100 shadow-soft">
              <span className="inline-flex w-fit rounded-full bg-sun/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.25em] text-sun">Level {level.number} test</span>
              <h3 className="mt-3 text-xl font-black leading-snug">{level.title}</h3>
              <p className="mt-1 text-xs font-semibold text-cream-200/60">{quiz.questionCount} questions · {quiz.xpPerQuestion} XP each · pass at 60%</p>
              {best && <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-leaf-300"><ShieldCheck size={13} /> Best: {Math.round((best.correct / best.total) * 100)}%</p>}
              <button onClick={() => setActiveQuiz(quiz)} className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-500 px-5 py-3.5 font-black text-white transition-transform hover:-translate-y-0.5">Start assessment <ArrowRight size={17} /></button>
            </div>
          );
        })}
      </div>

      {/* Unit quizzes */}
      <h2 className="mt-8 flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50"><ClipboardCheck size={16} /> Unit quizzes</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {unitQuizzes.map((quiz) => {
          const level = COURSES.find((l) => l.id === quiz.levelId)!;
          const best = bestByQuiz.get(quiz.title);
          return (
            <div key={quiz.id} className="flex flex-col rounded-4xl border border-navy-900/10 bg-cream-50 p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card dark:border-cream-100/10 dark:bg-navy-900">
              <p className="text-[9px] font-black uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">Level {level.number} · {level.title}</p>
              <h3 className="mt-1.5 font-black leading-snug text-navy-900 dark:text-cream-100">{quiz.title.replace(`${level.title} — `, '')}</h3>
              <p className="mt-1 text-[11px] font-semibold text-navy-700/60 dark:text-cream-200/50">{quiz.questionCount} questions · {quiz.xpPerQuestion} XP each</p>
              {best && <p className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-leaf-700 dark:text-leaf-300"><CheckCircle2 size={12} /> Best: {Math.round((best.correct / best.total) * 100)}%</p>}
              <button onClick={() => setActiveQuiz(quiz)} className="mt-3 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-navy-900/12 px-4 py-3 text-sm font-black text-navy-800 transition-all hover:border-brand-500 hover:text-brand-600 dark:border-cream-100/15 dark:text-cream-100 dark:hover:border-brand-400 dark:hover:text-brand-300">Take quiz</button>
            </div>
          );
        })}
      </div>

      {progress.quizResults.length > 0 && (
        <>
          <h2 className="mt-8 flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50"><Trophy size={16} /> Recent results</h2>
          <ul className="mt-3 divide-y divide-navy-900/8 rounded-3xl border border-navy-900/10 bg-cream-50 dark:divide-cream-100/10 dark:border-cream-100/10 dark:bg-navy-900">
            {progress.quizResults.slice(0, 8).map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-navy-900 dark:text-cream-100">{r.title}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-navy-700/50 dark:text-cream-200/45">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${r.correct / r.total >= 0.6 ? 'bg-leaf-500/20 text-leaf-800 dark:text-leaf-300' : 'bg-brand-500/15 text-brand-700 dark:text-brand-300'}`}>{r.correct}/{r.total}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-black text-navy-700/60 dark:text-cream-200/55"><Zap size={12} className="text-brand-500" fill="currentColor" />+{r.xpEarned}</span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </AppShell>
  );
}

/* ── Runner ─────────────────────────────────────────────── */
function QuizRunner({ quiz, onExit, onFinish }: { quiz: QuizDef; onExit: () => void; onFinish: (r: { levelId: string; title: string; correct: number; total: number; xpEarned: number }) => void }) {
  const questions = useMemo(() => buildQuizQuestions(quiz.id), [quiz.id]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array.from({ length: questions.length }, () => null));
  const [finished, setFinished] = useState(false);
  const saved = useRef(false);

  const q: QuizQuestion | undefined = questions[index];
  const answeredCount = answers.filter((a) => a !== null).length;
  const correctCount = answers.filter((a, i) => a === questions[i]?.answerIndex).length;
  const xpEarned = correctCount * quiz.xpPerQuestion;
  const accuracy = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  const passed = accuracy >= 60;

  useEffect(() => {
    const current = questions[index];
    if (current?.audioText) {
      const t = window.setTimeout(() => speakSpanish(current.audioText!), 300);
      return () => window.clearTimeout(t);
    }
  }, [index, questions]);

  const submit = (choice: number) => {
    if (checked) return;
    setSelected(choice);
    setChecked(true);
    setAnswers((prev) => { const next = [...prev]; next[index] = choice; return next; });
  };

  const next = () => {
    if (index + 1 < questions.length) { setIndex((i) => i + 1); setSelected(null); setChecked(false); }
    else setFinished(true);
  };

  useEffect(() => {
    if (finished && !saved.current) {
      saved.current = true;
      onFinish({ levelId: quiz.levelId, title: quiz.title, correct: correctCount, total: questions.length, xpEarned });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (questions.length === 0) {
    return <AppShell><div className="py-16 text-center font-bold text-navy-700/60">Could not build this quiz — no questions found.<button onClick={onExit} className="mt-4 rounded-2xl bg-brand-500 px-6 py-3 font-black text-white">Back</button></div></AppShell>;
  }

  if (finished) {
    const missed = questions.map((question, i) => ({ question, chosen: answers[i] })).filter(({ question, chosen }) => chosen !== question.answerIndex);
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl">
          <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-8 text-center shadow-card dark:border-cream-100/10 dark:bg-navy-900">
            <span className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${passed ? 'bg-leaf-500/20 text-leaf-600' : 'bg-brand-500/15 text-brand-600'}`}>
              <Trophy size={36} />
            </span>
            <h1 className="mt-4 text-3xl font-black text-navy-900 dark:text-cream-100">{passed ? '¡Aprobado!' : 'Not yet — review below'}</h1>
            <p className="mt-1 font-semibold text-navy-700/65 dark:text-cream-200/60">{quiz.title}</p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-3xl bg-navy-900/5 p-4 dark:bg-cream-100/5"><p className="text-2xl font-black text-navy-900 dark:text-cream-100">{accuracy}%</p><p className="text-[9px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">Score</p></div>
              <div className="rounded-3xl bg-leaf-500/15 p-4"><p className="text-2xl font-black text-leaf-700 dark:text-leaf-300">{correctCount}/{questions.length}</p><p className="text-[9px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">Correct</p></div>
              <div className="rounded-3xl bg-sun/20 p-4"><p className="text-2xl font-black text-amber-700 dark:text-sun">+{xpEarned}</p><p className="text-[9px] font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50">XP earned</p></div>
            </div>
            <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
              <button onClick={() => { setIndex(0); setSelected(null); setChecked(false); setAnswers(Array.from({ length: questions.length }, () => null)); setFinished(false); saved.current = false; }} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 py-4 font-black text-white shadow-button-brand"><RotateCcw size={18} /> Retake quiz</button>
              <button onClick={onExit} className="rounded-2xl border-2 border-navy-900/15 px-6 py-4 font-black text-navy-800 transition-colors hover:bg-navy-900/5 dark:border-cream-100/20 dark:text-cream-100">Back to quizzes</button>
            </div>
          </div>

          {missed.length > 0 && (
            <div className="mt-6 rounded-4xl border border-navy-900/10 bg-cream-50 p-6 dark:border-cream-100/10 dark:bg-navy-900">
              <h2 className="text-sm font-black uppercase tracking-[0.25em] text-navy-700/55 dark:text-cream-200/50">Review your {missed.length} missed {missed.length === 1 ? 'answer' : 'answers'}</h2>
              <ul className="mt-3 space-y-3">
                {missed.map(({ question, chosen }, i) => (
                  <li key={i} className="rounded-2xl border border-brand-600/25 bg-brand-500/5 p-4">
                    <p className="font-bold leading-snug text-navy-900 dark:text-cream-100">{question.prompt}</p>
                    <p className="mt-2 text-xs font-bold text-brand-700 dark:text-brand-300"><XCircle size={12} className="mr-1 inline" />Your answer: {chosen !== null ? question.options[chosen] : 'Skipped'}</p>
                    <p className="text-xs font-bold text-leaf-800 dark:text-leaf-300"><CheckCircle2 size={12} className="mr-1 inline" />Correct: {question.options[question.answerIndex]}</p>
                    <p className="mt-1.5 text-xs font-semibold leading-snug text-navy-700/75 dark:text-cream-200/60">{question.explanation}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </AppShell>
    );
  }

  const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
  return (
    <AppShell>
      <div className="mx-auto flex max-w-2xl items-center gap-4">
        <button onClick={onExit} aria-label="Exit quiz" className="rounded-2xl border-2 border-navy-900/10 p-2.5 text-navy-700 hover:bg-navy-900/5 dark:border-cream-100/15 dark:text-cream-200"><ArrowLeft size={18} /></button>
        <ProgressBar value={((index) / questions.length) * 100 + (checked ? 100 / questions.length : 0)} color="bg-leaf-500" height="h-4" className="flex-1" />
        <span className="text-xs font-black text-navy-700/60 dark:text-cream-200/55">{index + 1}/{questions.length}</span>
      </div>

      <div key={index} className="mx-auto mt-4 max-w-2xl animate-slide-up rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-card sm:p-8 dark:border-cream-100/10 dark:bg-navy-900">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-navy-700/45 dark:text-cream-200/40">{quiz.title}</p>
        {q?.audioText && (
          <div className="mt-3 flex items-center gap-3 rounded-3xl bg-navy-900 p-4 dark:bg-cream-100/10">
            <AudioButton text={q.audioText} size="lg" />
            <p className="text-xs font-bold text-cream-200/65">Listen carefully, then choose.</p>
          </div>
        )}
        <h1 className="mt-3 text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">{q?.prompt}</h1>
        <div className="mt-5 grid gap-3">
          {q?.options.map((opt, i) => {
            const state = checked ? (i === q.answerIndex ? 'correct' : selected === i ? 'wrong' : 'idle') : selected === i ? 'selected' : 'idle';
            return (
              <button key={i} onClick={() => submit(i)} disabled={checked}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-bold transition-all ${
                  state === 'correct' ? 'border-leaf-500 bg-leaf-500/15 text-leaf-800 dark:text-leaf-300'
                  : state === 'wrong' ? 'border-brand-600 bg-brand-500/12 text-brand-800 dark:text-brand-300'
                  : state === 'selected' ? 'border-navy-900 bg-navy-900/5 dark:border-brand-400 dark:bg-brand-500/10 dark:text-cream-100'
                  : 'border-navy-900/12 bg-white hover:border-navy-900/30 dark:border-cream-100/15 dark:bg-cream-100/5 dark:text-cream-100'
                }`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-navy-900/15 text-xs font-black dark:border-cream-100/15">{labels[i]}</span>
                {opt}
              </button>
            );
          })}
        </div>
        {checked && (
          <div role="status" className={`mt-5 rounded-3xl p-4 text-sm font-semibold leading-snug ${selected === q?.answerIndex ? 'bg-leaf-500/15 text-leaf-800 dark:text-leaf-300' : 'bg-brand-500/12 text-brand-800 dark:text-brand-300'}`}>
            <p className="font-black">{selected === q?.answerIndex ? `¡Correcto! +${quiz.xpPerQuestion} XP` : 'Not quite.'}</p>
            <p className="mt-1 opacity-90">{q?.explanation}</p>
          </div>
        )}
        {checked && (
          <div className="mt-4 flex justify-end">
            <button onClick={next} autoFocus className="inline-flex items-center gap-2 rounded-2xl bg-navy-900 px-7 py-3.5 font-black text-cream-100 dark:bg-brand-500 dark:text-navy-950">{index + 1 === questions.length ? 'See results' : 'Continue'} <ArrowRight size={18} /></button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
