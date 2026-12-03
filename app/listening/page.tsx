'use client';
import { useEffect, useState } from 'react';
import { Headphones, Mic, MicOff, CheckCircle2, AlertCircle, Volume2, Keyboard, RotateCcw, ArrowRight, Info } from 'lucide-react';
import AppShell from '@/components/AppShell';
import AudioButton from '@/components/AudioButton';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { buildPracticePool, type PracticeQuestion } from '@/lib/practice';
import { listenSpanish, speechRecognitionAvailable, speakSpanish } from '@/lib/speech';
import { normalizeSpanish, wordOverlap } from '@/lib/utils';

const SPEAK_PHRASES = [
  { es: 'Hola, me llamo Ana.', en: 'Hello, my name is Ana.' },
  { es: 'Mucho gusto.', en: 'Nice to meet you.' },
  { es: '¿Cómo estás?', en: 'How are you?' },
  { es: 'Me gusta mucho el español.', en: 'I like Spanish very much.' },
  { es: 'Tengo hambre.', en: 'I am hungry.' },
  { es: 'La cuenta, por favor.', en: 'The check, please.' },
  { es: 'Siga recto.', en: 'Go straight ahead.' },
  { es: 'Nos vemos mañana.', en: 'See you tomorrow.' },
];

export default function ListeningPage() {
  const { addXP } = useApp();

  return (
    <AppShell>
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Ear &amp; voice training</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Listening &amp; Speaking</h1>
        <p className="mt-1 max-w-lg text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Train your ear with Spanish audio, and practice your voice with honest, browser-powered speech recognition.</p>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-3xl border border-navy-900/10 bg-navy-900/[0.04] px-5 py-4 text-xs font-semibold leading-relaxed text-navy-800 dark:border-cream-100/10 dark:bg-cream-100/5 dark:text-cream-100/80">
        <Info size={17} className="mt-0.5 shrink-0 text-navy-700/60 dark:text-cream-200/55" />
        <p>Audio uses your browser's built-in <span className="font-black">Spanish text-to-speech</span>. Speech recognition accuracy varies with your browser and microphone — treat the feedback as practice guidance, <span className="font-black">not a pronunciation score</span>. Every speaking exercise also offers a typing alternative.</p>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ListenSection addXP={addXP} />
        <SpeakSection addXP={addXP} />
      </div>
    </AppShell>
  );
}

/* ── Listen & Choose ─────────────────────────────────────── */
function ListenSection({ addXP }: { addXP: (n: number) => void }) {
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const start = (d: typeof difficulty) => {
    setDifficulty(d);
    setQuestions(buildPracticePool('listening', d).slice(0, 8));
    setIndex(0); setSelected(null); setChecked(false); setScore(0); setDone(false);
  };

  useEffect(() => { start('beginner'); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const q = questions[index];
  const total = questions.length;

  useEffect(() => {
    if (q?.audioText) {
      const t = window.setTimeout(() => speakSpanish(q.audioText!), 300);
      return () => window.clearTimeout(t);
    }
  }, [q]);

  return (
    <section className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900" aria-labelledby="listen-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="listen-title" className="flex items-center gap-2 text-xl font-black text-navy-900 dark:text-cream-100"><Headphones size={22} className="text-brand-500" /> Listen &amp; Choose</h2>
        <div className="flex gap-1 rounded-2xl bg-navy-900/5 p-1 dark:bg-cream-100/5" role="tablist" aria-label="Difficulty">
          {(['beginner', 'intermediate', 'advanced'] as const).map((d) => (
            <button key={d} role="tab" aria-selected={difficulty === d} onClick={() => start(d)} className={`rounded-xl px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-all ${difficulty === d ? 'bg-navy-900 text-cream-100 dark:bg-brand-500 dark:text-navy-950' : 'text-navy-700/60 dark:text-cream-200/55'}`}>{d}</button>
          ))}
        </div>
      </div>

      {done || questions.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-sun/10 p-6 text-center ring-1 ring-sun/40">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-700 dark:text-sun">Round complete</p>
          <p className="mt-2 text-4xl font-black text-navy-900 dark:text-cream-100">{score}<span className="text-lg text-navy-700/45 dark:text-cream-200/45">/{total}</span></p>
          <p className="mt-1 text-sm font-bold text-navy-700/65 dark:text-cream-200/60">{score >= 6 ? 'Tus oídos están en llamas.' : 'Listen again — your ear will adapt fast.'}</p>
          <button onClick={() => start(difficulty)} className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-6 py-3.5 font-black text-white shadow-button-brand"><RotateCcw size={17} /> New round</button>
        </div>
      ) : q ? (
        <>
          <div className="mt-5 flex items-center gap-4 rounded-3xl bg-navy-900 p-4 dark:bg-cream-100/10">
            <AudioButton text={q.audioText ?? ''} size="lg" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cream-200/55">Question {index + 1} of {total}</p>
              <button onClick={() => speakSpanish(q.audioText ?? '')} className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-sun hover:underline"><Volume2 size={13} /> Play audio again</button>
            </div>
          </div>
          <ProgressBar value={((index + (checked ? 1 : 0)) / total) * 100} color="bg-brand-500" height="h-2" className="mt-4" />
          <div className="mt-4 grid gap-2">
            {q.options?.map((opt, i) => {
              const state = checked ? (i === q.answerIndex ? 'correct' : i === selected ? 'wrong' : 'idle') : selected === i ? 'selected' : 'idle';
              return (
                <button key={i} disabled={checked} onClick={() => { setSelected(i); setChecked(true); const ok = i === q.answerIndex; if (ok) { setScore((s) => s + 1); addXP(5); } }}
                  className={`rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all ${
                    state === 'correct' ? 'border-leaf-500 bg-leaf-500/15 text-leaf-800 dark:text-leaf-300'
                    : state === 'wrong' ? 'border-brand-600 bg-brand-500/12 text-brand-800 dark:text-brand-300'
                    : state === 'selected' ? 'border-navy-900 dark:border-brand-400 bg-navy-900/5 dark:bg-brand-500/10'
                    : 'border-navy-900/12 bg-white hover:border-navy-900/30 dark:border-cream-100/15 dark:bg-cream-100/5 dark:text-cream-100'
                  }`}>
                  {opt}
                </button>
              );
            })}
          </div>
          {checked && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-xs font-bold text-navy-700/65 dark:text-cream-200/60">{selected === q.answerIndex ? '¡Correcto! +5 XP' : q.explanation}</p>
              <button onClick={() => { if (index + 1 < total) { setIndex((i) => i + 1); setSelected(null); setChecked(false); } else setDone(true); }} className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-navy-900 px-5 py-3 text-sm font-black text-cream-100 dark:bg-brand-500 dark:text-navy-950">{index + 1 === total ? 'Finish' : 'Next'} <ArrowRight size={16} /></button>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}

/* ── Speak & Check ───────────────────────────────────────── */
function SpeakSection({ addXP }: { addXP: (n: number) => void }) {
  const [index, setIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fallbackTyped, setFallbackTyped] = useState('');
  const [showTyping, setShowTyping] = useState(false);
  const [checked, setChecked] = useState(false);
  const [matchedBest, setMatchedBest] = useState(0);
  const supported = speechRecognitionAvailable();
  const phrase = SPEAK_PHRASES[index];

  const similarity = heard !== null ? wordOverlap(heard, phrase.es) : showTyping && fallbackTyped ? wordOverlap(fallbackTyped, phrase.es) : 0;
  const passed = similarity >= 0.6;

  const startListening = async () => {
    setError(null);
    setHeard(null);
    setChecked(false);
    setListening(true);
    try {
      const transcript = await listenSpanish(8000);
      setHeard(transcript);
      setChecked(true);
      const score = wordOverlap(transcript, phrase.es);
      setMatchedBest((m) => Math.max(m, score));
      if (score >= 0.6) addXP(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Listening failed.');
    } finally {
      setListening(false);
    }
  };

  const checkTyped = () => {
    setChecked(true);
    const score = wordOverlap(fallbackTyped, phrase.es);
    setMatchedBest((m) => Math.max(m, score));
    if (normalizeSpanish(fallbackTyped) === normalizeSpanish(phrase.es)) addXP(5);
    else if (score >= 0.6) addXP(5);
  };

  const next = () => {
    setIndex((i) => (i + 1) % SPEAK_PHRASES.length);
    setHeard(null); setError(null); setFallbackTyped(''); setChecked(false);
  };

  return (
    <section className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900" aria-labelledby="speak-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="speak-title" className="flex items-center gap-2 text-xl font-black text-navy-900 dark:text-cream-100"><Mic size={22} className="text-leaf-600 dark:text-leaf-400" /> Speak &amp; Check</h2>
        <span className="rounded-full bg-navy-900/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-navy-700/55 dark:bg-cream-100/5 dark:text-cream-200/50">Phrase {index + 1}/{SPEAK_PHRASES.length}</span>
      </div>

      <div className="mt-5 rounded-3xl bg-gradient-to-br from-leaf-600 to-leaf-500 p-6 text-center text-white">
        <p className="text-[10px] font-black uppercase tracking-[0.35em] text-leaf-300">Say this in Spanish</p>
        <p className="mt-2 text-2xl font-black leading-snug">“{phrase.en}”</p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <AudioButton text={phrase.es} className="!bg-white !text-leaf-700" label={`Hear the target phrase`} />
          <p className="text-sm font-extrabold text-white/90">Hear how it should sound</p>
        </div>
      </div>

      {/* Voice controls */}
      <div className="mt-5">
        {supported && !showTyping ? (
          <>
            <button
              onClick={startListening}
              disabled={listening}
              aria-pressed={listening}
              className={`flex w-full items-center justify-center gap-3 rounded-3xl border-4 py-6 text-lg font-black transition-all ${
                listening ? 'border-brand-500 bg-brand-500/15 text-brand-700 dark:text-brand-300' : 'border-leaf-600 bg-leaf-500/10 text-leaf-800 hover:bg-leaf-500/20 dark:text-leaf-300'
              }`}
            >
              {listening ? <><MicOff size={26} className="animate-pulse" /> Listening… speak now</> : <><Mic size={26} /> Tap &amp; speak in Spanish</>}
            </button>
            <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-navy-700/45 dark:text-cream-200/40">Powered by your browser's speech recognition</p>
          </>
        ) : (
          <div>
            <label htmlFor="typed-phrase" className="text-[10px] font-black uppercase tracking-[0.3em] text-navy-700/55 dark:text-cream-200/50">{supported ? 'Typing fallback' : 'Type it instead (mic unavailable)'}</label>
            <input
              id="typed-phrase"
              value={fallbackTyped}
              onChange={(e) => { setFallbackTyped(e.target.value); setChecked(false); }}
              onKeyDown={(e) => e.key === 'Enter' && checkTyped()}
              placeholder="Escribe la frase en español…"
              autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false}
              className="mt-1.5 w-full rounded-2xl border-2 border-navy-900/12 bg-white px-4 py-4 font-semibold outline-none focus:border-leaf-600 dark:border-cream-100/15 dark:bg-navy-950/40 dark:text-cream-100"
            />
            <button onClick={checkTyped} className="mt-3 w-full rounded-2xl bg-leaf-600 py-4 font-black text-white transition-transform hover:-translate-y-0.5">Check my answer</button>
          </div>
        )}
        {supported && (
          <button onClick={() => { setShowTyping((v) => !v); setHeard(null); setChecked(false); setError(null); }} className="mt-3 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-navy-700/55 underline underline-offset-4 hover:text-navy-900 dark:text-cream-200/50 dark:hover:text-cream-100">
            <Keyboard size={13} /> {showTyping ? 'Back to voice' : 'Can’t use the mic? Type instead'}
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-2xl border border-brand-600/30 bg-brand-500/10 px-4 py-3 text-xs font-bold text-brand-800 dark:text-brand-300"><AlertCircle size={15} className="mt-0.5 shrink-0" />{error}</p>
      )}

      {/* Feedback */}
      {checked && (
        <div className="mt-4 animate-slide-up rounded-3xl border border-navy-900/10 bg-white p-4 dark:border-cream-100/10 dark:bg-navy-950/40">
          {heard !== null && <p className="text-[10px] font-black uppercase tracking-[0.3em] text-navy-700/50 dark:text-cream-200/50">We heard</p>}
          {heard !== null && <p className="mt-1 font-bold text-navy-900 dark:text-cream-100">“{heard}”</p>}
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-xs font-bold text-navy-700/60 dark:text-cream-200/55">Target: <span className="font-black text-navy-900 dark:text-cream-100">{phrase.es}</span></p>
            <span className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${passed ? 'bg-leaf-500/20 text-leaf-800 dark:text-leaf-300' : 'bg-brand-500/15 text-brand-700 dark:text-brand-300'}`}>{Math.round(similarity * 100)}% match</span>
          </div>
          <div className="mt-3 flex items-start gap-2 text-xs font-semibold leading-snug text-navy-800/85 dark:text-cream-100/75">
            {passed ? <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-leaf-600" /> : <AlertCircle size={15} className="mt-0.5 shrink-0 text-brand-600" />}
            {passed
              ? '¡Bien dicho! Your phrasing tracks closely — keep that rhythm.'
              : 'Close — but let’s tighten it. Listen to the target again and mimic the stress and the Spanish vowels. Small differences like “pero” vs “perro” matter!'}
          </div>
          <button onClick={next} className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-navy-900 px-5 py-3 text-sm font-black text-cream-100 dark:bg-brand-500 dark:text-navy-950">Next phrase <ArrowRight size={16} /></button>
        </div>
      )}
      <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-navy-700/35 dark:text-cream-200/30">Best match this session: {Math.round(matchedBest * 100)}%</p>
    </section>
  );
}
