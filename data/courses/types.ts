// Course content types. Lesson content lives here, separate from UI components.

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Activity =
  | { type: 'multiple-choice'; question: string; options: string[]; answerIndex: number; explanation: string }
  | { type: 'true-false'; statement: string; answer: boolean; explanation: string }
  | { type: 'fill-blank'; sentence: string; answer: string; options: string[]; explanation: string }
  | { type: 'translate'; direction: 'en-es' | 'es-en'; prompt: string; answer: string; accept?: string[]; explanation: string }
  | { type: 'type-answer'; prompt: string; answer: string; accept?: string[]; hint?: string; explanation: string }
  | { type: 'match'; pairs: { es: string; en: string }[]; explanation: string }
  | { type: 'scramble'; words: string[]; answer: string; explanation: string }
  | { type: 'listen'; text: string; question: string; options: string[]; answerIndex: number; explanation: string }
  | { type: 'flashcard'; cards: { es: string; en: string; example?: string }[] };

export interface Lesson {
  id: string;
  title: string;
  description: string;
  xp: number;          // bonus XP on completion
  icon: string;        // lucide icon key used by the UI
  activities: Activity[];
}

export interface Unit {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Level {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  color: string;       // tailwind-ish accent keyword: 'brand' | 'leaf' | 'sun' | ...
  difficulty: Difficulty;
  units: Unit[];
}

export const ACTIVITY_LABELS: Record<Activity['type'], string> = {
  'multiple-choice': 'Multiple choice',
  'true-false': 'True or false',
  'fill-blank': 'Fill in the blank',
  'translate': 'Translate',
  'type-answer': 'Type the answer',
  'match': 'Match pairs',
  'scramble': 'Build the sentence',
  'listen': 'Listen & answer',
  'flashcard': 'Flashcards',
};
