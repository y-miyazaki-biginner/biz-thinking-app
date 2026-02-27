import { UserSettings, TrainingSession, UserProgress, NewsArticle } from './types';
import { STORAGE_KEYS } from './constants';

const DEFAULT_SETTINGS: UserSettings = {
  openaiApiKey: null,
  preferredCategories: ['business'],
  preferredModel: 'gpt-4o-mini',
};

const DEFAULT_PROGRESS: UserProgress = {
  currentStreak: 0,
  longestStreak: 0,
  totalSessions: 0,
  lastTrainingDate: '',
};

function getItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage full or unavailable
  }
}

export function getSettings(): UserSettings {
  return getItem(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(settings: UserSettings): void {
  setItem(STORAGE_KEYS.settings, settings);
}

export function getSessions(): TrainingSession[] {
  return getItem(STORAGE_KEYS.sessions, []);
}

export function saveSessions(sessions: TrainingSession[]): void {
  setItem(STORAGE_KEYS.sessions, sessions);
}

export function addSession(session: TrainingSession): void {
  const sessions = getSessions();
  sessions.unshift(session);
  saveSessions(sessions);
}

export function updateSession(sessionId: string, updates: Partial<TrainingSession>): void {
  const sessions = getSessions();
  const index = sessions.findIndex(s => s.id === sessionId);
  if (index !== -1) {
    sessions[index] = { ...sessions[index], ...updates };
    saveSessions(sessions);
  }
}

export function getProgress(): UserProgress {
  return getItem(STORAGE_KEYS.progress, DEFAULT_PROGRESS);
}

export function saveProgress(progress: UserProgress): void {
  setItem(STORAGE_KEYS.progress, progress);
}

export function updateStreak(): void {
  const progress = getProgress();
  const today = new Date().toISOString().split('T')[0];

  if (progress.lastTrainingDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (progress.lastTrainingDate === yesterdayStr) {
    progress.currentStreak += 1;
  } else {
    progress.currentStreak = 1;
  }

  progress.longestStreak = Math.max(progress.longestStreak, progress.currentStreak);
  progress.totalSessions += 1;
  progress.lastTrainingDate = today;

  saveProgress(progress);
}

export function getCachedArticles(): { articles: NewsArticle[]; fetchedAt: string } {
  return getItem(STORAGE_KEYS.cachedArticles, { articles: [], fetchedAt: '' });
}

export function saveCachedArticles(articles: NewsArticle[]): void {
  setItem(STORAGE_KEYS.cachedArticles, {
    articles,
    fetchedAt: new Date().toISOString(),
  });
}
