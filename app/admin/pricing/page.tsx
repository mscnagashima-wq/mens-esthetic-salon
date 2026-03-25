'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPricingPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [options, setOptions] = useState<any[]>([]);
  const [pricingInfo, setPricingInfo] = useState<any>({});
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [editingOption, setEditingOption] = useState<any>(null);
  const [isNewCourse, setIsNewCourse] = useState(false);
  const [isNewOption, setIsNewOption] = useState(false);

  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(setCourses);
    fetch('/api/options').then(r => r.json()).then(setOptions);
    fetch('/api/pricing-info').then(r => r.json()).then(setPricingInfo);
  }, []);

  const saveCourse = async () => {
    await fetch('/api/courses', {
      method: isNewCourse ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingCourse),
    });
    setEditingCourse(null); setIsNewCourse(false);
    fetch('/api/courses').then(r => r.json()).then(setCourses);
  };

  const deleteCourse = async (id: string) => {
    if (!confirm('削除しますか？')) return;
    await fetch(`/api/courses?id=${id}`, { method: 'DELETE' });
    fetch('/api/courses').then(r => r.json()).then(setCourses);
  };

  const saveOption = async () => {
    await fetch('/api/options', {
      method: isNewOption ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingOption),
    });
    setEditingOption(null); setIsNewOption(false);
    fetch('/api/options').then(r => r.json()).then(setOptions);
  };

  const deleteOption = async (id: string) => {
    if (!confirm('削除しますか？')) return;
    await fetch(`/api/options?id=${id}`, { method: 'DELETE' });
    fetch('/api/options').then(r => r.json()).then(setOptions);
  };

  const savePricingInfo = async () => {
    await fetch('/api/pricing-info', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pricingInfo),
    });
    alert('保存しました');
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="bg-dark-800 border-b border-gold-600/30 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Link href="/admin" className="text-gold-400 hover:text-gold-300">← 戻る</Link>
          <h1 className="text-gold-400 text-xl font-bold">料金管理</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* Courses */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gold-400 text-lg font-bold">コース料金</h2>
            <button onClick={() => { setEditingCourse({ name: '', duration: 60, price: 10000, description: '' }); setIsNewCourse(true); }}
              className="bg-gold-600 hover:bg-gold-500 text-white px-3 py-1 rounded text-sm font-bold transition">追加</button>
          </div>
          {editingCourse && (
            <div className="bg-dark-800 border border-gold-600/20 rounded-lg p-4 mb-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <input type="text" placeholder="コース名" value={editingCourse.name} onChange={(e) => setEditingCourse({...editingCourse, name: e.target.value})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <input type="number" placeholder="分" value={editingCourse.duration} onChange={(e) => setEditingCourse({...editingCourse, duration: Number(e.target.value)})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <input type="number" placeholder="料金" value={editingCourse.price} onChange={(e) => setEditingCourse({...editingCourse, price: Number(e.target.value)})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <input type="text" placeholder="備考" value={editingCourse.description} onChange={(e) => setEditingCourse({...editingCourse, description: e.target.value})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <div className="col-span-2 md:col-span-4 flex gap-2">
                <button onClick={saveCourse} className="bg-gold-600 hover:bg-gold-500 text-white px-4 py-1 rounded text-sm font-bold">保存</button>
                <button onClick={() => { setEditingCourse(null); setIsNewCourse(false); }} className="bg-gray-700 text-white px-4 py-1 rounded text-sm">キャンセル</button>
              </div>
            </div>
          )}
          <div className="space-y-2">
            {courses.map((c: any) => (
              <div key={c.id} className="bg-dark-800 border border-gold-600/20 rounded-lg px-4 py-3 flex justify-between items-center">
                <div>
                  <span className="text-white font-bold">{c.name}</span>
                  <span className="text-gray-400 text-sm ml-2">({c.duration}分)</span>
                  {c.description && <span className="text-gold-400 text-sm ml-2">{c.description}</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold-400 font-bold">¥{c.price.toLocaleString()}</span>
                  <button onClick={() => { setEditingCourse({...c}); setIsNewCourse(false); }} className="text-gold-400 text-sm">編集</button>
                  <button onClick={() => deleteCourse(c.id)} className="text-red-400 text-sm">削除</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Options */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gold-400 text-lg font-bold">オプション料金</h2>
            <button onClick={() => { setEditingOption({ name: '', price: 1000, description: '' }); setIsNewOption(true); }}
              className="bg-gold-600 hover:bg-gold-500 text-white px-3 py-1 rounded text-sm font-bold transition">追加</button>
          </div>
          {editingOption && (
            <div className="bg-dark-800 border border-gold-600/20 rounded-lg p-4 mb-4 grid grid-cols-2 md:grid-cols-3 gap-3">
              <input type="text" placeholder="オプション名" value={editingOption.name} onChange={(e) => setEditingOption({...editingOption, name: e.target.value})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <input type="number" placeholder="料金" value={editingOption.price} onChange={(e) => setEditingOption({...editingOption, price: Number(e.target.value)})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <input type="text" placeholder="備考" value={editingOption.description} onChange={(e) => setEditingOption({...editingOption, description: e.target.value})}
                className="bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
              <div className="col-span-2 md:col-span-3 flex gap-2">
                <button onClick={saveOption} className="bg-gold-600 hover:bg-gold-500 text-white px-4 py-1 rounded text-sm font-bold">保存</button>
                <button onClick={() => { setEditingOption(null); setIsNewOption(false); }} className="bg-gray-700 text-white px-4 py-1 rounded text-sm">キャンセル</button>
              </div>
            </div>
          )}
          <div className="space-y-2">
            {options.map((o: any) => (
              <div key={o.id} className="bg-dark-800 border border-gold-600/20 rounded-lg px-4 py-3 flex justify-between items-center">
                <span className="text-white">{o.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-gold-400 font-bold">+¥{o.price.toLocaleString()}</span>
                  <button onClick={() => { setEditingOption({...o}); setIsNewOption(false); }} className="text-gold-400 text-sm">編集</button>
                  <button onClick={() => deleteOption(o.id)} className="text-red-400 text-sm">削除</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Info */}
        <section>
          <h2 className="text-gold-400 text-lg font-bold mb-4">その他情報</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">キャンセル・チェンジについて</label>
              <textarea value={pricingInfo.cancelPolicy || ''} onChange={(e) => setPricingInfo({...pricingInfo, cancelPolicy: e.target.value})}
                rows={4} className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">交通費</label>
              <textarea value={pricingInfo.transportFee || ''} onChange={(e) => setPricingInfo({...pricingInfo, transportFee: e.target.value})}
                rows={3} className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">禁止事項</label>
              <textarea value={pricingInfo.prohibitions || ''} onChange={(e) => setPricingInfo({...pricingInfo, prohibitions: e.target.value})}
                rows={6} className="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-white focus:border-gold-400 focus:outline-none" />
            </div>
            <button onClick={savePricingInfo} className="bg-gold-600 hover:bg-gold-500 text-white px-6 py-2 rounded font-bold transition">保存</button>
          </div>
        </section>
      </div>
    </div>
  );
}