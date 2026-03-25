'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header({ siteName }: { siteName?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-dark-900 border-b border-gold-600/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-gold-400 text-xl font-bold tracking-wider">
            {siteName || 'Relaxation Salon'}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-300 hover:text-gold-400 transition">TOP</Link>
            <Link href="/therapists" className="text-gray-300 hover:text-gold-400 transition">セラピスト</Link>
            <Link href="/pricing" className="text-gray-300 hover:text-gold-400 transition">料金</Link>
            <Link href="/recruit" className="text-gray-300 hover:text-gold-400 transition">求人情報</Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-gold-400"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-gray-300 hover:text-gold-400 py-2" onClick={() => setMenuOpen(false)}>TOP</Link>
            <Link href="/therapists" className="block text-gray-300 hover:text-gold-400 py-2" onClick={() => setMenuOpen(false)}>セラピスト</Link>
            <Link href="/pricing" className="block text-gray-300 hover:text-gold-400 py-2" onClick={() => setMenuOpen(false)}>料金</Link>
            <Link href="/recruit" className="block text-gray-300 hover:text-gold-400 py-2" onClick={() => setMenuOpen(false)}>求人情報</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
