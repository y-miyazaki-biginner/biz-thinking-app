'use client';

import { useEffect, useState } from 'react';
import { ArticleList } from '@/components/news/ArticleList';
import { getProgress, getSettings } from '@/lib/storage';
import Link from 'next/link';

export default function HomePage() {
  const [streak, setStreak] = useState(0);
  const [hasApiKey, setHasApiKey] = useState(true);

  useEffect(() => {
    setStreak(getProgress().currentStreak);
    setHasApiKey(!!getSettings().openaiApiKey);
  }, []);

  return (
    <div className="px-4 py-5">
      {!hasApiKey && (
        <Link
          href="/settings"
          className="block mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800"
        >
          <span className="font-bold">初回設定:</span> OpenAI APIキーを設定してAIレビューを有効にしましょう →
        </Link>
      )}

      {streak > 0 && (
        <div className="mb-4 flex items-center gap-2 px-3 py-2 bg-orange-50 rounded-xl">
          <span className="text-2xl">🔥</span>
          <span className="text-sm font-bold text-orange-700">
            {streak}日連続トレーニング中！
          </span>
        </div>
      )}

      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-800 mb-1">
          今日のニュース
        </h2>
        <p className="text-xs text-gray-500">
          記事を選んでビジネス思考力を鍛えましょう
        </p>
      </div>

      <ArticleList />
    </div>
  );
}
