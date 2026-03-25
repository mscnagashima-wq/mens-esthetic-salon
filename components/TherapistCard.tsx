import Link from 'next/link';

interface Therapist {
  id: string;
  name: string;
  age: number;
  height: number;
  bust: number;
  waist: number;
  hip: number;
  image: string;
  comment: string;
  isNew: boolean;
  isRecommended: boolean;
}

export default function TherapistCard({ therapist, size = 'normal' }: { therapist: Therapist; size?: 'normal' | 'large' }) {
  const isLarge = size === 'large';

  return (
    <Link href={`/therapists/${therapist.id}`} className="block group">
      <div className={`bg-dark-800 border border-gold-600/20 rounded-lg overflow-hidden hover:border-gold-400/50 transition ${isLarge ? '' : ''}`}>
        <div className={`relative ${isLarge ? 'h-80' : 'h-64'} bg-gray-800 overflow-hidden`}>
          <div className="w-full h-full bg-gradient-to-b from-gray-700 to-gray-900 flex items-center justify-center">
            <span className="text-gray-500 text-6xl">{therapist.name.charAt(0)}</span>
          </div>
          {therapist.isNew && (
            <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">NEW</span>
          )}
          {therapist.isRecommended && (
            <span className="absolute top-2 right-2 bg-gold-600 text-white text-xs px-2 py-1 rounded">おすすめ</span>
          )}
        </div>
        <div className="p-4">
          <h3 className={`text-gold-400 font-bold ${isLarge ? 'text-xl' : 'text-lg'} mb-1 group-hover:text-gold-300`}>
            {therapist.name}
          </h3>
          <p className="text-gray-400 text-sm">
            T{therapist.height} / B{therapist.bust} / W{therapist.waist} / H{therapist.hip}
          </p>
          <p className="text-gray-400 text-sm">{therapist.age}歳</p>
          {isLarge && therapist.comment && (
            <p className="text-gray-500 text-sm mt-2 line-clamp-2">{therapist.comment}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
