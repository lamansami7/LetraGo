// Achievement definitions. Predicates read a Stats snapshot produced by the store.
export interface StatsSnapshot {
  xp: number;
  streak: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
  wordsLearned: number;
  alphabetCompleted: boolean;
  level1Complete: boolean;
  level2Complete: boolean;
  perfectLessons: number;
  practiceSessions: number;
  completedIds: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;      // lucide icon key
  color: string;
  predicate: (s: StatsSnapshot) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-lesson', title: 'First Lesson', description: 'Complete your first lesson', icon: 'Footprints', color: 'brand', predicate: (s) => s.lessonsCompleted >= 1 },
  { id: 'alphabet-master', title: 'Alphabet Master', description: 'Complete every alphabet & sounds lesson', icon: 'Type', color: 'leaf', predicate: (s) => s.alphabetCompleted },
  { id: '50-words', title: '50 Words Learned', description: 'Mark 50 vocabulary words as learned', icon: 'BookOpenCheck', color: 'sun', predicate: (s) => s.wordsLearned >= 50 },
  { id: '5-day-streak', title: '5-Day Streak', description: 'Reach a 5-day learning streak', icon: 'Flame', color: 'brand', predicate: (s) => s.streak >= 5 },
  { id: 'first-quiz', title: 'First Quiz Completed', description: 'Finish a quiz in the Quiz Center', icon: 'ClipboardCheck', color: 'leaf', predicate: (s) => s.quizzesCompleted >= 1 },
  { id: 'grammar-beginner', title: 'Grammar Beginner', description: 'Complete Ser vs. Estar and the verb lessons', icon: 'PenLine', color: 'navy', predicate: (s) => s.level1Complete },
  { id: 'xp-100', title: 'Century Club', description: 'Earn 100 XP', icon: 'Zap', color: 'sun', predicate: (s) => s.xp >= 100 },
  { id: 'xp-500', title: 'XP Machine', description: 'Earn 500 XP', icon: 'Rocket', color: 'brand', predicate: (s) => s.xp >= 500 },
  { id: 'xp-1000', title: 'Four-Figure Fluent', description: 'Earn 1,000 XP', icon: 'Crown', color: 'sun', predicate: (s) => s.xp >= 1000 },
  { id: 'perfect-lesson', title: 'Perfect Score', description: 'Finish a lesson with 100% accuracy', icon: 'Star', color: 'leaf', predicate: (s) => s.perfectLessons >= 1 },
  { id: 'level-1', title: 'Foundation Builder', description: 'Complete all of Level 1', icon: 'Mountain', color: 'brand', predicate: (s) => s.level1Complete },
  { id: 'level-2', title: 'Beginner Breakthrough', description: 'Complete all of Level 2', icon: 'Rocket', color: 'leaf', predicate: (s) => s.level2Complete },
  { id: 'streak-30', title: 'Unstoppable', description: 'Reach a 30-day learning streak', icon: 'Sun', color: 'sun', predicate: (s) => s.streak >= 30 },
  { id: 'practice-10', title: 'Practice Makes Perfect', description: 'Finish 10 practice sessions', icon: 'Dumbbell', color: 'navy', predicate: (s) => s.practiceSessions >= 10 },
];
