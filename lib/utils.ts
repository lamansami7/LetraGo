export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function dateKeyOffset(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return todayKey(d);
}

export function formatLongDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** Case/accent-insensitive normalization for answer checking (Spanish accents optional). */
export function normalizeSpanish(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:"«»()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function checkAnswer(input: string, answer: string, accept?: string[]): boolean {
  const n = normalizeSpanish(input);
  if (n === normalizeSpanish(answer)) return true;
  return (accept ?? []).some((a) => normalizeSpanish(a) === n);
}

/** Word-overlap similarity 0..1 for speech recognition comparison. */
export function wordOverlap(a: string, b: string): number {
  const wa = normalizeSpanish(a).split(' ').filter(Boolean);
  const wb = new Set(normalizeSpanish(b).split(' ').filter(Boolean));
  if (wa.length === 0 || wb.size === 0) return 0;
  const hits = wa.filter((w) => wb.has(w)).length;
  return Math.round((hits / Math.max(wa.length, wb.size)) * 100) / 100;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function xpForLevel(completedLessons: number): string {
  if (completedLessons >= 36) return '5 — Intermediate';
  if (completedLessons >= 26) return '4 — Everyday';
  if (completedLessons >= 17) return '3 — Builder';
  if (completedLessons >= 11) return '2 — Beginner';
  return '1 — Foundations';
}
