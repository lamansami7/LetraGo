// ─────────────────────────────────────────────────────────────────────────────
// LetraGo storage layer.
// Today it persists everything to localStorage (fully offline-capable).
// Every read/write goes through this module so a Supabase backend can replace
// the internals later without touching the UI. See README → "Backend & Supabase".
// ─────────────────────────────────────────────────────────────────────────────
const PREFIX = 'letrago.';

export const STORAGE_KEYS = {
  users: `${PREFIX}users.v1`,
  session: `${PREFIX}session.v1`,
  progress: `${PREFIX}progress.v1`,
  theme: `${PREFIX}theme`,
} as const;

function canUseDOM() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export const storage = {
  get<T>(key: string, fallback: T): T {
    if (!canUseDOM()) return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    if (!canUseDOM()) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota exceeded — fail silently, app keeps working in memory */
    }
  },
  remove(key: string): void {
    if (!canUseDOM()) return;
    window.localStorage.removeItem(key);
  },
};
