import { getDictionary } from '@/lib/i18n';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';

export default async function ServicesPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <ServicesHero dict={dict} locale="zh" />
      <ServicesGrid dict={dict} locale="zh" />
    </>
  );
}
