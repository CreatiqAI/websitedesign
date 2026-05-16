import { getDictionary } from '@/lib/i18n';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';

export default async function ServicesPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <ServicesHero dict={dict} locale="en" />
      <ServicesGrid dict={dict} locale="en" />
    </>
  );
}
