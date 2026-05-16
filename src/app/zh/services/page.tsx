import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh/services',
    title: `${dict.nav.services} · 灵境`,
    description: dict.services.heroSubheading,
  });
}

export default async function ServicesPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <ServicesHero dict={dict} locale="zh" />
      <ServicesGrid dict={dict} locale="zh" />
    </>
  );
}
