import { getDictionary } from '@/lib/i18n';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { Origin } from '@/components/sections/about/Origin';
import { Founder } from '@/components/sections/about/Founder';
import { Values } from '@/components/sections/about/Values';
import { Gallery } from '@/components/sections/about/Gallery';

export default async function AboutPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <AboutHero dict={dict} locale="en" />
      <Origin dict={dict} locale="en" />
      <Founder dict={dict} locale="en" />
      <Values dict={dict} locale="en" />
      <Gallery dict={dict} locale="en" />
    </>
  );
}
