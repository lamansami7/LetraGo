'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Map, Dumbbell, Type, Layers, BookA, Headphones,
  ClipboardCheck, BarChart3, UserRound, Settings, LogOut, X,
} from 'lucide-react';
import Logo from './Logo';
import XPDisplay from './XPDisplay';
import StreakDisplay from './StreakDisplay';
import { useApp } from '@/lib/store';

export const APP_NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/learn', label: 'Learn', icon: Map },
  { href: '/practice', label: 'Practice', icon: Dumbbell },
  { href: '/alphabet', label: 'Alphabet', icon: Type },
  { href: '/flashcards', label: 'Flashcards', icon: Layers },
  { href: '/vocabulary', label: 'Vocabulary', icon: BookA },
  { href: '/listening', label: 'Listening', icon: Headphones },
  { href: '/quizzes', label: 'Quizzes & Tests', icon: ClipboardCheck },
  { href: '/progress', label: 'Progress', icon: BarChart3 },
  { href: '/profile', label: 'Profile', icon: UserRound },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { user, progress, logOut } = useApp();

  const isActive = (href: string) =>
    pathname === href || (href !== '/dashboard' && pathname?.startsWith(`${href}/`));

  const content = (
    <aside className="flex h-full w-72 flex-col border-r border-navy-900/10 bg-cream-50 dark:border-cream-100/10 dark:bg-navy-950">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo />
        <button onClick={onClose} className="rounded-xl p-2 text-navy-800 hover:bg-navy-900/5 lg:hidden dark:text-cream-100 dark:hover:bg-cream-100/10" aria-label="Close sidebar">
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label="App navigation">
        {APP_NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            aria-current={isActive(href) ? 'page' : undefined}
            className={`group flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-extrabold transition-all duration-200 ${
              isActive(href)
                ? 'bg-navy-900 text-cream-100 shadow-soft dark:bg-brand-500 dark:text-navy-950'
                : 'text-navy-800 hover:bg-navy-900/5 dark:text-cream-100/85 dark:hover:bg-cream-100/10'
            }`}
          >
            <Icon size={19} strokeWidth={2.2} className={isActive(href) ? '' : 'text-navy-700/60 transition-colors group-hover:text-brand-500 dark:text-cream-200/60'} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="space-y-3 border-t border-navy-900/10 p-4 dark:border-cream-100/10">
        <div className="flex items-center justify-between gap-2">
          <XPDisplay xp={progress.xp} size="sm" />
          <StreakDisplay streak={progress.streak} size="sm" />
        </div>
        {user && (
          <div className="flex items-center gap-3 rounded-2xl bg-navy-900/5 p-3 dark:bg-cream-100/5">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-black text-white"
              style={{ backgroundColor: user.avatarColor }}
              aria-hidden="true"
            >
              {user.username.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black text-navy-900 dark:text-cream-100">{user.username}</p>
              <p className="truncate text-[11px] font-bold text-navy-700/60 dark:text-cream-200/50">{user.email}</p>
            </div>
            <button
              onClick={logOut}
              title="Log out"
              aria-label="Log out"
              className="rounded-xl p-2 text-navy-700/70 transition-colors hover:bg-brand-500/10 hover:text-brand-600 dark:text-cream-200/60 dark:hover:text-brand-300"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop */}
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{content}</div>
      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <div className="absolute inset-y-0 left-0 animate-slide-up">{content}</div>
        </div>
      )}
    </>
  );
}
