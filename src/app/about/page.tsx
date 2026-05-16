import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { Origin } from '@/components/sections/about/Origin';
import { Founder } from '@/components/sections/about/Founder';
import { Values } from '@/components/sections/about/Values';
import { Gallery } from '@/components/sections/about/Gallery';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/about',
    title: `${dict.nav.about} · Lumina`,
    description: dict.about.heroSubheading,
  });
}

export default async function AboutPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <AboutHero dict={dict} locale="en" />
      <Origin dict={dict} locale="en" />
      <Founder dict={dict} locale="en" />
      <Values dict={dict} locale="en" />
      <Gallery dict={dict} locale="en" />
    </>
  );
}
