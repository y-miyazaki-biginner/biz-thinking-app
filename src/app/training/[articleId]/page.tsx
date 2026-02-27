'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { NewsArticle, TrainingAnswers } from '@/lib/types';
import { QuestionForm } from '@/components/training/QuestionForm';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { getReview } from '@/lib/openai';
import { getSettings, addSession, updateSession, updateStreak, getCachedArticles } from '@/lib/storage';

export default function TrainingPage() {
  const params = useParams();
  const router = useRouter();
  const articleId = params.articleId as string;

  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const cached = getCachedArticles();
    const found = cached.articles.find(a => a.id === articleId);
    if (found) {
      setArticle(found);
    }
    setLoading(false);
  }, [articleId]);

  async function handleSubmit(answers: TrainingAnswers) {
    if (!article) return;

    const settings = getSettings();
    if (!settings.openaiApiKey) {
      setError('OpenAI APIキーが設定されていません。設定ページから登録してください。');
      return;
    }

    setSubmitting(true);
    setError('');

    const sessionId = crypto.randomUUID();
    const session = {
      id: sessionId,
      articleId: article.id,
      articleTitle: article.title,
      articleSource: article.source,
      answers,
      review: null,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    addSession(session);

    try {
      const review = await getReview(
        settings.openaiApiKey,
        article,
        answers,
        settings.preferredModel
      );

      updateSession(sessionId, {
        review,
        completedAt: new Date().toISOString(),
      });
      updateStreak();

      router.push(`/review/${sessionId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'レビューの取得に失敗しました');
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingSpinner />;

  if (!article) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-gray-500 mb-4">記事が見つかりませんでした</p>
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-blue-800 text-white rounded-lg text-sm"
        >
          ホームに戻る
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 py-5">
      <div className="mb-6 p-4 bg-gray-50 rounded-xl">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium">
            {article.source}
          </span>
        </div>
        <h2 className="font-bold text-base leading-snug mb-2">
          {article.title}
        </h2>
        {article.description && (
          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            {article.description}
          </p>
        )}
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-blue-600 hover:underline"
        >
          元記事を読む →
        </a>
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-bold text-gray-800 mb-1">
          思考トレーニング
        </h3>
        <p className="text-xs text-gray-500">
          記事を読んで、以下の3つの質問に答えてみましょう
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {error}
        </div>
      )}

      <QuestionForm onSubmit={handleSubmit} isSubmitting={submitting} />
    </div>
  );
}
