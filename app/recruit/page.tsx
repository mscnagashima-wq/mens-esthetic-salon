import { getRecruit, getSiteSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function RecruitPage() {
  const recruit = getRecruit();
  const settings = getSiteSettings();

  const sections = [
    { key: 'therapistRecruit', data: recruit.therapistRecruit },
    { key: 'staffRecruit', data: recruit.staffRecruit },
  ];

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-gold-400 text-3xl font-bold text-center mb-2">RECRUIT</h1>
        <p className="text-gray-400 text-center mb-10">求人情報</p>

        {sections.map(({ key, data }) => (
          <section key={key} className="mb-12">
            <h2 className="text-gold-400 text-xl font-bold mb-6 border-b border-gold-600/30 pb-2">{data.title}</h2>
            <div className="bg-dark-800 border border-gold-600/20 rounded-lg p-6 space-y-6">
              <p className="text-gray-300">{data.description}</p>

              <div>
                <h3 className="text-gold-400 font-bold mb-2">応募資格</h3>
                <p className="text-gray-300 whitespace-pre-line">{data.requirements}</p>
              </div>

              <div>
                <h3 className="text-gold-400 font-bold mb-2">給与・報酬</h3>
                <p className="text-gray-300 whitespace-pre-line">{data.salary}</p>
              </div>

              <div>
                <h3 className="text-gold-400 font-bold mb-2">待遇・福利厚生</h3>
                <p className="text-gray-300 whitespace-pre-line">{data.benefits}</p>
              </div>

              <div>
                <h3 className="text-gold-400 font-bold mb-2">応募方法</h3>
                <p className="text-gray-300 whitespace-pre-line">{data.contact}</p>
              </div>
            </div>
          </section>
        ))}

        <div className="text-center bg-dark-800 border border-gold-600/20 rounded-lg p-8">
          <p className="text-gray-300 mb-4">お問い合わせ・ご応募はお気軽にどうぞ</p>
          <a href={`tel:${settings.phone}`} className="text-gold-400 text-2xl font-bold hover:text-gold-300 transition">
            TEL: {settings.phone}
          </a>
          {settings.lineId && (
            <p className="text-gray-400 text-sm mt-2">LINE: {settings.lineId}</p>
          )}
        </div>
      </div>
    </div>
  );
}
