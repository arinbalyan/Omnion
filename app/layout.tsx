import type { Metadata } from 'next';
import './globals.css';
import ServiceWorkerRegistration from '@/components/ServiceWorkerRegistration';

export const metadata: Metadata = {
  title: 'Omnion — Your Personal Library',
  description: 'Track your reading journey, curate your collection, and discover the books that shape you.',
  keywords: ['books', 'reading', 'library', 'book tracker', 'reading list'],
  authors: [{ name: 'Omnion' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Omnion',
  },
  openGraph: {
    title: 'Omnion — Your Personal Library',
    description: 'Track your reading journey, curate your collection, and discover the books that shape you.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0F172A" />
        <link rel="apple-touch-icon" href="/icons/icon.svg" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
