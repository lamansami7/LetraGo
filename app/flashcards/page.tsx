'use client';
import { useEffect, useMemo, useState } from 'react';
import { Layers, Shuffle, ChevronLeft, ChevronRight, CheckCircle2, Flag, Volume2, BookOpenCheck } from 'lucide-react';
import AppShell from '@/components/AppShell';
import AudioButton from '@/components/AudioButton';
import ProgressBar from '@/components/ProgressBar';
import { useApp } from '@/lib/store';
import { VOCABULARY, CATEGORY_LABELS, type VocabCategory } from '@/data/vocabulary';
import { shuffle } from '@/lib/utils';
import { speakSpanish } from '@/lib/speech';

type DeckFilter = VocabCategory | 'all' | 'review';

export default function FlashcardsPage() {
  const { progress, toggleWordLearned, toggleWordReview } = useApp();
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [order, setOrder] = useState<string[] | null>(null); // null = natural order; array = shuffled id order
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const baseDeck = useMemo(() => {
    if (filter === 'all') return VOCABULARY;
    if (filter === 'review') return VOCABULARY.filter((w) => progress.wordsReview.includes(w.id));
    return VOCABULARY.filter((w) => w.category === filter);
  }, [filter, progress.wordsReview]);

  const deck = useMemo(() => {
    if (!order) return baseDeck;
    const map = new Map(baseDeck.map((w) => [w.id, w]));
    return order.map((id) => map.get(id)).filter((w): w is NonNullable<typeof w> => Boolean(w));
  }, [baseDeck, order]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setOrder(null);
  }, [filter]);

  const card = deck[index];
  const learnedInDeck = deck.filter((w) => progress.wordsLearned.includes(w.id)).length;
  const isLearned = card ? progress.wordsLearned.includes(card.id) : false;
  const inReview = card ? progress.wordsReview.includes(card.id) : false;

  const go = (dir: 1 | -1) => {
    setFlipped(false);
    setIndex((i) => {
      const next = i + dir;
      if (next < 0) return deck.length - 1;
      if (next >= deck.length) return 0;
      return next;
    });
  };

  const doShuffle = () => {
    setOrder(shuffle(baseDeck.map((w) => w.id)));
    setIndex(0);
    setFlipped(false);
  };

  const categories = Object.entries(CATEGORY_LABELS) as [VocabCategory, string][];

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Flashcards</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Flip. Learn. Remember.</h1>
          <p className="mt-1 max-w-md text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Tap a card to flip it. Mark words you know — they earn XP and fill your learned count.</p>
        </div>
        <div className="flex items-center gap-2 rounded-3xl border border-navy-900/10 bg-cream-50 px-4 py-2.5 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
          <BookOpenCheck size={19} className="text-leaf-600 dark:text-leaf-400" />
          <span className="text-sm font-black text-navy-900 dark:text-cream-100">{progress.wordsLearned.length} learned overall</span>
        </div>
      </div>

      {/* Deck filters */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <DeckChip active={filter === 'all'} onClick={() => setFilter('all')} label="All words" count={VOCABULARY.length} />
        <DeckChip active={filter === 'review'} onClick={() => setFilter('review')} label="My review pile" count={progress.wordsReview.length} />
        {categories.map(([id, label]) => (
          <DeckChip key={id} active={filter === id} onClick={() => setFilter(id)} label={label} count={VOCABULARY.filter((w) => w.category === id).length} />
        ))}
      </div>

      {deck.length === 0 ? (
        <div className="mt-10 rounded-4xl border border-dashed border-navy-900/20 p-12 text-center dark:border-cream-100/20">
          <Layers size={40} className="mx-auto text-navy-700/30 dark:text-cream-200/25" />
          <h2 className="mt-4 font-black text-navy-900 dark:text-cream-100">Your review pile is empty</h2>
          <p className="mx-auto mt-1 max-w-sm text-sm font-semibold text-navy-700/60 dark:text-cream-200/55">Flag any card with the orange flag and it will wait for you here.</p>
          <button onClick={() => setFilter('all')} className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-6 py-3.5 font-black text-white shadow-button-brand">Browse all cards</button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-xs font-black text-navy-700/55 dark:text-cream-200/50">{learnedInDeck}/{deck.length} learned</span>
            <ProgressBar value={learnedInDeck} max={deck.length} color="bg-leaf-500" height="h-2.5" className="flex-1" />
            <button onClick={doShuffle} className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-navy-900/12 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-navy-800 transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-cream-100/15 dark:text-cream-100 dark:hover:border-brand-400">
              <Shuffle size={15} /> Shuffle
            </button>
          </div>

          {/* Card */}
          <div className="mx-auto mt-6 max-w-xl">
            <button onClick={() => setFlipped((f) => !f)} className="flashcard-scene block w-full" aria-label="Flip card" aria-pressed={flipped}>
              <div className={`flashcard-inner relative h-80 w-full sm:h-96 ${flipped ? 'flipped' : ''}`}>
                {/* Front — Spanish */}
                <div className="flashcard-face absolute inset-0 flex flex-col items-center justify-center rounded-4xl border border-navy-900/10 bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 p-8 text-center text-cream-100 shadow-card">
                  <p className="text-[10px] font-black uppercase tracking-[0.35em] text-sun">Spanish · {card.pos}</p>
                  <p className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{card.es}</p>
                  <p className="mt-3 text-sm font-bold italic text-cream-200/60">/{card.pron}/</p>
                  <div className="mt-5"><AudioButton text={card.es} size="lg" /></div>
                  <p className="absolute bottom-5 text-[10px] font-black uppercase tracking-[0.3em] text-cream-200/35">Tap to reveal</p>
                </div>
                {/* Back — English */}
                <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col items-center justify-center rounded-4xl border border-leaf-600/30 bg-gradient-to-br from-leaf-600 via-leaf-500 to-leaf-400 p-8 text-center text-white shadow-card">
                  <p className="text-[10px] font-black uppercase tracking-[0.35em] text-leaf-300">English</p>
                  <p className="mt-4 text-3xl font-black leading-tight sm:text-4xl">{card.en}</p>
                  <div className="mt-5 max-w-sm rounded-2xl bg-black/15 p-4">
                    <p className="text-sm font-semibold italic leading-snug text-white/95">“{card.example}”</p>
                    <p className="mt-1.5 text-xs font-bold text-white/75">{card.exampleEn}</p>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); speakSpanish(card.example); }} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-white/30">
                    <Volume2 size={14} /> Hear the example
                  </button>
                  <p className="absolute bottom-5 text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Tap to flip back</p>
                </div>
              </div>
            </button>

            {/* Controls */}
            <div className="mt-5 flex items-center justify-between gap-2">
              <button onClick={() => go(-1)} aria-label="Previous card" className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-navy-900/12 text-navy-800 transition-all hover:-translate-x-0.5 hover:border-navy-900/30 dark:border-cream-100/15 dark:text-cream-100"><ChevronLeft size={26} /></button>
              <button onClick={() => toggleWordReview(card.id)} aria-pressed={inReview} className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-3.5 text-xs font-black uppercase tracking-wider transition-all ${inReview ? 'border-brand-500 bg-brand-500/15 text-brand-700 dark:text-brand-300' : 'border-navy-900/12 text-navy-800 hover:border-brand-500 hover:text-brand-600 dark:border-cream-100/15 dark:text-cream-100'}`}>
                <Flag size={16} fill={inReview ? 'currentColor' : 'none'} /> {inReview ? 'Flagged' : 'Review later'}
              </button>
              <button onClick={() => toggleWordLearned(card.id)} aria-pressed={isLearned} className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-3.5 text-xs font-black uppercase tracking-wider transition-all ${isLearned ? 'border-leaf-600 bg-leaf-500/20 text-leaf-800 dark:text-leaf-300' : 'border-navy-900/12 text-navy-800 hover:border-leaf-600 hover:text-leaf-700 dark:border-cream-100/15 dark:text-cream-100'}`}>
                <CheckCircle2 size={16} /> {isLearned ? 'Learned' : 'I know this'}
              </button>
              <button onClick={() => go(1)} aria-label="Next card" className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-navy-900/12 text-navy-800 transition-all hover:translate-x-0.5 hover:border-navy-900/30 dark:border-cream-100/15 dark:text-cream-100"><ChevronRight size={26} /></button>
            </div>
            <p className="mt-4 text-center text-xs font-black uppercase tracking-[0.25em] text-navy-700/45 dark:text-cream-200/40">Card {index + 1} of {deck.length}</p>
          </div>
        </>
      )}
    </AppShell>
  );
}

function DeckChip({ active, onClick, label, count }: { active: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all ${active ? 'border-navy-900 bg-navy-900 text-cream-100 dark:border-brand-500 dark:bg-brand-500 dark:text-navy-950' : 'border-navy-900/12 text-navy-800 hover:border-navy-900/35 dark:border-cream-100/15 dark:text-cream-100/85 dark:hover:border-cream-100/35'}`}>
      {label} <span className="opacity-60">{count}</span>
    </button>
  );
}
