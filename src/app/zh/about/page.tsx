import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { Origin } from '@/components/sections/about/Origin';
import { Founder } from '@/components/sections/about/Founder';
import { Values } from '@/components/sections/about/Values';
import { Gallery } from '@/components/sections/about/Gallery';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh/about',
    title: `${dict.nav.about} · 灵境`,
    description: dict.about.heroSubheading,
  });
}

export default async function AboutPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <AboutHero dict={dict} locale="zh" />
      <Origin dict={dict} locale="zh" />
      <Founder dict={dict} locale="zh" />
      <Values dict={dict} locale="zh" />
      <Gallery dict={dict} locale="zh" />
    </>
  );
}
