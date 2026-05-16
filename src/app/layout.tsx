import type { Metadata } from 'next';
import { fraunces, inter, notoSerifSC } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lumina · 灵境 — Where stillness becomes light',
  description: 'A sanctuary for sound, breath, and presence.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${notoSerifSC.variable}`}>
      <body className="font-[var(--font-inter)] antialiased">{children}</body>
    </html>
  );
}
