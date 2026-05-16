import { getDictionary } from '@/lib/i18n';
import { Hero } from '@/components/sections/home/Hero';
import { Philosophy } from '@/components/sections/home/Philosophy';
import { ModalitiesPreview } from '@/components/sections/home/ModalitiesPreview';
import { Testimonials } from '@/components/sections/home/Testimonials';
import { BeginCTA } from '@/components/sections/home/BeginCTA';

export default async function HomePageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <Hero dict={dict} locale="zh" />
      <Philosophy dict={dict} locale="zh" />
      <ModalitiesPreview dict={dict} locale="zh" />
      <Testimonials dict={dict} locale="zh" />
      <BeginCTA dict={dict} locale="zh" />
    </>
  );
}
