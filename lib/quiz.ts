// Builds quizzes from real lesson content (unit quizzes & level tests).
import { COURSES, levelLessons } from '@/data/courses';
import { shuffle } from './utils';

export interface QuizQuestion {
  id: string;
  prompt: string;
  audioText?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface QuizDef {
  id: string;
  levelId: string;
  title: string;
  subtitle: string;
  questionCount: number;
  xpPerQuestion: number;
  isTest: boolean;
}

export const QUIZZES: QuizDef[] = COURSES.flatMap((level) => {
  const units = level.units.map((unit) => ({
    id: `quiz-${unit.id}`,
    levelId: level.id,
    title: `${level.title} — ${unit.title}`,
    subtitle: `Unit quiz · ${unit.title}`,
    questionCount: 8,
    xpPerQuestion: 10,
    isTest: false,
  }));
  const lessons = levelLessons(level);
  const test: QuizDef = {
    id: `test-${level.id}`,
    levelId: level.id,
    title: `${level.title} — Final Assessment`,
    subtitle: `Level test · ${lessons.length} lessons covered`,
    questionCount: Math.min(20, Math.max(12, lessons.length * 2)),
    xpPerQuestion: 15,
    isTest: true,
  };
  return [...units, test];
});

export function buildQuizQuestions(quizId: string): QuizQuestion[] {
  const quiz = QUIZZES.find((q) => q.id === quizId);
  if (!quiz) return [];
  const level = COURSES.find((l) => l.id === quiz.levelId);
  if (!level) return [];
  const isTest = quiz.isTest;
  const unitId = quizId.replace('quiz-', '');
  const lessons = levelLessons(level).filter((l) => isTest || level.units.find((u) => u.id === unitId)?.lessons.some((x) => x.id === l.id));

  const pool: QuizQuestion[] = [];
  for (const lesson of lessons) {
    for (const act of lesson.activities) {
      if (act.type === 'multiple-choice') {
        pool.push({ id: `${lesson.id}-mc-${pool.length}`, prompt: act.question, options: act.options, answerIndex: act.answerIndex, explanation: act.explanation });
      } else if (act.type === 'true-false') {
        pool.push({ id: `${lesson.id}-tf-${pool.length}`, prompt: `True or false: ${act.statement}`, options: ['True', 'False'], answerIndex: act.answer ? 0 : 1, explanation: act.explanation });
      } else if (act.type === 'fill-blank') {
        const idx = act.options.indexOf(act.answer);
        if (idx >= 0) pool.push({ id: `${lesson.id}-fb-${pool.length}`, prompt: `Fill in the blank: ${act.sentence}`, options: act.options, answerIndex: idx, explanation: act.explanation });
      } else if (act.type === 'listen') {
        pool.push({ id: `${lesson.id}-li-${pool.length}`, prompt: act.question, audioText: act.text, options: act.options, answerIndex: act.answerIndex, explanation: act.explanation });
      }
    }
  }
  return shuffle(pool).slice(0, quiz.questionCount);
}
