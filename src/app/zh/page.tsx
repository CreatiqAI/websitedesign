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
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh',
    title: 'Lumina · 灵境 — 於靜，見光',
    description: dict.home.philosophyBody,
  });
}

export default async function HomePageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <Hero dict={dict} locale="zh" />
      <Philosophy dict={dict} locale="zh" />
      <ModalitiesPreview dict={dict} locale="zh" />
      <TheSpace locale="zh" />
      <Testimonials dict={dict} locale="zh" />
      <BeginCTA dict={dict} locale="zh" />
    </>
  );
}
