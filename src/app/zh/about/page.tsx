import { getDictionary } from '@/lib/i18n';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { Origin } from '@/components/sections/about/Origin';
import { Founder } from '@/components/sections/about/Founder';
import { Values } from '@/components/sections/about/Values';
import { Gallery } from '@/components/sections/about/Gallery';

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
