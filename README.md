# LetraGo — Learn Spanish. One lesson at a time.

LetraGo is a complete, interactive Spanish-learning web app for true beginners — from the
27-letter alphabet to real everyday conversations. It is not a mock-up: lessons are graded,
XP is earned, streaks grow, certificates print, and progress survives a refresh.

**Mascot:** Leto, a scarlet-macaw parrot with high standards and a big heart.

![stack](https://img.shields.io/badge/Next.js-14-black) ![stack](https://img.shields.io/badge/React-18-61dafb) ![stack](https://img.shields.io/badge/TypeScript-strict-3178c6) ![stack](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Quality gates:

```bash
npm run typecheck  # tsc --noEmit (strict)
npm run validate   # content audit: every activity/quiz/practice pool is checked
```

Demo account: click **“Try the demo account”** on `/auth` — it creates/logs into
`demo@letrago.app` locally.

## What's inside

| Area | Highlights |
|---|---|
| **Learning path** (`/learn`) | 5 levels · 2 units each · 42 lessons · 266 graded activities. Sequential unlock within a level; Level N+1 unlocks when Level N is fully complete. Completed lessons replay for free review. |
| **Lesson player** | 9 activity types: multiple choice, true/false, fill-in-blank, translate (both directions, accent-insensitive checking + on-screen accent keyboard), typed answers, match-pairs, sentence-building scramble, listen & answer (auto-playing Spanish TTS), flashcards. Immediate feedback, explanations, retry-friendly scoring, progress bar, confetti completion screen. |
| **Alphabet Center** (`/alphabet`) | All 27 letters with names, English-friendly pronunciation guides, example words + audio, quick-practice questions with XP, per-letter mastery tracking, a dedicated 5-vowel lesson, and 8 special-sound lessons (Ñ, R/RR, J, H, LL, G, C, B/V). |
| **Practice Center** (`/practice`) | 7 modes × 3 difficulties. Questions are generated on every session from the real course/dictionary content (never the same fixed quiz); Spanish sentences check accent-insensitively. |
| **Flashcards** (`/flashcards`) | 12 decks, 3D flip animation, Spanish TTS + example-sentence audio, shuffle, mark-as-learned (+5 XP), personal “review pile”, live deck progress. |
| **Dictionary** (`/vocabulary`) | 136 curated Spanish–English entries with IPA-ish pronunciation, part of speech, category, example sentence, audio, and a personal word list. |
| **Quizzes** (`/quizzes`) | Unit quizzes + level assessments generated from lesson content, per-question explanations, missed-answer review, best-score history, XP payouts. |
| **Listening & Speaking** (`/listening`) | Listen & Choose rounds (auto-played audio), and Speak & Check with the Web Speech API in Spanish — with honest accuracy notes and a full typing fallback. |
| **Progress** (`/progress`) | 14-day XP chart (SVG), weekly goal vs. target, level completion bars, printable certificates per completed level. |
| **Profile / Settings** | Editable username & avatar color, full badge case, learning history, theme (light/dark), daily XP goal, reset/delete account. |

## Content architecture

Lesson content is **separate from UI** and trivially extensible — add lessons by editing
`data/courses/levelN.ts` using the `Activity` union in `data/courses/types.ts`:

```
data/courses/types.ts    Activity / Lesson / Unit / Level types
data/courses/level1..5.ts  Course content (edit here to add lessons)
data/courses/index.ts    COURSES + unlock logic (isLessonUnlocked, isLevelUnlocked)
data/alphabet.ts         27 letters + vowel & special-sound lessons
data/vocabulary.ts       Dictionary entries (id auto-generated from Spanish)
data/achievements.ts     Badge definitions + predicates over a stats snapshot
lib/practice.ts          Practice-pool generator (modes × difficulties)
lib/quiz.ts              Unit-quiz & level-test generator
lib/store.tsx            Auth + XP + streaks + achievements (React context)
lib/storage.ts           Storage adapter — the ONLY file that touches localStorage
lib/speech.ts            Spanish TTS + Web Speech recognition helpers
scripts/validate.ts      Content audit (npm run validate)
```

## Backend & Supabase

**Today (local mode):** everything — accounts (usernames, emails, salted SHA-256 password
hashes), XP, streaks, lessons, badges, saved words — lives in `localStorage` on the device.
Nothing leaves the browser. This is deliberate for a portfolio/demo build.

**Tomorrow (cloud sync):** all persistence flows through `lib/storage.ts`
(`storage.get/set/remove` + `STORAGE_KEYS`). To go multi-device:

1. Create a Supabase project (free tier is fine).
2. Run this migration:

```sql
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text not null,
  avatar_color text not null default '#FF6B2C',
  xp int not null default 0,
  streak int not null default 0,
  last_active_date date,
  daily_goal_xp int not null default 30,
  created_at timestamptz not null default now()
);
create table lesson_progress (
  user_id uuid references auth.users on delete cascade,
  lesson_id text not null,
  score int not null, perfect boolean not null default false,
  xp_earned int not null default 0,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
alter table profiles enable row level security;
alter table lesson_progress enable row level security;
create policy "own profile" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own progress" on lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`,
   swap `lib/storage.ts` internals for `@supabase/supabase-js` calls (same interface),
   and switch auth in `lib/store.tsx` to `supabase.auth`. UI components do not change.

## Honest limitations

- Audio is browser **text-to-speech** (voice quality varies by OS/browser); Safari and
  Firefox handle `es-*` voices differently.
- Speaking-practice feedback is word-overlap against a single expected answer — it is
  practice guidance, **not** a pronunciation score (and it says so in-app).
- Password hashing is salted SHA-256 for demo purposes — real production auth should use
  a managed provider (Supabase Auth) — which is exactly the migration path above.

## Portfolio notes

Built as a real product: typed content layer, unlock gating, XP/streak/achievement engine,
printable certificates, accessible focus-visible states, light/dark themes, semantic HTML,
and a content audit script (`npm run validate`) that keeps 266 activities honest.
