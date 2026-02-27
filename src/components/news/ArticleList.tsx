'use client';

import { useEffect, useState } from 'react';
import { NewsArticle } from '@/lib/types';
import { ArticleCard } from './ArticleCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { getSettings, getCachedArticles, saveCachedArticles } from '@/lib/storage';

export function ArticleList() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNews();
  }, []);

  async function fetchNews() {
    setLoading(true);
    setError('');

    try {
      const settings = getSettings();
      const categories = settings.preferredCategories.join(',');
      const res = await fetch(`/api/news?categories=${categories}`);
      const data = await res.json();

      if (data.articles && data.articles.length > 0) {
        setArticles(data.articles);
        saveCachedArticles(data.articles);
      } else {
        const cached = getCachedArticles();
        if (cached.articles.length > 0) {
          setArticles(cached.articles);
        } else {
          setError('ニュースを取得できませんでした');
        }
      }
    } catch {
      const cached = getCachedArticles();
      if (cached.articles.length > 0) {
        setArticles(cached.articles);
      } else {
        setError('ニュースの取得に失敗しました');
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <LoadingSpinner message="ニュースを取得中..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12 px-4">
        <p className="text-gray-500 mb-4">{error}</p>
        <button
          onClick={fetchNews}
          className="px-4 py-2 bg-blue-800 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          再読み込み
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
