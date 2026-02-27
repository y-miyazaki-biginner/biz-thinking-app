export type NewsCategory = 'business' | 'society' | 'international' | 'politics';

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  link: string;
  source: string;
  category: NewsCategory;
  pubDate: string;
}

export interface TrainingAnswers {
  keyPoint: string;
  businessImpact: string;
  decision: string;
}

export interface ScoreAxis {
  score: number;
  feedback: string;
}

export interface ReviewResult {
  keyPointComprehension: ScoreAxis;
  logicalThinking: ScoreAxis;
  businessPerspective: ScoreAxis;
  overallScore: number;
  missedPerspectives: string[];
  encouragement: string;
}

export interface TrainingSession {
  id: string;
  articleId: string;
  articleTitle: string;
  articleSource: string;
  answers: TrainingAnswers;
  review: ReviewResult | null;
  createdAt: string;
  completedAt: string | null;
}

export interface UserProgress {
  currentStreak: number;
  longestStreak: number;
  totalSessions: number;
  lastTrainingDate: string;
}

export interface UserSettings {
  openaiApiKey: string | null;
  preferredCategories: NewsCategory[];
  preferredModel: 'gpt-4o-mini' | 'gpt-4o';
}
