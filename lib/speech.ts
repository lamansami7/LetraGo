// Spanish speech engine built on the browser's built-in APIs.
// Speech synthesis (TTS) is configured for Spanish. Speech recognition uses
// the Web Speech API when available, with an honest text fallback otherwise.

export function speakSpanish(text: string, rate = 0.92): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-MX';
  utter.rate = rate;
  utter.pitch = 1;
  const voices = synth.getVoices();
  const esVoice =
    voices.find((v) => /^es(-|_)/i.test(v.lang) && /mx|mexic/i.test(`${v.lang} ${v.name}`)) ||
    voices.find((v) => /^es(-|_)/i.test(v.lang) && /es/i.test(v.lang)) ||
    voices.find((v) => /^es/i.test(v.lang)) ||
    null;
  if (esVoice) utter.voice = esVoice;
  synth.speak(utter);
}

export function spanishVoiceAvailable(): boolean {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false;
  return window.speechSynthesis.getVoices().some((v) => /^es/i.test(v.lang));
}

interface SpeechRecognitionResultItem { transcript: string; confidence: number }
interface SpeechRecognitionEventLike extends Event {
  results: { [index: number]: { [index: number]: SpeechRecognitionResultItem } };
}
interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: Event) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

function getRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition as new () => SpeechRecognitionLike) ||
    (w.webkitSpeechRecognition as new () => SpeechRecognitionLike) ||
    null;
}

export function speechRecognitionAvailable(): boolean {
  return getRecognitionCtor() !== null;
}

/** Resolves with the recognized Spanish transcript (rejects with a friendly message). */
export function listenSpanish(timeoutMs = 8000): Promise<string> {
  return new Promise((resolve, reject) => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      reject(new Error('Speech recognition is not supported in this browser.'));
      return;
    }
    const rec = new Ctor();
    rec.lang = 'es-ES';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        try { rec.abort(); } catch { /* noop */ }
        reject(new Error('Listening timed out — please try again.'));
      }
    }, timeoutMs);
    rec.onresult = (ev) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(ev.results[0][0].transcript);
    };
    rec.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      reject(new Error('Could not hear you — check microphone permission and try again.'));
    };
    rec.onend = () => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timer);
        reject(new Error('No speech detected — please try again.'));
      }
    };
    try {
      rec.start();
    } catch {
      if (!settled) {
        settled = true;
        window.clearTimeout(timer);
        reject(new Error('Microphone is busy — please try again.'));
      }
    }
  });
}
