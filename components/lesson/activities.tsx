'use client';
// Activity renderers used by the LessonPlayer. Each reports its result through
// onChecked exactly once per mount (the player keys activities by index).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw, Volume2, ArrowRight } from 'lucide-react';
import type { Activity } from '@/data/courses';
import AudioButton from '@/components/AudioButton';
import { checkAnswer, shuffle, normalizeSpanish } from '@/lib/utils';
import { speakSpanish } from '@/lib/speech';

export interface ActivityResult { correct: boolean; scored: boolean; xp: number }
export interface ActivityProps { activity: Activity; onChecked: (r: ActivityResult) => void }

const ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];

function optionStyles(state: 'idle' | 'selected' | 'correct' | 'wrong'): string {
  const base = 'w-full rounded-2xl border-2 px-4 py-3.5 text-left font-bold transition-all duration-200 flex items-center gap-3 ';
  switch (state) {
    case 'correct': return base + 'border-leaf-500 bg-leaf-500/15 text-leaf-700 dark:text-leaf-300';
    case 'wrong': return base + 'border-brand-600 bg-brand-500/15 text-brand-700 dark:text-brand-300';
    case 'selected': return base + 'border-navy-900 bg-navy-900/5 text-navy-900 shadow-soft dark:border-brand-400 dark:bg-brand-500/10 dark:text-cream-100';
    default: return base + 'border-navy-900/12 bg-white text-navy-900 hover:border-navy-900/30 hover:-translate-y-0.5 dark:border-cream-100/15 dark:bg-cream-100/5 dark:text-cream-100 dark:hover:border-cream-100/30';
  }
}

function OptionBadge({ label, state }: { label: string; state: 'idle' | 'selected' | 'correct' | 'wrong' }) {
  const cls =
    state === 'correct' ? 'bg-leaf-500 text-white border-leaf-500' :
    state === 'wrong' ? 'bg-brand-600 text-white border-brand-600' :
    state === 'selected' ? 'bg-navy-900 text-cream-100 border-navy-900 dark:bg-brand-500 dark:text-navy-950 dark:border-brand-500' :
    'bg-navy-900/5 text-navy-700 border-navy-900/10 dark:bg-cream-100/10 dark:text-cream-200/80 dark:border-cream-100/10';
  return <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-black ${cls}`}>{label}</span>;
}

function ChoiceList({
  options, answerIndex, onDone, renderExtra,
}: {
  options: string[];
  answerIndex: number;
  onDone: (correct: boolean) => void;
  renderExtra?: () => React.ReactNode;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const labels = ['A', 'B', 'C', 'D', 'E', 'F'];

  const stateFor = (i: number): 'idle' | 'selected' | 'correct' | 'wrong' => {
    if (!checked) return selected === i ? 'selected' : 'idle';
    if (i === answerIndex) return 'correct';
    if (i === selected) return 'wrong';
    return 'idle';
  };

  return (
    <div>
      {renderExtra?.()}
      <div className="mt-4 grid gap-3">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => { if (!checked) setSelected(i); }}
            disabled={checked}
            className={optionStyles(stateFor(i))}
            aria-pressed={selected === i}
          >
            <OptionBadge label={labels[i]} state={stateFor(i)} />
            <span>{opt}</span>
          </button>
        ))}
      </div>
      {!checked && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => { setChecked(true); onDone(selected === answerIndex); }}
            disabled={selected === null}
            className="rounded-2xl bg-brand-500 px-8 py-3.5 font-black text-white shadow-button-brand transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            Check
          </button>
        </div>
      )}
    </div>
  );
}

function AccentBar({ targetRef }: { targetRef: React.RefObject<HTMLInputElement> }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Spanish accent keys">
      {ACCENTS.map((ch) => (
        <button
          key={ch}
          type="button"
          tabIndex={-1}
          onClick={() => {
            const el = targetRef.current;
            if (!el) return;
            const start = el.selectionStart ?? el.value.length;
            const end = el.selectionEnd ?? el.value.length;
            el.setRangeText(ch, start, end, 'end');
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.focus();
          }}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900/8 font-black text-navy-800 ring-1 ring-navy-900/15 transition-colors hover:bg-navy-900/15 dark:bg-cream-100/10 dark:text-cream-100 dark:ring-cream-100/15 dark:hover:bg-cream-100/20"
        >
          {ch}
        </button>
      ))}
    </div>
  );
}

function TypedAnswer({
  prompt, answer, accept, placeholder, onDone, children,
}: {
  prompt?: string; answer: string; accept?: string[]; placeholder?: string;
  onDone: (correct: boolean) => void; children?: React.ReactNode;
}) {
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const submit = () => {
    if (value.trim().length === 0) return;
    const ok = checkAnswer(value, answer, accept);
    setIsCorrect(ok);
    setChecked(true);
    onDone(ok);
  };

  return (
    <div>
      {children}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          disabled={checked}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
          placeholder={placeholder ?? 'Type your answer…'}
          autoFocus
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Your answer"
          className={`mt-6 w-full rounded-2xl border-2 bg-white px-5 py-4 text-lg font-bold outline-none transition-colors placeholder:font-semibold placeholder:text-navy-700/35 disabled:opacity-80 dark:bg-cream-100/5 dark:placeholder:text-cream-200/30 ${
            checked
              ? isCorrect
                ? 'border-leaf-500 text-leaf-700 dark:text-leaf-300'
                : 'border-brand-600 text-brand-700 dark:text-brand-300'
              : 'border-navy-900/12 focus:border-brand-500 dark:border-cream-100/15 dark:text-cream-100'
          }`}
        />
      </div>
      {!checked && <AccentBar targetRef={inputRef} />}
      {!checked && (
        <div className="mt-4 flex justify-end">
          <button onClick={submit} disabled={value.trim().length === 0} className="rounded-2xl bg-brand-500 px-8 py-3.5 font-black text-white shadow-button-brand transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none">
            Check
          </button>
        </div>
      )}
    </div>
  );
}

export function ActivityRenderer({ activity, onChecked }: ActivityProps) {
  switch (activity.type) {
    case 'multiple-choice':
      return (
        <div>
          <h2 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">{activity.question}</h2>
          <ChoiceList options={activity.options} answerIndex={activity.answerIndex} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} />
        </div>
      );

    case 'true-false':
      return (
        <div>
          <h2 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">True or false?</h2>
          <p className="mt-3 rounded-2xl bg-navy-900/5 px-5 py-4 text-lg font-bold leading-snug text-navy-800 dark:bg-cream-100/5 dark:text-cream-100">{activity.statement}</p>
          <ChoiceList
            options={['True', 'False']}
            answerIndex={activity.answer ? 0 : 1}
            onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })}
          />
        </div>
      );

    case 'fill-blank': {
      const parts = activity.sentence.split('_____');
      return (
        <div>
          <h2 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">Fill in the missing word</h2>
          <p className="mt-4 rounded-2xl bg-navy-900/5 px-5 py-5 text-lg font-bold leading-relaxed text-navy-800 dark:bg-cream-100/5 dark:text-cream-100">
            {parts[0]}<BlankSlot filled={undefined} />{parts[1] ?? ''}
          </p>
          <ChoiceList options={activity.options} answerIndex={activity.options.indexOf(activity.answer)} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} />
        </div>
      );
    }

    case 'translate':
      return (
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
            {activity.direction === 'en-es' ? 'Translate to Spanish' : 'Translate to English'}
          </p>
          <h2 className="mt-1 text-2xl font-black leading-snug text-navy-900 dark:text-cream-100">“{activity.prompt}”</h2>
          <TypedAnswer answer={activity.answer} accept={activity.accept} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} placeholder={activity.direction === 'en-es' ? 'Escribe en español…' : 'Write in English…'} />
        </div>
      );

    case 'type-answer':
      return (
        <div>
          <h2 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">{activity.prompt}</h2>
          {activity.hint && <p className="mt-2 text-sm font-bold text-navy-700/60 dark:text-cream-200/50">Hint: {activity.hint}</p>}
          <TypedAnswer answer={activity.answer} accept={activity.accept} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} />
        </div>
      );

    case 'listen':
      return (
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">Listen & answer</p>
          <h2 className="mt-1 text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">{activity.question}</h2>
          <ListenPanel text={activity.text} />
          <ChoiceList options={activity.options} answerIndex={activity.answerIndex} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} />
        </div>
      );

    case 'match':
      return <MatchActivity activity={activity} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} />;

    case 'scramble':
      return <ScrambleActivity activity={activity} onDone={(correct) => onChecked({ correct, scored: true, xp: correct ? 10 : 0 })} />;

    case 'flashcard':
      return <FlashcardActivity activity={activity} onDone={() => onChecked({ correct: true, scored: false, xp: Math.min(50, activity.cards.length * 5) })} />;

    default:
      return <p className="font-bold">Unsupported activity.</p>;
  }
}

function BlankSlot({ filled }: { filled?: string }) {
  return (
    <span className="mx-1 inline-block min-w-[4.5rem] border-b-4 border-dashed border-navy-900/30 px-2 text-center align-baseline font-black text-brand-600 dark:border-cream-100/30 dark:text-brand-300">
      {filled ?? '  '}
    </span>
  );
}

function ListenPanel({ text }: { text: string }) {
  useEffect(() => {
    const t = window.setTimeout(() => speakSpanish(text), 350);
    return () => window.clearTimeout(t);
  }, [text]);
  return (
    <div className="mt-5 flex items-center gap-4 rounded-3xl bg-navy-900 p-4 dark:bg-cream-100/10">
      <AudioButton text={text} size="lg" />
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cream-200/60">Audio · Spanish</p>
        <button onClick={() => speakSpanish(text)} className="mt-1 inline-flex items-center gap-2 text-sm font-extrabold text-sun hover:underline">
          <Volume2 size={15} /> Play again
        </button>
      </div>
    </div>
  );
}

function MatchActivity({ activity, onDone }: { activity: Extract<Activity, { type: 'match' }>; onDone: (correct: boolean) => void }) {
  const [selectedEs, setSelectedEs] = useState<string | null>(null);
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<[string, string] | null>(null);
  const [misses, setMisses] = useState(0);
  const enOrder = useMemo(() => shuffle(activity.pairs.map((p) => p.en)), [activity.pairs]);
  const done = matched.length === activity.pairs.length;
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => onDoneRef.current(true), 700);
    return () => window.clearTimeout(t);
  }, [done]);

  const tryPair = (es: string | null, en: string | null) => {
    if (es === null || en === null) return;
    const pair = activity.pairs.find((p) => p.es === es);
    if (pair && pair.en === en) {
      setMatched((m) => [...m, es]);
      setSelectedEs(null);
      setSelectedEn(null);
      speakSpanish(es);
    } else {
      setMisses((m) => m + 1);
      setWrongFlash([es, en]);
      window.setTimeout(() => { setWrongFlash(null); setSelectedEs(null); setSelectedEn(null); }, 650);
    }
  };

  const tileCls = (selected: boolean, isMatched: boolean, isWrong: boolean) =>
    `rounded-2xl border-2 px-4 py-3.5 text-center font-bold transition-all duration-200 ${
      isMatched
        ? 'border-leaf-500 bg-leaf-500/15 text-leaf-700 dark:text-leaf-300 scale-[0.98]'
        : isWrong
          ? 'border-brand-600 bg-brand-500/15 text-brand-700 dark:text-brand-300 animate-pulse'
          : selected
            ? 'border-navy-900 bg-navy-900/5 text-navy-900 shadow-soft dark:border-brand-400 dark:bg-brand-500/10 dark:text-cream-100'
            : 'border-navy-900/12 bg-white text-navy-900 hover:border-navy-900/30 dark:border-cream-100/15 dark:bg-cream-100/5 dark:text-cream-100'
    }`;

  return (
    <div>
      <h2 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">Match the pairs</h2>
      <p className="mt-1 text-sm font-bold text-navy-700/60 dark:text-cream-200/50">Tap a Spanish tile, then its English meaning. Tap the Spanish word to hear it.</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-6">
        <div className="grid content-start gap-3">
          {activity.pairs.map((p) => {
            const isMatched = matched.includes(p.es);
            const isSelected = selectedEs === p.es;
            const isWrong = wrongFlash?.[0] === p.es;
            return (
              <button
                key={p.es}
                disabled={isMatched}
                onClick={() => { const next = selectedEs === p.es ? null : p.es; setSelectedEs(next); tryPair(next, selectedEn); }}
                onDoubleClick={() => speakSpanish(p.es)}
                className={tileCls(isSelected, isMatched, isWrong)}
                aria-pressed={isSelected}
              >
                {p.es}
              </button>
            );
          })}
        </div>
        <div className="grid content-start gap-3">
          {enOrder.map((en) => {
            const isMatched = activity.pairs.some((p) => p.en === en && matched.includes(p.es));
            const isSelected = selectedEn === en;
            const isWrong = wrongFlash?.[1] === en;
            return (
              <button
                key={en}
                disabled={isMatched}
                onClick={() => { const next = selectedEn === en ? null : en; setSelectedEn(next); tryPair(selectedEs, next); }}
                className={tileCls(isSelected, isMatched, isWrong)}
                aria-pressed={isSelected}
              >
                {en}
              </button>
            );
          })}
        </div>
      </div>
      {done && <p className="mt-4 text-center font-black text-leaf-600 dark:text-leaf-300">¡Perfecto! All pairs matched.</p>}
    </div>
  );
}

function ScrambleActivity({ activity, onDone }: { activity: Extract<Activity, { type: 'scramble' }>; onDone: (correct: boolean) => void }) {
  const bank = useMemo(() => shuffle(activity.words.map((w, i) => ({ w, id: i }))), [activity.words]);
  const [picked, setPicked] = useState<{ w: string; id: number }[]>([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const remaining = bank.filter((b) => !picked.some((p) => p.id === b.id));
  const sentence = picked.map((p) => p.w).join(' ');

  const submit = () => {
    const ok = normalizeSpanish(sentence) === normalizeSpanish(activity.answer);
    setIsCorrect(ok);
    setChecked(true);
    onDone(ok);
  };

  return (
    <div>
      <h2 className="text-xl font-black leading-snug text-navy-900 sm:text-2xl dark:text-cream-100">Build the sentence</h2>
      <p className="mt-1 text-sm font-bold text-navy-700/60 dark:text-cream-200/50">Tap the words in the correct order.</p>
      <div className={`mt-5 flex min-h-[3.5rem] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3 ${checked ? (isCorrect ? 'border-leaf-500 bg-leaf-500/10' : 'border-brand-600 bg-brand-500/10') : 'border-navy-900/20 bg-navy-900/[0.03] dark:border-cream-100/20 dark:bg-cream-100/5'}`}>
        {picked.length === 0 && <span className="text-sm font-semibold text-navy-700/40 dark:text-cream-200/30">Your sentence appears here…</span>}
        {picked.map((p) => (
          <button
            key={p.id}
            disabled={checked}
            onClick={() => setPicked((cur) => cur.filter((x) => x.id !== p.id))}
            className="rounded-xl border-2 border-navy-900/15 bg-white px-3.5 py-2 font-bold text-navy-900 shadow-sm transition-transform hover:-translate-y-0.5 dark:border-cream-100/15 dark:bg-cream-100/10 dark:text-cream-100"
          >
            {p.w}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {remaining.map((b) => (
          <button
            key={b.id}
            disabled={checked}
            onClick={() => setPicked((cur) => [...cur, b])}
            className="rounded-xl bg-navy-900 px-4 py-2.5 font-bold text-cream-100 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-navy-800 disabled:opacity-40 dark:bg-cream-100 dark:text-navy-950"
          >
            {b.w}
          </button>
        ))}
      </div>
      {!checked && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <button onClick={() => setPicked([])} className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold text-navy-700/70 hover:bg-navy-900/5 dark:text-cream-200/60 dark:hover:bg-cream-100/10">
            <RotateCcw size={16} /> Reset
          </button>
          <button onClick={submit} disabled={picked.length === 0} className="rounded-2xl bg-brand-500 px-8 py-3.5 font-black text-white shadow-button-brand transition-all enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none">
            Check
          </button>
        </div>
      )}
    </div>
  );
}

function FlashcardActivity({ activity, onDone }: { activity: Extract<Activity, { type: 'flashcard' }>; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = activity.cards[index];
  const last = index === activity.cards.length - 1;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-navy-900 dark:text-cream-100">Flashcards</h2>
        <span className="text-xs font-black uppercase tracking-widest text-navy-700/50 dark:text-cream-200/50">{index + 1} / {activity.cards.length}</span>
      </div>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="flashcard-scene mt-4 block w-full text-left"
        aria-label="Flip card"
      >
        <div className={`flashcard-inner relative h-56 w-full sm:h-64 ${flipped ? 'flipped' : ''}`}>
          <div className="flashcard-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-navy-900/10 bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-center text-cream-100 shadow-card">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-sun">Spanish</p>
            <p className="mt-3 text-3xl font-black sm:text-4xl">{card.es}</p>
            <p className="mt-4 text-xs font-bold text-cream-200/50">Tap to reveal the meaning</p>
          </div>
          <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-leaf-600/30 bg-gradient-to-br from-leaf-600 to-leaf-500 p-6 text-center text-white shadow-card">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-leaf-300">English</p>
            <p className="mt-3 text-2xl font-black sm:text-3xl">{card.en}</p>
            {card.example && <p className="mt-3 text-sm font-semibold text-white/85">{card.example}</p>}
          </div>
        </div>
      </button>
      <div className="mt-5 flex items-center justify-between gap-3">
        <AudioButton text={card.es} />
        <button
          onClick={() => {
            if (last) { onDone(); return; }
            setIndex((i) => i + 1);
            setFlipped(false);
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-6 py-3.5 font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5"
        >
          {last ? 'Finish cards' : 'Next card'} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
