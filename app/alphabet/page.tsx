'use client';
import { useEffect, useMemo, useState } from 'react';
import { Search, X, CheckCircle2, Sparkles, Music, Star, RotateCcw, Type } from 'lucide-react';
import AppShell from '@/components/AppShell';
import AudioButton from '@/components/AudioButton';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { SPANISH_ALPHABET, VOWELS, SPECIAL_SOUND_LESSONS, type LetterEntry } from '@/data/alphabet';
import { storage } from '@/lib/storage';
import { checkAnswer } from '@/lib/utils';

const PRACTICE_KEY = 'letrago.alphabet.v1';
type Tab = 'letters' | 'vowels' | 'special';

function LetterDetail({ entry, practiced, onPracticed, onClose }: { entry: LetterEntry; practiced: boolean; onPracticed: (letter: string) => void; onClose: () => void }) {
  const [value, setValue] = useState('');
  const [state, setState] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    const ok = checkAnswer(value, entry.practiceAnswer) || value.trim().toLowerCase().includes(entry.practiceAnswer.toLowerCase());
    setState(ok ? 'correct' : 'wrong');
    if (ok) onPracticed(entry.letter);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Letter ${entry.letter}`}>
      <div className="absolute inset-0 bg-navy-950/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[96vh] w-full max-w-lg overflow-y-auto rounded-t-4xl bg-cream-50 p-6 shadow-card sm:rounded-4xl sm:p-8 dark:bg-navy-900">
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-xl border border-navy-900/10 p-2 text-navy-700 hover:bg-navy-900/5 dark:border-cream-100/15 dark:text-cream-200 dark:hover:bg-cream-100/10"><X size={18} /></button>

        <div className="flex items-center gap-5">
          <div className="flex h-28 w-36 shrink-0 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 text-cream-100 shadow-soft">
            <span className="text-6xl font-black leading-none text-sun">{entry.letter}</span>
            <span className="mt-1 text-3xl font-black leading-none text-cream-100/80">{entry.lower}</span>
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-navy-700/50 dark:text-cream-200/45">Spanish name</p>
            <p className="text-2xl font-black text-navy-900 dark:text-cream-100">“{entry.name}”</p>
            <AudioButton text={entry.name} size="sm" className="mt-2" label={`Hear the letter name ${entry.name}`} />
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-navy-700/50 dark:text-cream-200/45">How it sounds</p>
          <p className="mt-1 font-bold leading-snug text-navy-800 dark:text-cream-100">{entry.pronGuide}</p>
          {entry.tip && <p className="mt-2 rounded-2xl border border-sun/50 bg-sun/10 px-4 py-2.5 text-xs font-bold text-amber-800 dark:text-sun">{entry.tip}</p>}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 rounded-3xl border border-leaf-500/30 bg-leaf-500/10 p-4">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-leaf-700 dark:text-leaf-300">Example word</p>
            <p className="mt-0.5 text-2xl font-black text-navy-900 dark:text-cream-100">{entry.example}</p>
            <p className="text-xs font-bold text-navy-700/60 dark:text-cream-200/55">{entry.examplePhonetic} · {entry.exampleEn}</p>
          </div>
          <AudioButton text={entry.example} size="lg" />
        </div>

        {/* Practice question */}
        <form onSubmit={submit} className="mt-5">
          <label htmlFor={`practice-${entry.letter}`} className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Quick practice {practiced && <span className="ml-1 inline-flex items-center gap-1 text-leaf-600 dark:text-leaf-400"><CheckCircle2 size={12} /> Done</span>}</label>
          <p className="mt-1 text-sm font-bold text-navy-800 dark:text-cream-100">{entry.practice}</p>
          <div className="mt-2 flex gap-2">
            <input
              id={`practice-${entry.letter}`}
              value={value}
              onChange={(e) => { setValue(e.target.value); setState('idle'); }}
              placeholder="Type your answer…"
              autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false}
              className={`min-w-0 flex-1 rounded-2xl border-2 bg-white px-4 py-3 font-semibold outline-none transition-colors placeholder:text-navy-700/35 dark:bg-navy-950/40 dark:placeholder:text-cream-200/30 ${state === 'correct' ? 'border-leaf-500 text-leaf-700 dark:text-leaf-300' : state === 'wrong' ? 'border-brand-600' : 'border-navy-900/12 focus:border-brand-500 dark:border-cream-100/15'} dark:text-cream-100`}
            />
            <button type="submit" className="shrink-0 rounded-2xl bg-navy-900 px-5 py-3 font-black text-cream-100 transition-colors hover:bg-navy-800 dark:bg-brand-500 dark:text-navy-950">Check</button>
          </div>
          {state === 'correct' && <p role="status" className="mt-2 text-sm font-black text-leaf-700 dark:text-leaf-300">¡Correcto! +5 XP for practicing “{entry.letter}”.</p>}
          {state === 'wrong' && <p role="alert" className="mt-2 text-sm font-bold text-brand-700 dark:text-brand-300">Not quite — the answer is “{entry.practiceAnswer}”. Try another letter!</p>}
        </form>
      </div>
    </div>
  );
}

export default function AlphabetPage() {
  const { addXP } = useApp();
  const [tab, setTab] = useState<Tab>('letters');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<LetterEntry | null>(null);
  const [practiced, setPracticed] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPracticed(storage.get<string[]>(PRACTICE_KEY, []));
    setHydrated(true);
  }, []);

  const markPracticed = (letter: string) => {
    setPracticed((prev) => {
      if (prev.includes(letter)) return prev;
      const next = [...prev, letter];
      storage.set(PRACTICE_KEY, next);
      addXP(5);
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SPANISH_ALPHABET;
    return SPANISH_ALPHABET.filter((l) =>
      l.letter.toLowerCase() === q ||
      l.name.includes(q) ||
      l.example.toLowerCase().includes(q) ||
      l.exampleEn.toLowerCase().includes(q));
  }, [query]);

  const practicedCount = practiced.length;

  return (
    <AppShell>
      {/* Hero */}
      <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white shadow-card sm:p-8">
        <Type_decor />
        <p className="relative text-[11px] font-black uppercase tracking-[0.3em] text-sun">Alphabet Center</p>
        <h1 className="relative mt-2 text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl">El Abecedario<br />Español</h1>
        <p className="relative mt-3 max-w-md font-semibold text-white/90">All 27 letters. Every sound, spelled out in plain English. Real Spanish audio. Bite-size practice.</p>
        <div className="relative mt-5 flex flex-wrap items-center gap-4">
          <div className="min-w-44 flex-1">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em] text-white/80"><span>Letters practiced</span><span>{practicedCount}/27</span></div>
            <ProgressBar value={practicedCount} max={27} color="bg-sun" height="h-3" className="mt-1.5" />
          </div>
          <button onClick={() => { setPracticed([]); storage.set(PRACTICE_KEY, []); }} className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-white/90 transition-colors hover:bg-white/25">
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Alphabet sections" className="mt-6 grid grid-cols-3 gap-2 rounded-3xl border border-navy-900/10 bg-cream-50 p-2 dark:border-cream-100/10 dark:bg-navy-900">
        {([
          ['letters', 'All 27 Letters', Type],
          ['vowels', 'The 5 Vowels', Music],
          ['special', 'Tricky Sounds', Sparkles],
        ] as [Tab, string, typeof Music][]).map(([id, label, Icon]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-xs font-black uppercase tracking-wider transition-all sm:text-sm sm:normal-case sm:tracking-normal ${tab === id ? 'bg-navy-900 text-cream-100 shadow-soft dark:bg-brand-500 dark:text-navy-950' : 'text-navy-700/65 hover:text-navy-900 dark:text-cream-200/55 dark:hover:text-cream-100'}`}
          >
            <Icon size={17} /> <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {tab === 'letters' && (
        <>
          <div className="relative mt-5">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-700/40 dark:text-cream-200/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a letter, name, or word — try “eñe”, “Ñ” or “niño”…"
              aria-label="Filter letters"
              className="w-full rounded-2xl border-2 border-navy-900/10 bg-cream-50 py-4 pl-12 pr-4 font-semibold outline-none transition-colors placeholder:text-navy-700/35 focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-900 dark:text-cream-100 dark:placeholder:text-cream-200/30"
            />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
            {filtered.map((entry) => {
              const done = hydrated && practiced.includes(entry.letter);
              return (
                <div
                  key={entry.letter}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(entry)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(entry); } }}
                  className="group relative flex cursor-pointer flex-col items-center rounded-3xl border border-navy-900/10 bg-cream-50 p-3 pt-4 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-400 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 dark:border-cream-100/10 dark:bg-navy-900"
                  aria-label={`Letter ${entry.letter}, name ${entry.name}`}
                >
                  {done && <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-leaf-500 text-white"><CheckCircle2 size={13} strokeWidth={3.5} /></span>}
                  <span className="text-4xl font-black text-navy-900 transition-colors group-hover:text-brand-500 sm:text-5xl dark:text-cream-100">{entry.letter}</span>
                  <span className="text-xs font-bold text-navy-700/60 dark:text-cream-200/55">{entry.lower}</span>
                  <span className="mt-1 text-[11px] font-black uppercase tracking-wider text-navy-800 dark:text-cream-100/85">{entry.name}</span>
                  <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                    <AudioButton text={entry.example} size="sm" />
                  </div>
                  <span className="mt-1.5 max-w-full truncate text-[10px] font-semibold text-navy-700/50 dark:text-cream-200/40">{entry.example}</span>
                </div>
              );
            })}
            {filtered.length === 0 && <p className="col-span-full py-10 text-center font-bold text-navy-700/55 dark:text-cream-200/50">No letters match “{query}”.</p>}
          </div>
        </>
      )}

      {tab === 'vowels' && (
        <div className="mt-6">
          <div className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 dark:border-cream-100/10 dark:bg-navy-900">
            <h2 className="text-2xl font-black text-navy-900 dark:text-cream-100">The five pure vowels</h2>
            <p className="mt-1 max-w-xl text-sm font-semibold text-navy-700/70 dark:text-cream-200/60">Spanish vowels never change, never reduce to a lazy “uh”. Say them with Leto:</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {VOWELS.map((v) => (
                <div key={v.letter} className="flex flex-col items-center rounded-3xl bg-gradient-to-b from-navy-900 to-navy-950 p-5 text-center text-cream-100">
                  <span className="text-6xl font-black text-sun">{v.letter}</span>
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.25em] text-cream-200/60">“{v.name}”</p>
                  <p className="mt-2 min-h-10 text-[11px] font-semibold leading-snug text-cream-200/70">{v.pronGuide}</p>
                  <div className="mt-3 flex flex-col items-center gap-1.5">
                    <AudioButton text={v.name} size="sm" />
                    <p className="text-xs font-bold text-brand-300">{v.example} <span className="text-cream-200/45">· {v.exampleEn}</span></p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-3xl bg-sun/10 p-4 text-center text-sm font-bold text-amber-800 ring-1 ring-sun/40 dark:text-sun">
              Say the magic sequence: <span className="font-black">A – E – I – O – U</span> (ah · eh · ee · oh · oo). Five sounds. Every Spanish word.
            </div>
          </div>
        </div>
      )}

      {tab === 'special' && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {SPECIAL_SOUND_LESSONS.map((lesson) => (
            <div key={lesson.id} className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
              <h2 className="text-xl font-black text-navy-900 dark:text-cream-100">{lesson.title}</h2>
              <p className="mt-1 text-sm font-semibold leading-snug text-navy-700/70 dark:text-cream-200/60">{lesson.summary}</p>
              <ul className="mt-4 space-y-3">
                {lesson.rules.map((rule) => (
                  <li key={rule.example} className="rounded-2xl bg-navy-900/[0.04] p-3 dark:bg-cream-100/5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-bold leading-snug text-navy-800 dark:text-cream-100/85">{rule.rule}</p>
                      <AudioButton text={rule.example} size="sm" />
                    </div>
                    <p className="mt-1.5 text-sm"><span className="font-black text-brand-600 dark:text-brand-300">{rule.example}</span> <span className="font-semibold text-navy-700/55 dark:text-cream-200/50">— {rule.exampleEn}</span></p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 inline-flex items-start gap-2 rounded-2xl border border-leaf-500/30 bg-leaf-500/10 px-4 py-2.5 text-xs font-bold leading-snug text-leaf-800 dark:text-leaf-300"><Star size={14} className="mt-0.5 shrink-0" />{lesson.tip}</p>
            </div>
          ))}
        </div>
      )}

      {selected && <LetterDetail entry={selected} practiced={practiced.includes(selected.letter)} onPracticed={markPracticed} onClose={() => setSelected(null)} />}
    </AppShell>
  );
}

function Type_decor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 select-none opacity-25 md:block">
      <span className="text-[10rem] font-black leading-none text-white">Ñ</span>
    </div>
  );
}

