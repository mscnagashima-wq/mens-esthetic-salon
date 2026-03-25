import { getTherapists } from '@/lib/data';
import TherapistCard from '@/components/TherapistCard';

export const dynamic = 'force-dynamic';

export default function TherapistsPage() {
  const therapists = getTherapists().filter((t: any) => t.isActive);

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-gold-400 text-3xl font-bold text-center mb-2">THERAPIST</h1>
        <p className="text-gray-400 text-center mb-10">セラピスト一覧</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {therapists.map((t: any) => (
            <TherapistCard key={t.id} therapist={t} />
          ))}
        </div>

        {therapists.length === 0 && (
          <p className="text-gray-500 text-center py-12">現在セラピストは登録されていません。</p>
        )}
      </div>
    </div>
  );
}
