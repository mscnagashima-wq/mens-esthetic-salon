import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getTherapists, getCourses, getOptions } from '@/lib/data';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  if (!(await isAuthenticated())) {
    redirect('/admin/login');
  }

  const therapists = getTherapists();
  const courses = getCourses();
  const options = getOptions();

  const menuItems = [
    { href: '/admin/therapists', label: 'セラピスト管理', count: therapists.length, icon: '👤' },
    { href: '/admin/pricing', label: '料金管理', count: courses.length + options.length, icon: '💰' },
    { href: '/admin/recruit', label: '求人管理', count: null, icon: '📋' },
    { href: '/admin/settings', label: 'サイト設定', count: null, icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="bg-dark-800 border-b border-gold-600/30 px-4 py-3">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-gold-400 text-xl font-bold">管理画面</h1>
          <div className="flex gap-4 items-center">
            <Link href="/" className="text-gray-400 hover:text-gold-400 text-sm">サイトを表示</Link>
            <LogoutButton />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-dark-800 border border-gold-600/20 rounded-lg p-6 hover:border-gold-400/50 transition"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h2 className="text-white font-bold text-lg">{item.label}</h2>
              {item.count !== null && (
                <p className="text-gray-400 text-sm mt-1">{item.count} 件登録中</p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
