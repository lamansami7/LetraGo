// Shared app types (content types live in data/courses/types.ts)
export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  salt: string;
  avatarColor: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  username: string;
  email: string;
  avatarColor: string;
  createdAt: string;
}

export interface LessonRecord {
  score: number;       // percentage 0-100
  correct: number;
  total: number;
  completedAt: string;
  xpEarned: number;
  perfect: boolean;
}

export interface QuizResult {
  id: string;
  levelId: string;
  title: string;
  total: number;
  correct: number;
  xpEarned: number;
  date: string;
}

export interface ProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  activityLog: Record<string, number>; // yyyy-mm-dd -> xp earned that day
  lessonsCompleted: Record<string, LessonRecord>;
  quizResults: QuizResult[];
  achievements: Record<string, string>; // achievement id -> ISO unlock date
  wordsLearned: string[];   // vocabulary ids marked learned
  wordsReview: string[];    // vocabulary ids flagged for review
  myWords: string[];        // dictionary entries saved to personal list
  dailyGoalXP: number;
  perfectLessons: number;
  practiceSessions: number;
  quizzesCompleted: number;
}

export const DEFAULT_PROGRESS: ProgressState = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  activityLog: {},
  lessonsCompleted: {},
  quizResults: [],
  achievements: {},
  wordsLearned: [],
  wordsReview: [],
  myWords: [],
  dailyGoalXP: 30,
  perfectLessons: 0,
  practiceSessions: 0,
  quizzesCompleted: 0,
};
