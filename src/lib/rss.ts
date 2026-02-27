import Parser from 'rss-parser';
import { NewsArticle, NewsCategory } from './types';
import { RSS_FEEDS } from './constants';

const parser = new Parser();

const SOURCE_NAME_MAP: Record<string, string> = {
  'yahoo.co.jp': 'Yahoo',
  'nikkei.com': '日経',
  'toyokeizai.net': '東洋経済',
  'asahi.com': '朝日新聞',
  'itmedia.co.jp': 'ITmedia',
  'wor.jp': '日経新聞',
};

function getSourceName(url: string, feedTitle: string): string {
  for (const [domain, name] of Object.entries(SOURCE_NAME_MAP)) {
    if (url.includes(domain)) return name;
  }
  // Fallback: clean up feed title
  return feedTitle
    .replace(/NHKONEニュース\|?/g, 'NHK ')
    .replace(/Yahoo!ニュース・トピックス - /g, 'Yahoo ')
    .trim()
    .slice(0, 15);
}

function generateId(title: string, pubDate: string): string {
  const str = `${title}-${pubDate}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export async function fetchArticles(categories: NewsCategory[]): Promise<NewsArticle[]> {
  const feedUrls: { url: string; category: NewsCategory }[] = [];

  for (const cat of categories) {
    const urls = RSS_FEEDS[cat] || [];
    for (const url of urls) {
      feedUrls.push({ url, category: cat });
    }
  }

  const results = await Promise.allSettled(
    feedUrls.map(async ({ url, category }) => {
      const feed = await parser.parseURL(url);
      const source = getSourceName(url, feed.title || '');
      return (feed.items || []).map(item => {
        const pubDate = item.pubDate || item.isoDate || new Date().toISOString();
        return {
          id: generateId(item.title || '', pubDate),
          title: item.title || '',
          description: (item.contentSnippet || item.content || '').slice(0, 300),
          link: item.link || '',
          source,
          category,
          pubDate,
        };
      });
    })
  );

  const articles: NewsArticle[] = [];
  const seenTitles = new Set<string>();

  for (const result of results) {
    if (result.status === 'fulfilled') {
      for (const article of result.value) {
        if (!seenTitles.has(article.title) && article.title) {
          seenTitles.add(article.title);
          articles.push(article);
        }
      }
    }
  }

  articles.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

  return articles.slice(0, 15);
}
