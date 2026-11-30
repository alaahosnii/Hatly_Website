import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import SiteHeader from '@/components/Drawer';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const description =
  'Hatly connects people who need items from abroad with verified travelers flying the same route. Payment is held until you confirm delivery with a PIN.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hatly.tech'),
  title: {
    default: 'Hatly: Ship with travelers',
    template: '%s | Hatly',
  },
  description,
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    title: 'Hatly: Ship with travelers',
    description,
    url: 'https://www.hatly.tech',
    siteName: 'Hatly',
    images: ['/images/mainLogo.png'],
    type: 'website',
  },
  other: {
    'apple-itunes-app': 'app-id=6762470359',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <SiteHeader />
          <Analytics />
          <main style={{ flex: 1, paddingTop: 72 }}>{children}</main>
          <Footer />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
