'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, LayoutDashboard, Moon, Sun, GraduationCap } from 'lucide-react';
import Logo from './Logo';
import { useApp } from '@/lib/store';

const NAV_LINKS = [
  { href: '/learn', label: 'Learn' },
  { href: '/alphabet', label: 'Alphabet' },
  { href: '/practice', label: 'Practice' },
  { href: '/flashcards', label: 'Flashcards' },
  { href: '/vocabulary', label: 'Dictionary' },
];

export default function Navbar() {
  const { user, hydrated, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-cream-100/85 backdrop-blur-lg dark:border-cream-100/10 dark:bg-navy-950/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-extrabold text-navy-800 transition-colors hover:bg-navy-900/5 hover:text-brand-600 dark:text-cream-100 dark:hover:bg-cream-100/10 dark:hover:text-brand-300"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full p-2.5 text-navy-800 transition-colors hover:bg-navy-900/5 dark:text-cream-100 dark:hover:bg-cream-100/10"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {hydrated && user ? (
            <Link
              href="/dashboard"
              className="hidden items-center gap-2 rounded-2xl bg-navy-900 px-4 py-2.5 text-sm font-black text-cream-100 shadow-button-navy transition-transform hover:-translate-y-0.5 sm:inline-flex dark:bg-brand-500 dark:text-navy-950 dark:shadow-button-brand"
            >
              <LayoutDashboard size={17} /> Dashboard
            </Link>
          ) : (
            <>
              <Link href="/auth" className="hidden rounded-2xl px-4 py-2.5 text-sm font-black text-navy-800 transition-colors hover:bg-navy-900/5 sm:block dark:text-cream-100 dark:hover:bg-cream-100/10">
                Log in
              </Link>
              <Link
                href="/auth?mode=signup"
                className="hidden items-center gap-2 rounded-2xl bg-brand-500 px-4 py-2.5 text-sm font-black text-white shadow-button-brand transition-transform hover:-translate-y-0.5 sm:inline-flex"
              >
                <GraduationCap size={17} /> Get Started
              </Link>
            </>
          )}
          <button
            className="rounded-xl p-2.5 text-navy-900 hover:bg-navy-900/5 lg:hidden dark:text-cream-100 dark:hover:bg-cream-100/10"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-navy-900/10 bg-cream-100 px-4 py-4 lg:hidden dark:border-cream-100/10 dark:bg-navy-950">
          <div className="grid gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-extrabold text-navy-800 hover:bg-navy-900/5 dark:text-cream-100 dark:hover:bg-cream-100/10"
              >
                {l.label}
              </Link>
            ))}
            <div className="my-2 border-t border-navy-900/10 dark:border-cream-100/10" />
            {hydrated && user ? (
              <Link href="/dashboard" onClick={() => setOpen(false)} className="rounded-2xl bg-navy-900 px-4 py-3 text-center font-black text-cream-100 dark:bg-brand-500 dark:text-navy-950">
                Go to Dashboard
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/auth" onClick={() => setOpen(false)} className="rounded-2xl border-2 border-navy-900/15 px-4 py-3 text-center font-black text-navy-800 dark:border-cream-100/20 dark:text-cream-100">
                  Log in
                </Link>
                <Link href="/auth?mode=signup" onClick={() => setOpen(false)} className="rounded-2xl bg-brand-500 px-4 py-3 text-center font-black text-white">
                  Sign up free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
