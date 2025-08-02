import type { Metadata } from 'next';

import { Geist, Geist_Mono } from 'next/font/google';

import RootLayoutProvider from '@/components/RootLayoutProvider';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'MAindTec',
  description: 'Manage, analyze, and collaborate on your projects. MAindTec is the AI workspace where you can chat directly with your files.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: '100%' }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ height: '100%' }}
      >
        <RootLayoutProvider>{children}</RootLayoutProvider>
      </body>
    </html>
  );
}