import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/home/Hero';
import { Philosophy } from '@/components/sections/home/Philosophy';
import { ModalitiesPreview } from '@/components/sections/home/ModalitiesPreview';
import { TheSpace } from '@/components/sections/home/TheSpace';
import { Testimonials } from '@/components/sections/home/Testimonials';
import { BeginCTA } from '@/components/sections/home/BeginCTA';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/',
    title: 'Lumina · 灵境 — Where stillness becomes light',
    description: dict.home.philosophyBody,
  });
}

export default async function HomePage() {
  const dict = await getDictionary('en');
  return (
    <>
      <Hero dict={dict} locale="en" />
      <Philosophy dict={dict} locale="en" />
      <ModalitiesPreview dict={dict} locale="en" />
      <TheSpace locale="en" />
      <Testimonials dict={dict} locale="en" />
      <BeginCTA dict={dict} locale="en" />
    </>
  );
}
