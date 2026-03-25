import { getTherapists, getSiteSettings } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function TherapistDetailPage({ params }: { params: { id: string } }) {
  const therapists = getTherapists();
  const therapist = therapists.find((t: any) => t.id === params.id);
  const settings = getSiteSettings();

  if (!therapist) {
    notFound();
  }

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/therapists" className="text-gold-400 hover:text-gold-300 mb-6 inline-block">
          ← セラピスト一覧に戻る
        </Link>

        <div className="bg-dark-800 border border-gold-600/20 rounded-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <div className="h-96 bg-gradient-to-b from-gray-700 to-gray-900 flex items-center justify-center">
                <span className="text-gray-500 text-8xl">{therapist.name.charAt(0)}</span>
              </div>
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-gold-400 text-3xl font-bold">{therapist.name}</h1>
                {therapist.isNew && (
                  <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">NEW</span>
                )}
                {therapist.isRecommended && (
                  <span className="bg-gold-600 text-white text-xs px-2 py-1 rounded">おすすめ</span>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex gap-6 text-gray-300">
                  <span>年齢: {therapist.age}歳</span>
                  <span>身長: T{therapist.height}</span>
                </div>
                <div className="text-gray-300">
                  B{therapist.bust} / W{therapist.waist} / H{therapist.hip}
                </div>
                {therapist.bloodType && (
                  <div className="text-gray-300">血液型: {therapist.bloodType}型</div>
                )}
              </div>

              {therapist.comment && (
                <div className="border-t border-gold-600/20 pt-6">
                  <h2 className="text-gold-400 font-bold mb-3">セラピストからのメッセージ</h2>
                  <p className="text-gray-300 whitespace-pre-line">{therapist.comment}</p>
                </div>
              )}

              <div className="mt-8">
                <a href={`tel:${settings.phone}`} className="bg-gold-600 hover:bg-gold-500 text-white px-6 py-3 rounded-lg font-bold transition inline-block">
                  予約する: {settings.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
