import { getTherapists, getSiteSettings, getCourses } from '@/lib/data';
import TherapistCard from '@/components/TherapistCard';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const settings = getSiteSettings();
  const therapists = getTherapists().filter((t: any) => t.isActive);
  const courses = getCourses();

  const recommended = therapists.find((t: any) => t.isRecommended);
  const newTherapists = therapists
    .filter((t: any) => t.isNew)
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-gold-400 text-4xl md:text-5xl font-bold mb-4 tracking-wider">
            {settings.siteName}
          </h1>
          <p className="text-gold-300/70 text-lg mb-6">{settings.siteNameSub}</p>
          <p className="text-gray-300 text-lg whitespace-pre-line max-w-xl mx-auto mb-8">
            {settings.catchCopy}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${settings.phone}`} className="bg-gold-600 hover:bg-gold-500 text-white px-8 py-3 rounded-lg text-lg font-bold transition">
              TEL: {settings.phone}
            </a>
            <Link href="/therapists" className="border border-gold-600 text-gold-400 hover:bg-gold-600/10 px-8 py-3 rounded-lg text-lg font-bold transition">
              セラピスト一覧
            </Link>
          </div>
          <p className="text-gray-400 text-sm mt-4">営業時間: {settings.businessHours}</p>
        </div>
      </section>

      {/* Notice */}
      {settings.notice && (
        <section className="bg-red-900/20 border-y border-red-800/30 py-3">
          <div className="max-w-6xl mx-auto px-4 text-center text-red-300 text-sm">
            {settings.notice}
          </div>
        </section>
      )}

      {/* Recommended Therapist */}
      {recommended && (
        <section className="py-16 bg-dark-900">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-gold-400 text-2xl font-bold text-center mb-2">PICK UP</h2>
            <p className="text-gray-400 text-center mb-8">おすすめセラピスト</p>
            <div className="max-w-sm mx-auto">
              <TherapistCard therapist={recommended} size="large" />
            </div>
          </div>
        </section>
      )}

      {/* New Therapists */}
      {newTherapists.length > 0 && (
        <section className="py-16 bg-dark-800">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-gold-400 text-2xl font-bold text-center mb-2">NEW FACE</h2>
            <p className="text-gray-400 text-center mb-8">新人セラピスト</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {newTherapists.map((t: any) => (
                <TherapistCard key={t.id} therapist={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Course Quick View */}
      <section className="py-16 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-gold-400 text-2xl font-bold text-center mb-2">MENU</h2>
          <p className="text-gray-400 text-center mb-8">コース料金</p>
          <div className="space-y-3">
            {courses.map((c: any) => (
              <div key={c.id} className="flex justify-between items-center bg-dark-800 border border-gold-600/20 rounded-lg px-6 py-4">
                <div>
                  <span className="text-white font-bold">{c.name}</span>
                  {c.description && <span className="text-gold-400 text-sm ml-2">{c.description}</span>}
                </div>
                <span className="text-gold-400 font-bold text-lg">&yen;{c.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/pricing" className="text-gold-400 hover:text-gold-300 underline">
              料金の詳細はこちら →
            </Link>
          </div>
        </div>
      </section>

      {/* Access & Contact */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-gold-400 text-2xl font-bold mb-2">CONTACT</h2>
          <p className="text-gray-400 mb-8">ご予約・お問い合わせ</p>
          <div className="bg-dark-900 border border-gold-600/20 rounded-lg p-8">
            <p className="text-gray-300 mb-4">お電話でのご予約・お問い合わせ</p>
            <a href={`tel:${settings.phone}`} className="text-gold-400 text-3xl font-bold hover:text-gold-300 transition">
              {settings.phone}
            </a>
            <p className="text-gray-400 text-sm mt-4">営業時間: {settings.businessHours}</p>
            {settings.lineId && (
              <p className="text-gray-400 text-sm mt-2">LINE: {settings.lineId}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
