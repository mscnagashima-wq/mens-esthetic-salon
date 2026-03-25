import './globals.css';
import { getSiteSettings } from '@/lib/data';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const dynamic = 'force-dynamic';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSiteSettings();

  return (
    <html lang="ja">
      <head>
        <title>{`${settings.siteName} - ${settings.siteNameSub}`}</title>
        <meta name="description" content={settings.description} />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header siteName={settings.siteName} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
