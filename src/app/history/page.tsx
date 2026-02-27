'use client';

import { useEffect, useState } from 'react';
import { TrainingSession } from '@/lib/types';
import { SCORE_LABELS, SCORE_COLORS } from '@/lib/constants';
import { getSessions, getProgress } from '@/lib/storage';
import Link from 'next/link';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

export default function HistoryPage() {
  const [sessions, setSessions] = useState<TrainingSession[]>([]);
  const [progress, setProgress] = useState({ currentStreak: 0, longestStreak: 0, totalSessions: 0 });

  useEffect(() => {
    const s = getSessions().filter(s => s.review);
    setSessions(s);
    const p = getProgress();
    setProgress(p);
  }, []);

  const chartData = sessions
    .filter(s => s.review)
    .slice(0, 30)
    .reverse()
    .map((s, i) => ({
      name: `#${i + 1}`,
      要点把握力: s.review!.keyPointComprehension.score,
      論理性: s.review!.logicalThinking.score,
      ビジネス視点: s.review!.businessPerspective.score,
    }));

  return (
    <div className="px-4 py-5">
      <h2 className="text-base font-bold text-gray-800 mb-5">成長記録</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="p-3 bg-orange-50 rounded-xl text-center">
          <p className="text-2xl font-bold text-orange-700">{progress.currentStreak}</p>
          <p className="text-xs text-orange-600">連続日数</p>
        </div>
        <div className="p-3 bg-blue-50 rounded-xl text-center">
          <p className="text-2xl font-bold text-blue-700">{progress.totalSessions}</p>
          <p className="text-xs text-blue-600">総セッション</p>
        </div>
        <div className="p-3 bg-green-50 rounded-xl text-center">
          <p className="text-2xl font-bold text-green-700">{progress.longestStreak}</p>
          <p className="text-xs text-green-600">最長連続</p>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 1 && (
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 mb-3">スコア推移</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 5]} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey={SCORE_LABELS.keyPointComprehension}
                  stroke={SCORE_COLORS[5]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey={SCORE_LABELS.logicalThinking}
                  stroke={SCORE_COLORS[4]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey={SCORE_LABELS.businessPerspective}
                  stroke={SCORE_COLORS[2]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-0.5 rounded" style={{ backgroundColor: SCORE_COLORS[5] }} />
              要点把握力
            </span>
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-0.5 rounded" style={{ backgroundColor: SCORE_COLORS[4] }} />
              論理性
            </span>
            <span className="flex items-center gap-1 text-xs">
              <span className="w-3 h-0.5 rounded" style={{ backgroundColor: SCORE_COLORS[2] }} />
              ビジネス視点
            </span>
          </div>
        </div>
      )}

      {/* Session List */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-3">過去のセッション</h3>
        {sessions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-sm mb-3">まだセッションがありません</p>
            <Link
              href="/"
              className="px-4 py-2 bg-blue-800 text-white rounded-lg text-sm inline-block"
            >
              トレーニングを始める
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {sessions.map(s => (
              <Link
                key={s.id}
                href={`/review/${s.id}`}
                className="block p-3 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 mb-0.5">
                      {new Date(s.createdAt).toLocaleDateString('ja-JP')}
                    </p>
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {s.articleTitle}
                    </p>
                  </div>
                  {s.review && (
                    <span className="ml-2 text-lg font-bold text-blue-800">
                      {s.review.overallScore}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
