import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/services',
    title: `${dict.nav.services} · Lumina`,
    description: dict.services.heroSubheading,
  });
}

export default async function ServicesPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <ServicesHero dict={dict} locale="en" />
      <ServicesGrid dict={dict} locale="en" />
    </>
  );
}
