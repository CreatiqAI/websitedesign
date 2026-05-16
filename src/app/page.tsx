import { getDictionary } from '@/lib/i18n';
import { Hero } from '@/components/sections/home/Hero';
import { Philosophy } from '@/components/sections/home/Philosophy';
import { ModalitiesPreview } from '@/components/sections/home/ModalitiesPreview';
import { Testimonials } from '@/components/sections/home/Testimonials';
import { BeginCTA } from '@/components/sections/home/BeginCTA';

export default async function HomePage() {
  const dict = await getDictionary('en');
  return (
    <>
      <Hero dict={dict} locale="en" />
      <Philosophy dict={dict} locale="en" />
      <ModalitiesPreview dict={dict} locale="en" />
      <Testimonials dict={dict} locale="en" />
      <BeginCTA dict={dict} locale="en" />
    </>
  );
}
