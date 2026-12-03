import Link from 'next/link';

export default function Logo({ compact = false, href = '/' }: { compact?: boolean; href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 group select-none" aria-label="LetraGo home">
      <svg width="40" height="40" viewBox="0 0 64 64" className="shrink-0 transition-transform duration-300 group-hover:rotate-6" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#16324F" />
        <circle cx="34" cy="38" r="16" fill="#58B368" />
        <circle cx="30" cy="40" r="10.5" fill="#FFC53D" />
        <path d="M26 24c2-7 10-8 13-3l-3 9c-5 2-11 0-13-3z" fill="#101F33" />
        <path d="M31 20c1-5 8-6 10-2l-2 6c-4 1.6-8 .6-10-2z" fill="#FF6B2C" />
        <circle cx="27.5" cy="36" r="2.4" fill="#16324F" />
        <circle cx="36.5" cy="36" r="2.4" fill="#16324F" />
        <circle cx="28.3" cy="35.2" r="0.8" fill="#fff" />
        <circle cx="37.3" cy="35.2" r="0.8" fill="#fff" />
        <path d="M30 42.5c1.5 1.2 3.5 1.2 5 0" stroke="#16324F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-2xl font-black tracking-tight text-navy-900 dark:text-cream-100">
            Letra<span className="text-brand-500">Go</span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-navy-700/70 dark:text-cream-200/60">
            One lesson at a time
          </span>
        </span>
      )}
    </Link>
  );
}
