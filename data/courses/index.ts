import type { Activity, Lesson, Level, Unit } from './types';
import { LEVEL_1 } from './level1';
import { LEVEL_2 } from './level2';
import { LEVEL_3 } from './level3';
import { LEVEL_4 } from './level4';
import { LEVEL_5 } from './level5';

export * from './types';
export const COURSES: Level[] = [LEVEL_1, LEVEL_2, LEVEL_3, LEVEL_4, LEVEL_5];

export const ALL_LESSONS: { lesson: Lesson; level: Level; unit: Unit }[] = COURSES.flatMap((level) =>
  level.units.flatMap((unit) => unit.lessons.map((lesson) => ({ lesson, level, unit }))),
);

export const LESSON_INDEX = new Map(ALL_LESSONS.map((x) => [x.lesson.id, x]));
export const LEVEL_INDEX = new Map(COURSES.map((l) => [l.id, l]));

export function getLesson(id: string) {
  return LESSON_INDEX.get(id);
}

export function levelLessons(level: Level): Lesson[] {
  return level.units.flatMap((u) => u.lessons);
}

export function totalActivityCount(): number {
  return ALL_LESSONS.reduce((sum, x) => sum + x.lesson.activities.length, 0);
}

export function isLevelUnlocked(level: Level, completed: Record<string, unknown>): boolean {
  if (level.number === 1) return true;
  const prev = COURSES.find((l) => l.number === level.number - 1);
  if (!prev) return true;
  return levelLessons(prev).every((l) => completed[l.id]);
}

export function isLessonUnlocked(lessonId: string, completed: Record<string, unknown>): boolean {
  const entry = LESSON_INDEX.get(lessonId);
  if (!entry) return false;
  if (!isLevelUnlocked(entry.level, completed)) return false;
  const flat = levelLessons(entry.level);
  const idx = flat.findIndex((l) => l.id === lessonId);
  if (idx === 0) return true;
  return flat.slice(0, idx).every((l) => completed[l.id]);
}
