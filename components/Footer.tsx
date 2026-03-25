import Link from 'next/link';

export default function Footer({ settings }: { settings?: any }) {
  return (
    <footer className="bg-dark-900 border-t border-gold-600/30 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-gold-400 font-bold mb-3">{settings?.siteName || 'Relaxation Salon'}</h3>
            <p className="text-gray-400 text-sm">{settings?.description || ''}</p>
          </div>
          <div>
            <h3 className="text-gold-400 font-bold mb-3">営業時間</h3>
            <p className="text-gray-400 text-sm">{settings?.businessHours || ''}</p>
            <p className="text-gray-400 text-sm mt-2">TEL: {settings?.phone || ''}</p>
          </div>
          <div>
            <h3 className="text-gold-400 font-bold mb-3">メニュー</h3>
            <nav className="space-y-1">
              <Link href="/" className="block text-gray-400 text-sm hover:text-gold-400">TOP</Link>
              <Link href="/therapists" className="block text-gray-400 text-sm hover:text-gold-400">セラピスト</Link>
              <Link href="/pricing" className="block text-gray-400 text-sm hover:text-gold-400">料金</Link>
              <Link href="/recruit" className="block text-gray-400 text-sm hover:text-gold-400">求人情報</Link>
            </nav>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-4 text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} {settings?.siteName || 'Relaxation Salon'}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
