import { getCourses, getOptions, getPricingInfo } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function PricingPage() {
  const courses = getCourses();
  const options = getOptions();
  const info = getPricingInfo();

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-gold-400 text-3xl font-bold text-center mb-2">PRICE</h1>
        <p className="text-gray-400 text-center mb-10">料金案内</p>

        {/* Course */}
        <section className="mb-12">
          <h2 className="text-gold-400 text-xl font-bold mb-4 border-b border-gold-600/30 pb-2">コース料金</h2>
          <div className="space-y-3">
            {courses.map((c: any) => (
              <div key={c.id} className="flex justify-between items-center bg-dark-800 border border-gold-600/20 rounded-lg px-6 py-4">
                <div>
                  <span className="text-white font-bold">{c.name}</span>
                  {c.description && <span className="text-gold-400 text-sm ml-2">({c.description})</span>}
                </div>
                <span className="text-gold-400 font-bold text-lg">&yen;{c.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Options */}
        <section className="mb-12">
          <h2 className="text-gold-400 text-xl font-bold mb-4 border-b border-gold-600/30 pb-2">オプション料金</h2>
          <div className="space-y-3">
            {options.map((o: any) => (
              <div key={o.id} className="flex justify-between items-center bg-dark-800 border border-gold-600/20 rounded-lg px-6 py-4">
                <span className="text-white">{o.name}</span>
                <span className="text-gold-400 font-bold">+&yen;{o.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Cancel Policy */}
        <section className="mb-12">
          <h2 className="text-gold-400 text-xl font-bold mb-4 border-b border-gold-600/30 pb-2">キャンセル・チェンジについて</h2>
          <div className="bg-dark-800 border border-gold-600/20 rounded-lg p-6">
            <p className="text-gray-300 whitespace-pre-line">{info.cancelPolicy}</p>
          </div>
        </section>

        {/* Transport Fee */}
        <section className="mb-12">
          <h2 className="text-gold-400 text-xl font-bold mb-4 border-b border-gold-600/30 pb-2">交通費</h2>
          <div className="bg-dark-800 border border-gold-600/20 rounded-lg p-6">
            <p className="text-gray-300 whitespace-pre-line">{info.transportFee}</p>
          </div>
        </section>

        {/* Prohibitions */}
        <section className="mb-12">
          <h2 className="text-gold-400 text-xl font-bold mb-4 border-b border-red-600/30 pb-2 text-red-400">禁止事項</h2>
          <div className="bg-dark-800 border border-red-600/20 rounded-lg p-6">
            <p className="text-gray-300 whitespace-pre-line">{info.prohibitions}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
