'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(setSettings);
  }, []);

  const handleSave = async () => {
    await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    alert('保存しました');
  };

  const fields = [
    { key: 'siteName', label: 'サイト名（英語）', rows: 1 },
    { key: 'siteNameSub', label: 'サイト名（日本語）', rows: 1 },
    { key: 'catchCopy', label: 'キャッチコピー', rows: 3 },
    { key: 'phone', label: '電話番号', rows: 1 },
    { key: 'businessHours', label: '営業時間', rows: 1 },
    { key: 'address', label: '住所', rows: 1 },
    { key: 'description', label: 'サイト説明文', rows: 3 },
    { key: 'lineId', label: 'LINE ID', rows: 1 },
    { key: 'twitterUrl', label: 'Twitter URL', rows: 1 },
    { key: 'notice', label: 'お知らせ（トップページ上部）', rows: 2 },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="bg-dark-800 border-b border-gold-600/30 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Link href="/admin" className="text-gold-400 hover:text-gold-300">← 戻る</Link>
          <h1 className="text-gold-400 text-xl font-bold">サイト設定</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="block text-gray-400 text-sm mb-1">{f.label}</label>
              {f.rows === 1 ? (
                <input type="text" value={settings[f.key] || ''} onChange={(e) => setSettings({...settings, [f.key]: e.target.value})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              ) : (
                <textarea value={settings[f.key] || ''} onChange={(e) => setSettings({...settings, [f.key]: e.target.value})}
                  rows={f.rows} className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              )}
            </div>
          ))}
        </div>

        <button onClick={handleSave} className="mt-8 bg-gold-600 hover:bg-gold-500 text-white px-8 py-3 rounded-lg font-bold transition">
          保存
        </button>
      </div>
    </div>
  );
}