'use client';

import Link from 'next/link';
import { NewsArticle } from '@/lib/types';
import { CATEGORY_LABELS } from '@/lib/constants';

export function ArticleCard({ article }: { article: NewsArticle }) {
  const timeAgo = getTimeAgo(article.pubDate);

  return (
    <Link
      href={`/training/${article.id}`}
      className="block p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium">
          {CATEGORY_LABELS[article.category] || article.category}
        </span>
        <span className="text-xs text-gray-400">
          {article.source}
        </span>
        <span className="text-xs text-gray-400">
          {timeAgo}
        </span>
      </div>
      <h3 className="font-bold text-sm leading-snug mb-1.5">
        {article.title}
      </h3>
      {article.description && (
        <p className="text-xs text-gray-500 line-clamp-2">
          {article.description}
        </p>
      )}
      <div className="mt-3 text-xs text-blue-700 font-medium">
        この記事で思考トレーニング →
      </div>
    </Link>
  );
}

function getTimeAgo(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diffMin = Math.floor((now - date) / 60000);

  if (diffMin < 60) return `${diffMin}分前`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}時間前`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay}日前`;
}
