'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminRecruitPage() {
  const [recruit, setRecruit] = useState<any>({ therapistRecruit: {}, staffRecruit: {} });

  useEffect(() => {
    fetch('/api/recruit').then(r => r.json()).then(setRecruit);
  }, []);

  const handleSave = async () => {
    await fetch('/api/recruit', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recruit),
    });
    alert('保存しました');
  };

  const updateField = (section: string, field: string, value: string) => {
    setRecruit({
      ...recruit,
      [section]: { ...recruit[section], [field]: value },
    });
  };

  const sections = [
    { key: 'therapistRecruit', label: 'セラピスト求人' },
    { key: 'staffRecruit', label: 'スタッフ求人' },
  ];

  const fields = [
    { key: 'title', label: 'タイトル', rows: 1 },
    { key: 'description', label: '説明', rows: 2 },
    { key: 'requirements', label: '応募資格', rows: 4 },
    { key: 'salary', label: '給与・報酬', rows: 4 },
    { key: 'benefits', label: '待遇・福利厚生', rows: 4 },
    { key: 'contact', label: '応募方法', rows: 3 },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="bg-dark-800 border-b border-gold-600/30 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Link href="/admin" className="text-gold-400 hover:text-gold-300">← 戻る</Link>
          <h1 className="text-gold-400 text-xl font-bold">求人管理</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {sections.map(({ key, label }) => (
          <section key={key}>
            <h2 className="text-gold-400 text-lg font-bold mb-4 border-b border-gold-600/30 pb-2">{label}</h2>
            <div className="space-y-4">
              {fields.map((f) => (
                <div key={f.key}>
                  <label className="block text-gray-400 text-sm mb-1">{f.label}</label>
                  {f.rows === 1 ? (
                    <input type="text" value={recruit[key]?.[f.key] || ''} onChange={(e) => updateField(key, f.key, e.target.value)}
                      className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
                  ) : (
                    <textarea value={recruit[key]?.[f.key] || ''} onChange={(e) => updateField(key, f.key, e.target.value)}
                      rows={f.rows} className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <button onClick={handleSave} className="bg-gold-600 hover:bg-gold-500 text-white px-8 py-3 rounded-lg font-bold transition">
          保存
        </button>
      </div>
    </div>
  );
}