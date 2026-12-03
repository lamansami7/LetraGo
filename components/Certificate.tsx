import { Award } from 'lucide-react';

export default function Certificate({ username, levelTitle, dateISO }: { username: string; levelTitle: string; dateISO?: string }) {
  const date = dateISO ? new Date(dateISO) : new Date();
  return (
    <div className="certificate-print relative overflow-hidden rounded-3xl border-4 border-double border-sun/70 bg-gradient-to-br from-cream-50 via-cream-100 to-amber-50 p-6 text-center shadow-card dark:from-navy-900 dark:via-navy-950 dark:to-navy-900 sm:p-8">
      <Award className="mx-auto text-sun" size={44} strokeWidth={1.6} aria-hidden="true" />
      <p className="mt-2 text-[10px] font-black uppercase tracking-[0.35em] text-navy-700/60 dark:text-cream-200/50">Certificate of Completion</p>
      <p className="mt-3 text-sm font-semibold text-navy-700/70 dark:text-cream-200/60">This certifies that</p>
      <p className="mt-1 text-3xl font-black text-navy-900 dark:text-cream-100">{username}</p>
      <p className="mt-1 text-sm font-semibold text-navy-700/70 dark:text-cream-200/60">has successfully completed</p>
      <p className="mt-1 text-xl font-black text-brand-600 dark:text-brand-400">{levelTitle}</p>
      <p className="mt-4 text-xs font-bold uppercase tracking-widest text-navy-700/50 dark:text-cream-200/40">
        {date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      <div className="mx-auto mt-3 w-40 border-t-2 border-navy-900/20 pt-1 text-[10px] font-black uppercase tracking-[0.3em] text-navy-700/50 dark:border-cream-100/20 dark:text-cream-200/40">LetraGo · Leto the Parrot</div>
      <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-sun/15" aria-hidden="true" />
      <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-leaf-500/10" aria-hidden="true" />
    </div>
  );
}
