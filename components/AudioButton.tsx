'use client';
import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakSpanish } from '@/lib/speech';

export default function AudioButton({
  text, size = 'md', className = '', label,
}: { text: string; size?: 'sm' | 'md' | 'lg'; className?: string; label?: string }) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  const stop = () => {
    setPlaying(false);
    if (timer.current) window.clearTimeout(timer.current);
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
  };

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const dims = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';
  const icon = size === 'sm' ? 15 : size === 'lg' ? 26 : 20;

  return (
    <button
      type="button"
      onClick={() => {
        if (playing) { stop(); return; }
        speakSpanish(text);
        setPlaying(true);
        if (timer.current) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setPlaying(false), Math.max(1200, text.length * 110));
      }}
      aria-label={label ?? `Play Spanish audio for “${text}”`}
      title={`Listen: ${text}`}
      className={`inline-flex items-center justify-center rounded-full bg-navy-900 text-cream-100 shadow-button-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800 active:translate-y-0.5 active:shadow-none dark:bg-brand-500 dark:text-navy-950 dark:shadow-button-brand ${dims} ${className}`}
    >
      {playing ? (
        <span className="flex items-end gap-[3px]" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-[3px] rounded-full bg-sun animate-pulse" style={{ height: `${8 + i * 6}px`, animationDelay: `${i * 120}ms` }} />
          ))}
        </span>
      ) : (
        <Volume2 size={icon} strokeWidth={2.2} />
      )}
    </button>
  );
}
