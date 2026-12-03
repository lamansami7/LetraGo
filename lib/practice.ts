// Generates practice questions from the real lesson & dictionary content.
import { COURSES, levelLessons } from '@/data/courses';
import { SPANISH_ALPHABET } from '@/data/alphabet';
import { VOCABULARY } from '@/data/vocabulary';
import { shuffle } from './utils';
import type { Difficulty } from '@/data/courses';

export type PracticeMode = 'alphabet' | 'vocabulary' | 'grammar' | 'translation' | 'listening' | 'sentence' | 'mixed';

export interface PracticeQuestion {
  id: string;
  kind: 'choice' | 'type';
  prompt: string;
  audioText?: string;
  options?: string[];
  answerIndex?: number;
  answer?: string;
  accept?: string[];
  explanation: string;
  difficulty: Difficulty;
  source: string;
}

let uid = 0;
const nid = (p: string) => `${p}-${uid++}-${Math.random().toString(36).slice(2, 7)}`;

const pick = <T,>(arr: T[], n: number): T[] => shuffle(arr).slice(0, n);
const others = <T,>(arr: T[], exclude: T, n: number): T[] => shuffle(arr.filter((x) => x !== exclude)).slice(0, n);

function alphabetQuestions(difficulty: Difficulty): PracticeQuestion[] {
  const qs: PracticeQuestion[] = [];
  const names = SPANISH_ALPHABET.map((l) => l.name);
  for (const entry of SPANISH_ALPHABET) {
    const opts = shuffle([entry.name, ...others(names, entry.name, 3)]);
    qs.push({
      id: nid('alpha-name'), kind: 'choice',
      prompt: `What is the Spanish NAME of the letter "${entry.letter}"?`,
      options: opts, answerIndex: opts.indexOf(entry.name),
      explanation: `The letter ${entry.letter} is called "${entry.name}" — as in "${entry.example}" (${entry.exampleEn}).`,
      difficulty: 'beginner', source: 'Alphabet',
    });
    const wordOpts = shuffle([entry.example, ...pick(SPANISH_ALPHABET.filter((l) => l.example !== entry.example).map((l) => l.example), 3)]);
    qs.push({
      id: nid('alpha-word'), kind: 'choice',
      prompt: `Which word starts with the letter "${entry.letter}" (${entry.name})?`,
      options: wordOpts, answerIndex: wordOpts.indexOf(entry.example),
      explanation: `${entry.example} (${entry.exampleEn}) starts with ${entry.letter}.`,
      difficulty: 'beginner', source: 'Alphabet',
    });
    const meanOpts = shuffle([entry.exampleEn, ...pick(SPANISH_ALPHABET.filter((l) => l.exampleEn !== entry.exampleEn).map((l) => l.exampleEn), 3)]);
    qs.push({
      id: nid('alpha-meaning'), kind: 'choice',
      prompt: `What does the Spanish word "${entry.example}" mean?`,
      audioText: entry.example,
      options: meanOpts, answerIndex: meanOpts.indexOf(entry.exampleEn),
      explanation: `${entry.example} = ${entry.exampleEn}.`,
      difficulty: 'beginner', source: 'Alphabet',
    });
  }
  return qs; // alphabet is foundational — offered at every difficulty
}

function vocabularyQuestions(difficulty: Difficulty): PracticeQuestion[] {
  const pool = VOCABULARY.filter((w) =>
    difficulty === 'beginner' ? w.difficulty === 'beginner' : difficulty === 'intermediate' ? w.difficulty !== 'advanced' : true);
  const qs: PracticeQuestion[] = [];
  const meanings = VOCABULARY.map((w) => w.en);
  for (const w of pool) {
    const opts = shuffle([w.en, ...others(meanings, w.en, 3)]);
    qs.push({
      id: nid('vocab'), kind: 'choice',
      prompt: `What does "${w.es}" mean?`,
      audioText: w.es,
      options: opts, answerIndex: opts.indexOf(w.en),
      explanation: `${w.es} = ${w.en}. Example: ${w.example} — ${w.exampleEn}`,
      difficulty: w.difficulty, source: 'Vocabulary',
    });
  }
  return qs;
}

function grammarQuestions(difficulty: Difficulty): PracticeQuestion[] {
  const targetLevels = difficulty === 'beginner' ? ['level-1', 'level-2'] : difficulty === 'intermediate' ? ['level-3'] : ['level-3', 'level-5'];
  const qs: PracticeQuestion[] = [];
  for (const level of COURSES.filter((l) => targetLevels.includes(l.id))) {
    for (const lesson of levelLessons(level)) {
      for (const act of lesson.activities) {
        if (act.type === 'multiple-choice') {
          qs.push({
            id: nid('grammar-mc'), kind: 'choice',
            prompt: act.question, options: act.options, answerIndex: act.answerIndex,
            explanation: act.explanation,
            difficulty: level.difficulty, source: lesson.title,
          });
        } else if (act.type === 'fill-blank') {
          qs.push({
            id: nid('grammar-fb'), kind: 'choice',
            prompt: `Fill in the blank: ${act.sentence}`,
            options: act.options, answerIndex: act.options.indexOf(act.answer),
            explanation: act.explanation,
            difficulty: level.difficulty, source: lesson.title,
          });
        } else if (act.type === 'true-false') {
          qs.push({
            id: nid('grammar-tf'), kind: 'choice',
            prompt: `True or false: ${act.statement}`,
            options: ['True', 'False'], answerIndex: act.answer ? 0 : 1,
            explanation: act.explanation,
            difficulty: level.difficulty, source: lesson.title,
          });
        }
      }
    }
  }
  return qs;
}

function translationQuestions(difficulty: Difficulty): PracticeQuestion[] {
  const targetLevels = difficulty === 'beginner' ? ['level-1', 'level-2'] : difficulty === 'intermediate' ? ['level-3', 'level-4'] : ['level-5'];
  const qs: PracticeQuestion[] = [];
  for (const level of COURSES.filter((l) => targetLevels.includes(l.id))) {
    for (const lesson of levelLessons(level)) {
      for (const act of lesson.activities) {
        if (act.type === 'translate') {
          qs.push({
            id: nid('translate'), kind: 'type',
            prompt: act.direction === 'en-es' ? `Translate into Spanish: “${act.prompt}”` : `Translate into English: “${act.prompt}”`,
            answer: act.answer, accept: act.accept,
            explanation: act.explanation,
            difficulty: level.difficulty, source: lesson.title,
          });
        } else if (act.type === 'type-answer') {
          qs.push({
            id: nid('type'), kind: 'type',
            prompt: act.prompt, answer: act.answer, accept: act.accept,
            explanation: act.explanation + (act.hint ? ` Hint: ${act.hint}` : ''),
            difficulty: level.difficulty, source: lesson.title,
          });
        }
      }
    }
  }
  return qs;
}

function listeningQuestions(difficulty: Difficulty): PracticeQuestion[] {
  const qs: PracticeQuestion[] = [];
  const meanings = VOCABULARY.map((w) => w.en);
  const pool = VOCABULARY.filter((w) =>
    difficulty === 'beginner' ? w.difficulty === 'beginner' : difficulty === 'intermediate' ? w.difficulty !== 'advanced' : true);
  for (const w of pool.slice(0, 120)) {
    const opts = shuffle([w.en, ...others(meanings, w.en, 3)]);
    qs.push({
      id: nid('listen'), kind: 'choice',
      prompt: 'Listen and choose the correct meaning:',
      audioText: w.es,
      options: opts, answerIndex: opts.indexOf(w.en),
      explanation: `You heard “${w.es}” = ${w.en}.`,
      difficulty: w.difficulty, source: 'Listening',
    });
  }
  for (const level of COURSES) {
    for (const lesson of levelLessons(level)) {
      for (const act of lesson.activities) {
        if (act.type === 'listen') {
          qs.push({
            id: nid('listen-ls'), kind: 'choice',
            prompt: act.question, audioText: act.text,
            options: act.options, answerIndex: act.answerIndex,
            explanation: act.explanation,
            difficulty: level.difficulty, source: lesson.title,
          });
        }
      }
    }
  }
  return qs;
}

function sentenceQuestions(difficulty: Difficulty): PracticeQuestion[] {
  const targetLevels = difficulty === 'beginner' ? ['level-2'] : difficulty === 'intermediate' ? ['level-3', 'level-4'] : ['level-4', 'level-5'];
  const qs: PracticeQuestion[] = [];
  for (const level of COURSES.filter((l) => targetLevels.includes(l.id))) {
    for (const lesson of levelLessons(level)) {
      for (const act of lesson.activities) {
        if (act.type === 'scramble') {
          qs.push({
            id: nid('sentence'), kind: 'type',
            prompt: `Arrange these words into a correct sentence: ${act.words.join(' · ')}`,
            answer: act.answer, accept: [act.answer],
            explanation: act.explanation,
            difficulty: level.difficulty, source: lesson.title,
          });
        }
      }
    }
  }
  return qs;
}

export function buildPracticePool(mode: PracticeMode, difficulty: Difficulty): PracticeQuestion[] {
  uid = 0;
  switch (mode) {
    case 'alphabet': return shuffle(alphabetQuestions(difficulty));
    case 'vocabulary': return shuffle(vocabularyQuestions(difficulty));
    case 'grammar': return shuffle(grammarQuestions(difficulty));
    case 'translation': return shuffle(translationQuestions(difficulty));
    case 'listening': return shuffle(listeningQuestions(difficulty));
    case 'sentence': return shuffle(sentenceQuestions(difficulty));
    case 'mixed': {
      const all = [
        ...vocabularyQuestions(difficulty),
        ...grammarQuestions(difficulty),
        ...translationQuestions(difficulty),
        ...listeningQuestions(difficulty),
        ...sentenceQuestions(difficulty),
        ...(difficulty === 'beginner' ? alphabetQuestions(difficulty) : []),
      ];
      return shuffle(all);
    }
  }
}

export const PRACTICE_MODES: { id: PracticeMode; title: string; description: string; icon: string; tint: string }[] = [
  { id: 'alphabet', title: 'Alphabet Practice', description: 'Letter names, sounds, example words and meanings.', icon: 'Type', tint: 'brand' },
  { id: 'vocabulary', title: 'Vocabulary Practice', description: 'Meanings of the most useful Spanish words.', icon: 'BookA', tint: 'leaf' },
  { id: 'grammar', title: 'Grammar Practice', description: 'Articles, adjectives, verbs, ser vs. estar and more.', icon: 'PenLine', tint: 'sun' },
  { id: 'translation', title: 'Translation Practice', description: 'Translate real sentences both directions, from lessons.', icon: 'Languages', tint: 'navy' },
  { id: 'listening', title: 'Listening Practice', description: 'Listen to native-style Spanish audio and pick the meaning.', icon: 'Headphones', tint: 'brand' },
  { id: 'sentence', title: 'Sentence Building', description: 'Rearrange scrambled words into correct Spanish sentences.', icon: 'Blocks', tint: 'leaf' },
  { id: 'mixed', title: 'Mixed Review', description: 'A balanced workout drawn from everything you have learned.', icon: 'Shuffle', tint: 'sun' },
];
