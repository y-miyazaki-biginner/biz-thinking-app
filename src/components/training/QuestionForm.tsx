'use client';

import { useState } from 'react';
import { TrainingAnswers } from '@/lib/types';
import { QUESTIONS } from '@/lib/constants';
import { QuestionField } from './QuestionField';

interface QuestionFormProps {
  onSubmit: (answers: TrainingAnswers) => void;
  isSubmitting: boolean;
}

export function QuestionForm({ onSubmit, isSubmitting }: QuestionFormProps) {
  const [answers, setAnswers] = useState<TrainingAnswers>({
    keyPoint: '',
    businessImpact: '',
    decision: '',
  });

  const isValid = QUESTIONS.every(
    q => answers[q.key].length >= q.minLength
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isValid && !isSubmitting) {
      onSubmit(answers);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {QUESTIONS.map(q => (
        <QuestionField
          key={q.key}
          label={q.label}
          placeholder={q.placeholder}
          value={answers[q.key]}
          onChange={val => setAnswers(prev => ({ ...prev, [q.key]: val }))}
          minLength={q.minLength}
        />
      ))}

      <button
        type="submit"
        disabled={!isValid || isSubmitting}
        className={`w-full py-3 rounded-xl text-sm font-bold transition-colors ${
          isValid && !isSubmitting
            ? 'bg-blue-800 text-white hover:bg-blue-700 active:bg-blue-900'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            AIが分析中...
          </span>
        ) : (
          'AIにレビューしてもらう'
        )}
      </button>
    </form>
  );
}
