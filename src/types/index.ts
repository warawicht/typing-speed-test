export interface TestResult {
  id: string;
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  timeSeconds: number;
  timestamp: Date;
  difficulty: DifficultyLevel;
  language: string;
  textId?: string;
}

export interface TestText {
  id: string;
  content: string;
  difficulty: DifficultyLevel;
  language: string;
  source?: string;
  wordCount: number;
}

export interface GameState {
  isStarted: boolean;
  isFinished: boolean;
  startTime: number | null;
  endTime: number | null;
  currentIndex: number;
  userInput: string;
  errors: Set<number>;
  corrections: Set<number>;
}

export interface UserStats {
  averageWPM: number;
  averageAccuracy: number;
  testsCompleted: number;
  totalTimeSpent: number;
  bestWPM: number;
  recentResults: TestResult[];
}

export interface KeyboardLayout {
  id: string;
  name: string;
  rows: string[][];
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  wpm: number;
  accuracy: number;
  timestamp: Date;
  difficulty: DifficultyLevel;
}

export interface CompetitionSettings {
  duration: number;
  textId: string;
  startTime: Date;
  participants: string[];
}

export enum DifficultyLevel {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
  EXPERT = 'expert'
}

export interface Language {
  code: string;
  name: string;
  flag: string;
  texts: TestText[];
}