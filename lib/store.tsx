'use client';
// LetraGo global app store: auth + XP + streaks + achievements + progress.
// Persists to localStorage via the storage adapter (Supabase-ready, see README).
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ACHIEVEMENTS, type Achievement, type StatsSnapshot } from '@/data/achievements';
import { ALL_LESSONS, COURSES, levelLessons } from '@/data/courses';
import { storage, STORAGE_KEYS } from './storage';
import { DEFAULT_PROGRESS, type ProgressState, type QuizResult, type User, type PublicUser } from './types';
import { dateKeyOffset, todayKey } from './utils';

type AuthResult = { ok: true } | { ok: false; error: string };
export type ThemeChoice = 'light' | 'dark';

interface CompleteLessonInput { correct: number; total: number; xpEarned: number }
interface QuizInput { levelId: string; title: string; correct: number; total: number; xpEarned: number }

interface AppContextValue {
  hydrated: boolean;
  user: PublicUser | null;
  signUp: (username: string, email: string, password: string) => Promise<AuthResult>;
  logIn: (email: string, password: string) => Promise<AuthResult>;
  logOut: () => void;
  updateProfile: (patch: Partial<Pick<PublicUser, 'username' | 'avatarColor'>>) => void;
  deleteAccount: () => void;
  progress: ProgressState;
  addXP: (amount: number) => void;
  completeLesson: (lessonId: string, input: CompleteLessonInput) => void;
  recordQuiz: (input: QuizInput) => void;
  completePracticeSession: (xpEarned: number) => void;
  toggleWordLearned: (id: string) => void;
  toggleWordReview: (id: string) => void;
  toggleMyWord: (id: string) => void;
  setDailyGoal: (xp: number) => void;
  resetProgress: () => void;
  pendingUnlocks: Achievement[];
  clearPendingUnlocks: () => void;
  theme: ThemeChoice;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function toPublic(u: User): PublicUser {
  return { id: u.id, username: u.username, email: u.email, avatarColor: u.avatarColor, createdAt: u.createdAt };
}

function randomSalt(): string {
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback (non-secure contexts): simple FNV-style hash — demo only.
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) { h ^= input.charCodeAt(i); h = Math.imul(h, 16777619); }
  return `fnv-${(h >>> 0).toString(16)}`;
}

const LESSON_IDS_BY_LEVEL = new Map(COURSES.map((l) => [l.id, levelLessons(l).map((x) => x.id)]));

export function buildStats(p: ProgressState): StatsSnapshot {
  const completed = Object.keys(p.lessonsCompleted);
  const has = (ids: string[]) => ids.every((id) => p.lessonsCompleted[id]);
  return {
    xp: p.xp,
    streak: p.streak,
    lessonsCompleted: completed.length,
    quizzesCompleted: p.quizzesCompleted,
    wordsLearned: p.wordsLearned.length,
    alphabetCompleted: has(['alphabet-27', 'vowels', 'pronunciation', 'accents-enie']),
    level1Complete: has(LESSON_IDS_BY_LEVEL.get('level-1') ?? []),
    level2Complete: has(LESSON_IDS_BY_LEVEL.get('level-2') ?? []),
    perfectLessons: p.perfectLessons,
    practiceSessions: p.practiceSessions,
    completedIds: completed,
  };
}

function withStreak(p: ProgressState, xpAmount: number): ProgressState {
  const t = todayKey();
  let streak = p.streak;
  if (p.lastActiveDate === t) {
    /* already counted today */
  } else if (p.lastActiveDate === dateKeyOffset(-1)) {
    streak = p.streak + 1;
  } else {
    streak = 1;
  }
  const activityLog = { ...p.activityLog, [t]: (p.activityLog[t] ?? 0) + xpAmount };
  return { ...p, streak, lastActiveDate: t, activityLog };
}

const AVATAR_COLORS = ['#FF6B2C', '#58B368', '#FFC53D', '#24466B', '#E15A97', '#7C5CFC'];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  const [theme, setTheme] = useState<ThemeChoice>('light');
  const [pendingUnlocks, setPendingUnlocks] = useState<Achievement[]>([]);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    const users = storage.get<User[]>(STORAGE_KEYS.users, []);
    const sessionId = storage.get<string | null>(STORAGE_KEYS.session, null);
    const found = users.find((u) => u.id === sessionId);
    setUser(found ? toPublic(found) : null);
    if (found) setProgress(storage.get<ProgressState>(STORAGE_KEYS.progress, DEFAULT_PROGRESS));
    const storedTheme = storage.get<ThemeChoice | null>(STORAGE_KEYS.theme, null);
    const initial: ThemeChoice =
      storedTheme ??
      (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
    setHydrated(true);
  }, []);

  const persistProgress = useCallback((p: ProgressState) => {
    storage.set(STORAGE_KEYS.progress, p);
  }, []);

  /** Applies a progress transformation, awards XP with streak handling, and unlocks achievements. */
  const applyProgress = useCallback((transform: (p: ProgressState) => ProgressState) => {
    const current = progressRef.current;
    let next = transform(current);
    // Achievement check
    const stats = buildStats(next);
    const unlocked: Achievement[] = [];
    const achievements = { ...next.achievements };
    for (const a of ACHIEVEMENTS) {
      if (!achievements[a.id] && a.predicate(stats)) {
        achievements[a.id] = new Date().toISOString();
        unlocked.push(a);
      }
    }
    next = { ...next, achievements };
    progressRef.current = next;
    setProgress(next);
    persistProgress(next);
    if (unlocked.length > 0) setPendingUnlocks((prev) => [...prev, ...unlocked]);
    return unlocked;
  }, [persistProgress]);

  const addXP = useCallback((amount: number) => {
    if (amount <= 0) return;
    applyProgress((p) => ({ ...withStreak(p, amount), xp: p.xp + amount }));
  }, [applyProgress]);

  const completeLesson = useCallback((lessonId: string, input: CompleteLessonInput) => {
    applyProgress((p) => {
      const perfect = input.total > 0 && input.correct === input.total;
      const prev = p.lessonsCompleted[lessonId];
      const record = {
        score: input.total > 0 ? Math.round((input.correct / input.total) * 100) : 0,
        correct: input.correct,
        total: input.total,
        completedAt: new Date().toISOString(),
        xpEarned: input.xpEarned,
        perfect,
      };
      let next = withStreak(p, input.xpEarned);
      next = {
        ...next,
        xp: next.xp + input.xpEarned,
        lessonsCompleted: { ...next.lessonsCompleted, [lessonId]: record },
        perfectLessons: next.perfectLessons + (perfect && !prev?.perfect ? 1 : 0),
      };
      return next;
    });
  }, [applyProgress]);

  const recordQuiz = useCallback((input: QuizInput) => {
    applyProgress((p) => {
      const xpEarned = input.xpEarned;
      const result: QuizResult = {
        id: `quiz-${Date.now()}`,
        levelId: input.levelId,
        title: input.title,
        total: input.total,
        correct: input.correct,
        xpEarned,
        date: new Date().toISOString(),
      };
      const next = withStreak(p, xpEarned);
      return {
        ...next,
        xp: next.xp + xpEarned,
        quizResults: [result, ...next.quizResults].slice(0, 50),
        quizzesCompleted: next.quizzesCompleted + 1,
      };
    });
  }, [applyProgress]);

  const completePracticeSession = useCallback((xpEarned: number) => {
    applyProgress((p) => {
      const next = withStreak(p, xpEarned);
      return { ...next, xp: next.xp + xpEarned, practiceSessions: next.practiceSessions + 1 };
    });
  }, [applyProgress]);

  const toggleWordLearned = useCallback((id: string) => {
    applyProgress((p) => {
      const has = p.wordsLearned.includes(id);
      const wordsLearned = has ? p.wordsLearned.filter((w) => w !== id) : [...p.wordsLearned, id];
      let next = { ...p, wordsLearned };
      if (!has) {
        next = withStreak(next, 5);
        next = { ...next, xp: next.xp + 5 };
      }
      return next;
    });
  }, [applyProgress]);

  const toggleWordReview = useCallback((id: string) => {
    applyProgress((p) => ({
      ...p,
      wordsReview: p.wordsReview.includes(id) ? p.wordsReview.filter((w) => w !== id) : [...p.wordsReview, id],
    }));
  }, [applyProgress]);

  const toggleMyWord = useCallback((id: string) => {
    applyProgress((p) => ({
      ...p,
      myWords: p.myWords.includes(id) ? p.myWords.filter((w) => w !== id) : [...p.myWords, id],
    }));
  }, [applyProgress]);

  const setDailyGoal = useCallback((xp: number) => {
    applyProgress((p) => ({ ...p, dailyGoalXP: Math.max(10, Math.min(200, Math.round(xp))) }));
  }, [applyProgress]);

  const resetProgress = useCallback(() => {
    const fresh = { ...DEFAULT_PROGRESS };
    progressRef.current = fresh;
    setProgress(fresh);
    persistProgress(fresh);
  }, [persistProgress]);

  const signUp = useCallback(async (username: string, email: string, password: string): Promise<AuthResult> => {
    const cleanUser = username.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanUser.length < 2) return { ok: false, error: 'Username must be at least 2 characters.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: 'Please enter a valid email address.' };
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    const users = storage.get<User[]>(STORAGE_KEYS.users, []);
    if (users.some((u) => u.email === cleanEmail)) return { ok: false, error: 'An account with that email already exists. Try logging in.' };
    const salt = randomSalt();
    const passwordHash = await hashPassword(password, salt);
    const newUser: User = {
      id: `u-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      username: cleanUser,
      email: cleanEmail,
      passwordHash,
      salt,
      avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      createdAt: new Date().toISOString(),
    };
    const next = [...users, newUser];
    storage.set(STORAGE_KEYS.users, next);
    storage.set(STORAGE_KEYS.session, newUser.id);
    setUser(toPublic(newUser));
    const fresh = { ...DEFAULT_PROGRESS };
    progressRef.current = fresh;
    setProgress(fresh);
    persistProgress(fresh);
    return { ok: true };
  }, [persistProgress]);

  const logIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase();
    const users = storage.get<User[]>(STORAGE_KEYS.users, []);
    const found = users.find((u) => u.email === cleanEmail);
    if (!found) return { ok: false, error: 'No account found with that email.' };
    const hash = await hashPassword(password, found.salt);
    if (hash !== found.passwordHash) return { ok: false, error: 'Incorrect password. Please try again.' };
    storage.set(STORAGE_KEYS.session, found.id);
    setUser(toPublic(found));
    setProgress(storage.get<ProgressState>(STORAGE_KEYS.progress, DEFAULT_PROGRESS));
    return { ok: true };
  }, []);

  const logOut = useCallback(() => {
    storage.remove(STORAGE_KEYS.session);
    setUser(null);
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const updateProfile = useCallback((patch: Partial<Pick<PublicUser, 'username' | 'avatarColor'>>) => {
    setUser((u) => {
      if (!u) return u;
      const users = storage.get<User[]>(STORAGE_KEYS.users, []);
      const idx = users.findIndex((x) => x.id === u.id);
      if (idx >= 0) {
        users[idx] = { ...users[idx], ...patch };
        storage.set(STORAGE_KEYS.users, users);
      }
      return { ...u, ...patch };
    });
  }, []);

  const deleteAccount = useCallback(() => {
    setUser((u) => {
      if (u) {
        const users = storage.get<User[]>(STORAGE_KEYS.users, []);
        storage.set(STORAGE_KEYS.users, users.filter((x) => x.id !== u.id));
      }
      storage.remove(STORAGE_KEYS.session);
      storage.remove(STORAGE_KEYS.progress);
      return null;
    });
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next: ThemeChoice = t === 'dark' ? 'light' : 'dark';
      storage.set(STORAGE_KEYS.theme, next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  }, []);

  const clearPendingUnlocks = useCallback(() => setPendingUnlocks([]), []);

  const value = useMemo<AppContextValue>(() => ({
    hydrated, user, signUp, logIn, logOut, updateProfile, deleteAccount,
    progress, addXP, completeLesson, recordQuiz, completePracticeSession,
    toggleWordLearned, toggleWordReview, toggleMyWord, setDailyGoal, resetProgress,
    pendingUnlocks, clearPendingUnlocks, theme, toggleTheme,
  }), [hydrated, user, signUp, logIn, logOut, updateProfile, deleteAccount,
    progress, addXP, completeLesson, recordQuiz, completePracticeSession,
    toggleWordLearned, toggleWordReview, toggleMyWord, setDailyGoal, resetProgress,
    pendingUnlocks, clearPendingUnlocks, theme, toggleTheme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
