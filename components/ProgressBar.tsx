'use client';
export default function ProgressBar({
  value, max = 100, color = 'bg-leaf-500', showLabel = false, className = '', height = 'h-3',
}: { value: number; max?: number; color?: string; showLabel?: boolean; className?: string; height?: string }) {
  const pct = Math.max(0, Math.min(100, max > 0 ? (value / max) * 100 : 0));
  return (
    <div className={className} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress">
      <div className={`w-full overflow-hidden rounded-full bg-navy-900/10 dark:bg-cream-100/10 ${height}`}>
        <div
          className={`${height} rounded-full ${color} shimmer-bar animate-shimmer bg-[length:200%_100%] transition-[width] duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1.5 text-right text-xs font-extrabold uppercase tracking-wide text-navy-700/70 dark:text-cream-200/60">
          {Math.round(pct)}%
        </div>
      )}
    </div>
  );
}
