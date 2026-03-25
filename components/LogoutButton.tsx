'use client';

export default function LogoutButton() {
  const handleLogout = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    window.location.href = '/admin/login';
  };

  return (
    <button
      onClick={handleLogout}
      className="text-red-400 hover:text-red-300 text-sm"
    >
      ログアウト
    </button>
  );
}
