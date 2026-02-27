'use client';

import { useEffect, useState } from 'react';
import { UserSettings, NewsCategory } from '@/lib/types';
import { CATEGORY_LABELS } from '@/lib/constants';
import { getSettings, saveSettings } from '@/lib/storage';

const ALL_CATEGORIES: NewsCategory[] = ['business', 'society', 'international', 'politics'];

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  function handleSave() {
    if (!settings) return;
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function toggleCategory(cat: NewsCategory) {
    if (!settings) return;
    const current = settings.preferredCategories;
    const next = current.includes(cat)
      ? current.filter(c => c !== cat)
      : [...current, cat];
    if (next.length === 0) return;
    setSettings({ ...settings, preferredCategories: next });
  }

  if (!settings) return null;

  return (
    <div className="px-4 py-5">
      <h2 className="text-base font-bold text-gray-800 mb-5">設定</h2>

      <div className="space-y-6">
        {/* API Key */}
        <section className="space-y-2">
          <label className="block text-sm font-bold text-gray-700">
            OpenAI APIキー
          </label>
          <p className="text-xs text-gray-500">
            AIレビュー機能に必要です。キーはブラウザ内のみに保存されます。
          </p>
          <div className="flex gap-2">
            <input
              type={showKey ? 'text' : 'password'}
              value={settings.openaiApiKey || ''}
              onChange={e => setSettings({ ...settings, openaiApiKey: e.target.value || null })}
              placeholder="sk-..."
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-gray-50"
            >
              {showKey ? '隠す' : '表示'}
            </button>
          </div>
          <p className="text-xs text-gray-400">
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              OpenAI APIキーの取得はこちら
            </a>
          </p>
        </section>

        {/* Model */}
        <section className="space-y-2">
          <label className="block text-sm font-bold text-gray-700">
            AIモデル
          </label>
          <div className="flex gap-2">
            {(['gpt-4o-mini', 'gpt-4o'] as const).map(model => (
              <button
                key={model}
                type="button"
                onClick={() => setSettings({ ...settings, preferredModel: model })}
                className={`flex-1 py-2 px-3 rounded-lg border text-sm transition-colors ${
                  settings.preferredModel === model
                    ? 'border-blue-400 bg-blue-50 text-blue-800 font-medium'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium">{model}</div>
                <div className="text-xs mt-0.5 text-gray-500">
                  {model === 'gpt-4o-mini' ? '低コスト（推奨）' : '高精度'}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="space-y-2">
          <label className="block text-sm font-bold text-gray-700">
            ニュースカテゴリ
          </label>
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  settings.preferredCategories.includes(cat)
                    ? 'border-blue-400 bg-blue-50 text-blue-800'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </section>

        {/* Save */}
        <button
          onClick={handleSave}
          className="w-full py-3 bg-blue-800 text-white rounded-xl text-sm font-bold hover:bg-blue-700 active:bg-blue-900 transition-colors"
        >
          {saved ? '保存しました！' : '設定を保存'}
        </button>
      </div>
    </div>
  );
}
