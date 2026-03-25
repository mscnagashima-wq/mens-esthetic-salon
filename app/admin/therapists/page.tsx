'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Therapist {
  id: string;
  name: string;
  age: number;
  height: number;
  bust: number;
  waist: number;
  hip: number;
  bloodType: string;
  image: string;
  comment: string;
  isRecommended: boolean;
  isNew: boolean;
  isActive: boolean;
  createdAt: string;
}

const emptyTherapist = {
  name: '', age: 25, height: 160, bust: 84, waist: 58, hip: 86,
  bloodType: 'A', image: '', comment: '', isRecommended: false, isNew: false, isActive: true,
};

export default function AdminTherapistsPage() {
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => { fetchTherapists(); }, []);

  const fetchTherapists = async () => {
    const res = await fetch('/api/therapists');
    setTherapists(await res.json());
  };

  const handleSave = async () => {
    if (!editing) return;
    const method = isNew ? 'POST' : 'PUT';
    await fetch('/api/therapists', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editing),
    });
    setEditing(null);
    setIsNew(false);
    fetchTherapists();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('削除しますか？')) return;
    await fetch(`/api/therapists?id=${id}`, { method: 'DELETE' });
    fetchTherapists();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.url) {
      setEditing({ ...editing, image: data.url });
    }
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="bg-dark-800 border-b border-gold-600/30 px-4 py-3">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-gold-400 hover:text-gold-300">← 戻る</Link>
            <h1 className="text-gold-400 text-xl font-bold">セラピスト管理</h1>
          </div>
          <button
            onClick={() => { setEditing({ ...emptyTherapist }); setIsNew(true); }}
            className="bg-gold-600 hover:bg-gold-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition"
          >
            新規追加
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {editing && (
          <div className="bg-dark-800 border border-gold-600/20 rounded-lg p-6 mb-8">
            <h2 className="text-gold-400 font-bold mb-4">{isNew ? '新規セラピスト' : 'セラピスト編集'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">名前</label>
                <input type="text" value={editing.name} onChange={(e) => setEditing({...editing, name: e.target.value})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">年齢</label>
                <input type="number" value={editing.age} onChange={(e) => setEditing({...editing, age: Number(e.target.value)})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">身長</label>
                <input type="number" value={editing.height} onChange={(e) => setEditing({...editing, height: Number(e.target.value)})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">バスト</label>
                <input type="number" value={editing.bust} onChange={(e) => setEditing({...editing, bust: Number(e.target.value)})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">ウエスト</label>
                <input type="number" value={editing.waist} onChange={(e) => setEditing({...editing, waist: Number(e.target.value)})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">ヒップ</label>
                <input type="number" value={editing.hip} onChange={(e) => setEditing({...editing, hip: Number(e.target.value)})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">血液型</label>
                <select value={editing.bloodType} onChange={(e) => setEditing({...editing, bloodType: e.target.value})}
                  className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none">
                  <option value="A">A</option><option value="B">B</option><option value="O">O</option><option value="AB">AB</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">写真</label>
                <input type="file" accept="image/*" onChange={handleImageUpload}
                  className="w-full text-gray-400 text-sm" />
                {editing.image && <p className="text-gray-500 text-xs mt-1">{editing.image}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-400 text-sm mb-1">コメント</label>
                <textarea value={editing.comment} onChange={(e) => setEditing({...editing, comment: e.target.value})}
                  rows={3} className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-gray-300">
                  <input type="checkbox" checked={editing.isRecommended} onChange={(e) => setEditing({...editing, isRecommended: e.target.checked})} className="accent-gold-600" />
                  おすすめ
                </label>
                <label className="flex items-center gap-2 text-gray-300">
                  <input type="checkbox" checked={editing.isNew} onChange={(e) => setEditing({...editing, isNew: e.target.checked})} className="accent-gold-600" />
                  新人
                </label>
                <label className="flex items-center gap-2 text-gray-300">
                  <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({...editing, isActive: e.target.checked})} className="accent-gold-600" />
                  公開
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleSave} className="bg-gold-600 hover:bg-gold-500 text-white px-6 py-2 rounded font-bold transition">保存</button>
              <button onClick={() => { setEditing(null); setIsNew(false); }} className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded transition">キャンセル</button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {therapists.map((t) => (
            <div key={t.id} className="bg-dark-800 border border-gold-600/20 rounded-lg px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-gray-400">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">{t.name}</span>
                    {t.isRecommended && <span className="bg-gold-600 text-white text-xs px-1.5 py-0.5 rounded">おすすめ</span>}
                    {t.isNew && <span className="bg-red-600 text-white text-xs px-1.5 py-0.5 rounded">NEW</span>}
                    {!t.isActive && <span className="bg-gray-600 text-white text-xs px-1.5 py-0.5 rounded">非公開</span>}
                  </div>
                  <span className="text-gray-400 text-sm">{t.age}歳 / T{t.height} / B{t.bust}-W{t.waist}-H{t.hip}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditing({...t}); setIsNew(false); }}
                  className="text-gold-400 hover:text-gold-300 text-sm px-3 py-1 border border-gold-600/30 rounded">編集</button>
                <button onClick={() => handleDelete(t.id)}
                  className="text-red-400 hover:text-red-300 text-sm px-3 py-1 border border-red-600/30 rounded">削除</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}