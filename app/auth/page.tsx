'use client';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, UserRound, Sparkles, Loader2, Volume2, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useApp } from '@/lib/store';

function AuthForm() {
  const { user, hydrated, signUp, logIn } = useApp();
  const router = useRouter();
  const params = useSearchParams();
  const next = (() => {
    const n = params.get('next') ?? '/dashboard';
    return n.startsWith('/') && !n.startsWith('//') ? n : '/dashboard';
  })();
  const [mode, setMode] = useState<'login' | 'signup'>(params.get('mode') === 'signup' ? 'signup' : 'login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (hydrated && user) router.replace(next);
  }, [hydrated, user, next, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const result = mode === 'signup' ? await signUp(username, email, password) : await logIn(email, password);
    setBusy(false);
    if (!result.ok) { setError(result.error); return; }
    router.replace(next);
  };

  const useDemo = async () => {
    setError('');
    setBusy(true);
    // Try logging in the shared demo account; create it if missing.
    const emailDemo = 'demo@letrago.app';
    const pw = 'demo1234';
    let result = await logIn(emailDemo, pw);
    if (!result.ok) result = await signUp('Demo Learner', emailDemo, pw);
    setBusy(false);
    if (!result.ok) { setError(result.error); return; }
    router.replace(next);
  };

  const strength = password.length >= 10 ? 3 : password.length >= 7 ? 2 : password.length >= 4 ? 1 : 0;

  return (
    <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-navy-950 px-6 py-10 text-cream-100 sm:px-12 lg:min-h-[calc(100vh-4rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-leaf-500/15 blur-3xl" />
        <div className="relative">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-sun">¡Bienvenido!</p>
          <h1 className="mt-3 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">Hola, futuro<br /><span className="text-brand-400">hispanohablante</span>.</h1>
          <p className="mt-4 max-w-sm font-semibold text-cream-200/75">Sign in to keep your streak alive and pick up right where you left off. Leto saved your place.</p>
        </div>
        <div className="relative mt-8 flex items-end justify-center gap-6">
          <img src="/leto.png" alt="Leto the parrot mascot waving at you" className="w-44 select-none rounded-4xl object-cover shadow-card ring-4 ring-sun/30 sm:w-56" />
          <div className="mb-6 hidden rounded-3xl border border-cream-100/10 bg-cream-100/5 p-4 backdrop-blur sm:block">
            <Volume2 size={18} className="text-sun" />
            <p className="mt-2 text-lg font-black leading-tight text-cream-100">“¡Excelente<br />trabajo!”</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-cream-200/50">— Leto, your coach</p>
          </div>
        </div>
        <ul className="relative mt-8 hidden space-y-2 text-sm font-bold text-cream-200/70 lg:block">
          {['XP, streaks and daily goals that actually track your work', 'Certificates when you finish each level', 'Free forever — bring just your ganas'].map((t) => (
            <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-leaf-400" /> {t}</li>
          ))}
        </ul>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-cream-100 px-4 py-10 dark:bg-navy-950">
        <div className="w-full max-w-md">
          <div className="rounded-4xl border border-navy-900/10 bg-white/70 p-6 shadow-card backdrop-blur sm:p-8 dark:border-cream-100/10 dark:bg-navy-900/70">
            {/* Tabs */}
            <div role="tablist" aria-label="Log in or sign up" className="grid grid-cols-2 rounded-2xl bg-navy-900/5 p-1.5 dark:bg-cream-100/5">
              {(['login', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => { setMode(m); setError(''); }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-black transition-all ${
                    mode === m ? 'bg-white text-navy-900 shadow-soft dark:bg-navy-800 dark:text-cream-100' : 'text-navy-700/60 hover:text-navy-900 dark:text-cream-200/50 dark:hover:text-cream-100'
                  }`}
                >
                  {m === 'login' ? 'Log in' : 'Sign up'}
                </button>
              ))}
            </div>

            <h2 className="mt-6 text-2xl font-black text-navy-900 dark:text-cream-100">{mode === 'login' ? 'Welcome back!' : 'Create your account'}</h2>
            <p className="mt-1 text-sm font-semibold text-navy-700/60 dark:text-cream-200/50">{mode === 'login' ? 'Your streak missed you.' : 'Start at zero XP. Leave at full fluency.'}</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              {mode === 'signup' && (
                <div>
                  <label htmlFor="username" className="text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Username</label>
                  <div className="relative mt-1.5">
                    <UserRound size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-700/40 dark:text-cream-200/40" />
                    <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required minLength={2} autoComplete="username" placeholder="DiegoRamírez" className="w-full rounded-2xl border-2 border-navy-900/10 bg-white py-3.5 pl-11 pr-4 font-semibold outline-none transition-colors placeholder:text-navy-700/35 focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100 dark:placeholder:text-cream-200/30" />
                  </div>
                </div>
              )}
              <div>
                <label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Email</label>
                <div className="relative mt-1.5">
                  <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-700/40 dark:text-cream-200/40" />
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com" className="w-full rounded-2xl border-2 border-navy-900/10 bg-white py-3.5 pl-11 pr-4 font-semibold outline-none transition-colors placeholder:text-navy-700/35 focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100 dark:placeholder:text-cream-200/30" />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-navy-700/60 dark:text-cream-200/55">Password</label>
                <div className="relative mt-1.5">
                  <Lock size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-700/40 dark:text-cream-200/40" />
                  <input id="password" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'} className="w-full rounded-2xl border-2 border-navy-900/10 bg-white py-3.5 pl-11 pr-12 font-semibold outline-none transition-colors placeholder:text-navy-700/35 focus:border-brand-500 dark:border-cream-100/10 dark:bg-navy-950/40 dark:text-cream-100 dark:placeholder:text-cream-200/30" />
                  <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? 'Hide password' : 'Show password'} className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-700/45 hover:text-navy-900 dark:text-cream-200/45 dark:hover:text-cream-100">
                    {showPw ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
                {mode === 'signup' && password.length > 0 && (
                  <div className="mt-2 flex items-center gap-2" aria-hidden="true">
                    <div className="flex flex-1 gap-1.5">
                      {[1, 2, 3].map((n) => (
                        <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${strength >= n ? (strength === 1 ? 'bg-brand-500' : strength === 2 ? 'bg-sun' : 'bg-leaf-500') : 'bg-navy-900/10 dark:bg-cream-100/10'}`} />
                      ))}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-navy-700/50 dark:text-cream-200/45">{strength === 1 ? 'Weak' : strength === 2 ? 'Okay' : 'Strong'}</span>
                  </div>
                )}
              </div>

              {error && <p role="alert" className="rounded-2xl border border-brand-600/30 bg-brand-500/10 px-4 py-3 text-sm font-bold text-brand-700 dark:text-brand-300">{error}</p>}

              <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-500 py-4 text-lg font-black text-white shadow-button-brand transition-all hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60 disabled:shadow-none">
                {busy ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {mode === 'login' ? 'Log in' : 'Create account'}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-navy-700/40 dark:text-cream-200/35">
              <span className="h-px flex-1 bg-navy-900/10 dark:bg-cream-100/10" /> or <span className="h-px flex-1 bg-navy-900/10 dark:bg-cream-100/10" />
            </div>
            <button onClick={useDemo} disabled={busy} className="w-full rounded-2xl border-2 border-navy-900/15 py-3.5 font-black text-navy-800 transition-all hover:border-brand-500 hover:text-brand-600 disabled:opacity-60 dark:border-cream-100/20 dark:text-cream-100 dark:hover:border-brand-400 dark:hover:text-brand-300">
              Try the demo account
            </button>
            <p className="mt-4 text-center text-[11px] font-semibold leading-relaxed text-navy-700/50 dark:text-cream-200/40">
              Local demo build — your account and progress are stored safely in this browser. See <Link href="/privacy" className="underline underline-offset-2 hover:text-brand-600">Privacy</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><Loader2 className="animate-spin text-brand-500" size={32} /></div>}>
        <AuthForm />
      </Suspense>
      <Footer />
    </>
  );
}
