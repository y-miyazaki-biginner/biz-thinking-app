'use client';

import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem('bt_pwa_dismissed')) {
      setDismissed(true);
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!deferredPrompt || dismissed) return null;

  async function handleInstall() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    setDeferredPrompt(null);
  }

  function handleDismiss() {
    setDismissed(true);
    localStorage.setItem('bt_pwa_dismissed', '1');
  }

  return (
    <div className="mx-4 mb-3 p-3 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between gap-3">
      <p className="text-xs text-blue-800">
        ホーム画面に追加して毎日トレーニング！
      </p>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={handleDismiss}
          className="text-xs text-gray-500 hover:text-gray-700"
        >
          閉じる
        </button>
        <button
          onClick={handleInstall}
          className="px-3 py-1 bg-blue-800 text-white text-xs rounded-lg hover:bg-blue-700"
        >
          追加
        </button>
      </div>
    </div>
  );
}
