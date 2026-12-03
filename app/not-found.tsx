import Link from 'next/link';
import Logo from '@/components/Logo';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream-100 px-6 text-center dark:bg-navy-950">
      <Logo />
      <img src="/leto-read.png" alt="Leto the parrot looking puzzled at a book" className="mt-8 h-48 w-48 animate-float rounded-full bg-cream-200 object-cover ring-8 ring-sun/30" />
      <p className="mt-6 text-[11px] font-black uppercase tracking-[0.35em] text-brand-600 dark:text-brand-300">Error 404</p>
      <h1 className="mt-1 text-4xl font-black tracking-tight text-navy-900 dark:text-cream-100">¡Ay caramba!</h1>
      <p className="mt-2 max-w-sm font-semibold text-navy-700/75 dark:text-cream-200/65">This page wandered off the learning path. Even Leto can't find it — but we can get you back.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-2xl bg-brand-500 px-6 py-4 font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5">Back home</Link>
        <Link href="/dashboard" className="rounded-2xl border-2 border-navy-900/15 px-6 py-4 font-black text-navy-800 transition-colors hover:bg-navy-900/5 dark:border-cream-100/20 dark:text-cream-100">Go to Dashboard</Link>
      </div>
    </main>
  );
}
