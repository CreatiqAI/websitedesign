import type { Metadata } from 'next';
import { fraunces, inter, notoSerifSC } from '@/lib/fonts';
import { PageFrame } from '@/components/layout/PageFrame';
import { buildLocalBusinessJsonLd } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lumina-sanctum.com'),
  title: { default: 'Lumina · 灵境 — Where stillness becomes light', template: '%s · Lumina' },
  description: 'A sanctuary for sound, breath, and presence in Kuala Lumpur.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${notoSerifSC.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd('en')) }}
        />
        <PageFrame locale="en">{children}</PageFrame>
      </body>
    </html>
  );
}
