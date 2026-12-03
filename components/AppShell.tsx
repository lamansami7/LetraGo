'use client';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2, Menu } from 'lucide-react';
import Sidebar from './Sidebar';
import Logo from './Logo';
import XPDisplay from './XPDisplay';
import StreakDisplay from './StreakDisplay';
import UnlockToast from './UnlockToast';
import { useApp } from '@/lib/store';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { hydrated, user, progress } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (hydrated && !user) {
      router.replace(`/auth?next=${encodeURIComponent(pathname ?? '/dashboard')}`);
    }
  }, [hydrated, user, pathname, router]);

  if (!hydrated || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-cream-100 dark:bg-navy-950">
        <Logo />
        <Loader2 className="animate-spin text-brand-500" size={36} aria-label="Loading" />
        <p className="text-sm font-bold text-navy-700/60 dark:text-cream-200/50">Loading your classroom…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-navy-950">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-72">
        {/* Mobile top bar */}
        <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-navy-900/10 bg-cream-100/90 px-4 backdrop-blur-lg lg:hidden dark:border-cream-100/10 dark:bg-navy-950/90">
          <button onClick={() => setSidebarOpen(true)} className="rounded-xl p-2.5 text-navy-800 hover:bg-navy-900/5 dark:text-cream-100 dark:hover:bg-cream-100/10" aria-label="Open navigation">
            <Menu size={22} />
          </button>
          <Logo compact />
          <div className="flex items-center gap-2">
            <XPDisplay xp={progress.xp} size="sm" />
            <StreakDisplay streak={progress.streak} size="sm" />
          </div>
        </div>
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
      <UnlockToast />
    </div>
  );
}
