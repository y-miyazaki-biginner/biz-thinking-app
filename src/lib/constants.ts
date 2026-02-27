import { NewsCategory } from './types';

export const RSS_FEEDS: Record<NewsCategory, string[]> = {
  business: [
    'https://news.yahoo.co.jp/rss/topics/business.xml',     // Yahoo 経済
    'https://assets.wor.jp/rss/rdf/nikkei/news.rdf',        // 日経新聞
    'https://toyokeizai.net/list/feed/rss',                  // 東洋経済
    'https://business.nikkei.com/rss/sns/nb.rdf',            // 日経ビジネス
  ],
  society: [
    'https://news.yahoo.co.jp/rss/topics/domestic.xml',     // Yahoo 国内
    'https://www.asahi.com/rss/asahi/newsheadlines.rdf',    // 朝日新聞
  ],
  international: [
    'https://news.yahoo.co.jp/rss/topics/world.xml',        // Yahoo 国際
  ],
  politics: [
    'https://news.yahoo.co.jp/rss/topics/domestic.xml',     // Yahoo 国内（政治含む）
  ],
};

export const CATEGORY_LABELS: Record<NewsCategory, string> = {
  business: '経済',
  society: '社会',
  international: '国際',
  politics: '政治',
};

export const SCORE_LABELS = {
  keyPointComprehension: '要点把握力',
  logicalThinking: '論理性',
  businessPerspective: 'ビジネス視点',
} as const;

export const SCORE_COLORS: Record<number, string> = {
  1: '#ef4444',
  2: '#f97316',
  3: '#eab308',
  4: '#22c55e',
  5: '#3b82f6',
};

export const STORAGE_KEYS = {
  settings: 'bt_settings',
  sessions: 'bt_sessions',
  progress: 'bt_progress',
  cachedArticles: 'bt_cached_articles',
} as const;

export const QUESTIONS = [
  {
    key: 'keyPoint' as const,
    label: 'この記事の要点は？',
    placeholder: '記事の核心を1〜2文でまとめてください',
    minLength: 10,
  },
  {
    key: 'businessImpact' as const,
    label: 'So What? ビジネスへの影響は？',
    placeholder: 'この記事がビジネスにどう影響するか考えてみましょう',
    minLength: 10,
  },
  {
    key: 'decision' as const,
    label: 'あなたが意思決定者ならどうする？理由は？',
    placeholder: '具体的なアクションとその根拠を述べてください',
    minLength: 10,
  },
];
