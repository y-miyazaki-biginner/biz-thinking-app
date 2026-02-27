'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TrainingSession } from '@/lib/types';
import { SCORE_LABELS } from '@/lib/constants';
import { getSessions } from '@/lib/storage';
import { ScoreBar } from '@/components/review/ScoreBar';
import { FeedbackCard } from '@/components/review/FeedbackCard';
import Link from 'next/link';

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.articleId as string;

  const [session, setSession] = useState<TrainingSession | null>(null);

  useEffect(() => {
    const sessions = getSessions();
    const found = sessions.find(s => s.id === sessionId);
    if (found) {
      setSession(found);
    }
  }, [sessionId]);

  if (!session || !session.review) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-gray-500 mb-4">レビュー結果が見つかりませんでした</p>
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-blue-800 text-white rounded-lg text-sm"
        >
          ホームに戻る
        </button>
      </div>
    );
  }

  const { review } = session;

  return (
    <div className="px-4 py-5">
      {/* Article title */}
      <div className="mb-5">
        <p className="text-xs text-gray-400 mb-1">レビュー結果</p>
        <h2 className="font-bold text-sm leading-snug text-gray-800">
          {session.articleTitle}
        </h2>
      </div>

      {/* Overall Score */}
      <div className="mb-5 p-4 bg-blue-50 rounded-xl text-center">
        <p className="text-xs text-blue-600 mb-1">総合スコア</p>
        <p className="text-4xl font-bold text-blue-800">{review.overallScore}</p>
        <p className="text-xs text-blue-600 mt-1">/ 5.0</p>
      </div>

      {/* Score Bars */}
      <div className="mb-5 space-y-3">
        <ScoreBar
          label={SCORE_LABELS.keyPointComprehension}
          score={review.keyPointComprehension.score}
        />
        <ScoreBar
          label={SCORE_LABELS.logicalThinking}
          score={review.logicalThinking.score}
        />
        <ScoreBar
          label={SCORE_LABELS.businessPerspective}
          score={review.businessPerspective.score}
        />
      </div>

      {/* Detailed Feedback */}
      <div className="mb-5 space-y-2">
        <h3 className="text-sm font-bold text-gray-800 mb-2">詳細フィードバック</h3>
        <FeedbackCard
          title={SCORE_LABELS.keyPointComprehension}
          score={review.keyPointComprehension.score}
          feedback={review.keyPointComprehension.feedback}
        />
        <FeedbackCard
          title={SCORE_LABELS.logicalThinking}
          score={review.logicalThinking.score}
          feedback={review.logicalThinking.feedback}
        />
        <FeedbackCard
          title={SCORE_LABELS.businessPerspective}
          score={review.businessPerspective.score}
          feedback={review.businessPerspective.feedback}
        />
      </div>

      {/* Missed Perspectives */}
      {review.missedPerspectives.length > 0 && (
        <div className="mb-5 p-4 bg-amber-50 rounded-xl">
          <h3 className="text-sm font-bold text-amber-800 mb-2">
            見落としていた視点
          </h3>
          <ul className="space-y-1.5">
            {review.missedPerspectives.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-amber-700">
                <span className="mt-0.5">💡</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Encouragement */}
      {review.encouragement && (
        <div className="mb-5 p-4 bg-green-50 rounded-xl">
          <p className="text-xs text-green-700 leading-relaxed">
            {review.encouragement}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Link
          href="/"
          className="flex-1 py-3 bg-blue-800 text-white rounded-xl text-sm font-bold text-center hover:bg-blue-700"
        >
          次の記事へ
        </Link>
        <Link
          href="/history"
          className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-bold text-center text-gray-700 hover:bg-gray-50"
        >
          履歴を見る
        </Link>
      </div>
    </div>
  );
}
