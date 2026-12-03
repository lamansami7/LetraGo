'use client';
import { useState } from 'react';
import { Settings, Sun, Moon, Flame, Trash2, AlertTriangle, X, Database, Cloud } from 'lucide-react';
import AppShell from '@/components/AppShell';
import { useApp } from '@/lib/store';

const GOAL_OPTIONS = [10, 20, 30, 50];

export default function SettingsPage() {
  const { theme, toggleTheme, progress, setDailyGoal, resetProgress, deleteAccount, user } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <AppShell>
      <p className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">Settings</p>
      <h1 className="mt-1 flex items-center gap-3 text-3xl font-black tracking-tight text-navy-900 sm:text-4xl dark:text-cream-100"><Settings size={36} strokeWidth={1.8} className="text-navy-700/70 dark:text-cream-200/60" /> Tune your classroom</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Appearance */}
        <section className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
          <h2 className="font-black text-navy-900 dark:text-cream-100">Appearance</h2>
          <p className="mt-1 text-xs font-semibold text-navy-700/60 dark:text-cream-200/55">Warm cream by day, deep navy by night. Your choice is remembered on this device.</p>
          <button onClick={toggleTheme} role="switch" aria-checked={theme === 'dark'} className="mt-4 flex w-full items-center justify-between rounded-3xl border-2 border-navy-900/10 bg-white p-4 transition-colors hover:border-brand-400 dark:border-cream-100/10 dark:bg-navy-950/40">
            <span className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun/25 text-amber-700 dark:bg-navy-800 dark:text-sun">{theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}</span>
              <span className="text-left"><span className="block font-black text-navy-900 dark:text-cream-100">{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span><span className="block text-xs font-semibold text-navy-700/55 dark:text-cream-200/50">Tap to switch to {theme === 'dark' ? 'light' : 'dark'}</span></span>
            </span>
            <span className={`relative h-8 w-14 rounded-full transition-colors ${theme === 'dark' ? 'bg-brand-500' : 'bg-navy-900/15'}`}>
              <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${theme === 'dark' ? 'left-7' : 'left-1'}`} />
            </span>
          </button>
        </section>

        {/* Daily goal */}
        <section className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
          <h2 className="flex items-center gap-2 font-black text-navy-900 dark:text-cream-100"><Flame size={19} className="text-brand-500" fill="currentColor" /> Daily XP goal</h2>
          <p className="mt-1 text-xs font-semibold text-navy-700/60 dark:text-cream-200/55">Small and steady wins. Pick a target you can hit every single day.</p>
          <div className="mt-4 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Daily XP goal">
            {GOAL_OPTIONS.map((xp) => (
              <button key={xp} role="radio" aria-checked={progress.dailyGoalXP === xp} onClick={() => setDailyGoal(xp)} className={`rounded-2xl border-2 py-4 font-black transition-all ${progress.dailyGoalXP === xp ? 'border-brand-500 bg-brand-500/15 text-brand-700 dark:text-brand-300' : 'border-navy-900/12 text-navy-700/70 hover:border-navy-900/30 dark:border-cream-100/15 dark:text-cream-200/65'}`}>
                <span className="block text-2xl">{xp}</span>
                <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-75">XP / day</span>
              </button>
            ))}
          </div>
        </section>

        {/* Storage & backend */}
        <section className="rounded-4xl border border-navy-900/10 bg-cream-50 p-6 shadow-soft dark:border-cream-100/10 dark:bg-navy-900">
          <h2 className="flex items-center gap-2 font-black text-navy-900 dark:text-cream-100"><Database size={19} className="text-navy-800 dark:text-cream-100" /> Where your data lives</h2>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-navy-700/60 dark:text-cream-200/55">This build is configured for <span className="font-black text-navy-900 dark:text-cream-100">local mode</span>: your account, XP, streak, and progress are stored in this browser via localStorage. Nothing leaves your device.</p>
          <div className="mt-4 rounded-2xl bg-navy-900/[0.04] p-4 text-xs font-semibold leading-relaxed text-navy-800 dark:bg-cream-100/5 dark:text-cream-100/80">
            <p className="flex items-center gap-2 font-black uppercase tracking-widest text-navy-700/55 dark:text-cream-200/50"><Cloud size={13} /> Backend-ready</p>
            <p className="mt-1.5">Every read/write already flows through <code className="rounded bg-navy-900/8 px-1.5 py-0.5 font-mono text-[11px] dark:bg-cream-100/10">lib/storage.ts</code>. To sync accounts and progress across devices, plug in Supabase: create a project, run the <code className="rounded bg-navy-900/8 px-1.5 py-0.5 font-mono text-[11px] dark:bg-cream-100/10">profiles + lesson_progress</code> tables, and point the adapter at it — the UI won't change. See README → “Backend &amp; Supabase”.</p>
          </div>
        </section>

        {/* Danger zone */}
        <section className="rounded-4xl border border-brand-600/25 bg-brand-500/5 p-6 shadow-soft dark:border-brand-500/25">
          <h2 className="flex items-center gap-2 font-black text-brand-700 dark:text-brand-300"><AlertTriangle size={19} /> Danger zone</h2>
          <p className="mt-1 text-xs font-semibold text-brand-800/80 dark:text-brand-300/85">These actions cannot be undone. Take a breath, then proceed.</p>
          <div className="mt-4 space-y-3">
            <button onClick={() => setConfirmReset(true)} className="flex w-full items-center justify-between rounded-2xl border-2 border-brand-600/25 bg-white px-5 py-4 text-left transition-colors hover:border-brand-600/50 dark:bg-navy-950/40">
              <span><span className="block text-sm font-black text-navy-900 dark:text-cream-100">Reset learning progress</span><span className="block text-[11px] font-semibold text-navy-700/55 dark:text-cream-200/50">Keep your account · wipe XP, streaks, lessons, badges</span></span>
              <Trash2 size={18} className="shrink-0 text-brand-600" />
            </button>
            <button onClick={() => setConfirmDelete(true)} className="flex w-full items-center justify-between rounded-2xl border-2 border-brand-600 bg-brand-600 px-5 py-4 text-left text-white transition-colors hover:bg-brand-700">
              <span><span className="block text-sm font-black">Delete account</span><span className="block text-[11px] font-semibold opacity-80">Remove the account and all local progress forever</span></span>
              <Trash2 size={18} className="shrink-0" />
            </button>
          </div>
        </section>
      </div>

      {/* Confirm modals */}
      {(confirmReset || confirmDelete) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => { setConfirmReset(false); setConfirmDelete(false); }} />
          <div className="relative w-full max-w-sm rounded-4xl bg-cream-50 p-6 text-center shadow-card dark:bg-navy-900">
            <button onClick={() => { setConfirmReset(false); setConfirmDelete(false); }} className="absolute right-4 top-4 rounded-lg p-1.5 text-navy-700/60 hover:bg-navy-900/5 dark:text-cream-200/60" aria-label="Close"><X size={18} /></button>
            <AlertTriangle size={40} className="mx-auto text-brand-600" />
            <h3 className="mt-3 text-xl font-black text-navy-900 dark:text-cream-100">{confirmDelete ? 'Delete your account?' : 'Reset all progress?'}</h3>
            <p className="mt-1 text-sm font-semibold text-navy-700/70 dark:text-cream-200/60">{confirmDelete ? `“${user?.username}” and all XP, streaks, lessons and badges will be erased from this browser.` : 'XP, streaks, lessons, achievements and quiz history return to zero. Your account stays.'}</p>
            <div className="mt-5 grid gap-2">
              <button onClick={() => { confirmDelete ? deleteAccount() : resetProgress(); setConfirmReset(false); setConfirmDelete(false); }} className="rounded-2xl bg-brand-600 px-5 py-3.5 font-black text-white hover:bg-brand-700">Yes, {confirmDelete ? 'delete everything' : 'reset my progress'}</button>
              <button onClick={() => { setConfirmReset(false); setConfirmDelete(false); }} className="rounded-2xl border-2 border-navy-900/15 px-5 py-3.5 font-black text-navy-800 dark:border-cream-100/20 dark:text-cream-100">Keep my data</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
