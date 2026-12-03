'use client';
import { useMemo, useState } from 'react';
import { BookA, Search, BookmarkPlus, BookmarkCheck, CheckCircle2, Flag, X } from 'lucide-react';
import AppShell from '@/components/AppShell';
import AudioButton from '@/components/AudioButton';
import { useApp } from '@/lib/store';
import { searchDictionary, CATEGORY_LABELS, VOCABULARY, type VocabCategory } from '@/data/vocabulary';

type CategoryFilter = VocabCategory | 'all' | 'mine' | 'learned';

export default function VocabularyPage() {
  const { progress, toggleMyWord, toggleWordLearned, toggleWordReview } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const results = useMemo(() => {
    if (category === 'mine') return searchDictionary(query, 'all').filter((w) => progress.myWords.includes(w.id));
    if (category === 'learned') return searchDictionary(query, 'all').filter((w) => progress.wordsLearned.includes(w.id));
    return searchDictionary(query, category);
  }, [query, category, progress.myWords, progress.wordsLearned]);

  const chips: { id: CategoryFilter; label: string; count?: number }[] = [
    { id: 'all', label: 'All', count: VOCABULARY.length },
    { id: 'mine', label: 'My words', count: progress.myWords.length },
    { id: 'learned', label: 'Learned', count: progress.wordsLearned.length },
    ...(Object.entries(CATEGORY_LABELS) as [VocabCategory, string][]).map(([id, label]) => ({ id, label, count: VOCABULARY.filter((w) => w.category === id).length })),
  ];

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Dictionary</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100">Spanish–English Dictionary</h1>
          <p className="mt-1 max-w-md text-sm font-semibold text-navy-700/65 dark:text-cream-200/55">Search {VOCABULARY.length} curated entries with pronunciation, examples, and audio. Save words to your personal list.</p>
        </div>
        <BookA size={44} className="text-brand-500" strokeWidth={1.6} />
      </div>

      {/* Search */}
      <div className="relative mt-6">
        <Search size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-navy-700/40 dark:text-cream-200/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search in Spanish or English — try “manzana”, “family”, “bread”…"
          aria-label="Search the dictionary"
          className="w-full rounded-2xl border-2 border-navy-900/10 bg-cream-50 pl-14 pr-12 text-lg font-semibold outline-none transition-colors placeholder:text-navy-700/35 focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-900 dark:text-cream-100 dark:placeholder:text-cream-200/30"
          style={{ paddingTop: '1.1rem', paddingBottom: '1.1rem' }}
        />
        {query && (
          <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-navy-700/50 hover:bg-navy-900/5 dark:text-cream-200/50">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Category chips */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
        {chips.map((chip) => (
          <button
            key={chip.id}
            role="tab"
            aria-selected={category === chip.id}
            onClick={() => setCategory(chip.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all ${category === chip.id ? 'border-navy-900 bg-navy-900 text-cream-100 dark:border-brand-500 dark:bg-brand-500 dark:text-navy-950' : 'border-navy-900/12 text-navy-800 hover:border-navy-900/35 dark:border-cream-100/15 dark:text-cream-100/85'}`}
          >
            {chip.label}{typeof chip.count === 'number' && <span className="opacity-55">{chip.count}</span>}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs font-black uppercase tracking-[0.25em] text-navy-700/45 dark:text-cream-200/40">{results.length} {results.length === 1 ? 'word' : 'words'} found</p>

      {/* Results */}
      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {results.map((w) => {
          const saved = progress.myWords.includes(w.id);
          const learned = progress.wordsLearned.includes(w.id);
          const flagged = progress.wordsReview.includes(w.id);
          return (
            <li key={w.id} className="rounded-3xl border border-navy-900/10 bg-cream-50 p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card dark:border-cream-100/10 dark:bg-navy-900">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-black text-navy-900 dark:text-cream-100">{w.es}</h2>
                    <span className="rounded-full bg-navy-900/6 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-navy-700/70 dark:bg-cream-100/10 dark:text-cream-200/60">{w.pos}</span>
                    <span className="rounded-full bg-brand-500/10 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-brand-700 dark:text-brand-300">{CATEGORY_LABELS[w.category]}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-bold italic text-navy-700/55 dark:text-cream-200/50">/{w.pron}/</p>
                  <p className="mt-1.5 font-extrabold text-leaf-800 dark:text-leaf-300">{w.en}</p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-navy-800/85 dark:text-cream-100/80">“{w.example}”</p>
                  <p className="text-xs font-semibold text-navy-700/55 dark:text-cream-200/50">{w.exampleEn}</p>
                </div>
                <div className="flex shrink-0 flex-col items-center gap-2">
                  <AudioButton text={w.es} />
                  <button
                    onClick={() => toggleMyWord(w.id)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${w.es} from my words` : `Add ${w.es} to my words`}
                    title={saved ? 'Saved to My Words' : 'Add to My Words'}
                    className={`rounded-2xl border-2 p-2.5 transition-all ${saved ? 'border-brand-500 bg-brand-500/15 text-brand-600 dark:text-brand-300' : 'border-navy-900/12 text-navy-700/60 hover:border-brand-500 hover:text-brand-600 dark:border-cream-100/15 dark:text-cream-200/60'}`}
                  >
                    {saved ? <BookmarkCheck size={20} /> : <BookmarkPlus size={20} />}
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-navy-900/8 pt-3 dark:border-cream-100/10">
                <button onClick={() => toggleWordLearned(w.id)} aria-pressed={learned} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-all ${learned ? 'bg-leaf-500/20 text-leaf-800 dark:text-leaf-300' : 'bg-navy-900/5 text-navy-700/60 hover:text-leaf-700 dark:bg-cream-100/5 dark:text-cream-200/55'}`}>
                  <CheckCircle2 size={12} /> {learned ? 'Learned +5 XP' : 'Mark learned'}
                </button>
                <button onClick={() => toggleWordReview(w.id)} aria-pressed={flagged} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-all ${flagged ? 'bg-brand-500/15 text-brand-700 dark:text-brand-300' : 'bg-navy-900/5 text-navy-700/60 hover:text-brand-600 dark:bg-cream-100/5 dark:text-cream-200/55'}`}>
                  <Flag size={12} fill={flagged ? 'currentColor' : 'none'} /> {flagged ? 'In review pile' : 'Flag for review'}
                </button>
              </div>
            </li>
          );
        })}
        {results.length === 0 && (
          <li className="col-span-full rounded-4xl border border-dashed border-navy-900/20 p-12 text-center dark:border-cream-100/20">
            <p className="font-black text-navy-900 dark:text-cream-100">No words match “{query}”.</p>
            <p className="mt-1 text-sm font-semibold text-navy-700/55 dark:text-cream-200/50">Try a shorter search, or browse a category above.</p>
          </li>
        )}
      </ul>
    </AppShell>
  );
}
