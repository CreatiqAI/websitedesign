import { Suspense } from 'react';
import { getDictionary } from '@/lib/i18n';
import { Container } from '@/components/ui/Container';
import { ContactHero } from '@/components/sections/contact/ContactHero';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { LocationCard } from '@/components/sections/contact/LocationCard';
import { Socials } from '@/components/sections/contact/Socials';

export default async function ContactPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <ContactHero dict={dict} locale="zh" />
      <section className="py-8 md:py-12">
        <Container>
          <Suspense fallback={null}>
            <ContactForm dict={dict} locale="zh" />
          </Suspense>
        </Container>
      </section>
      <LocationCard dict={dict} locale="zh" />
      <Socials dict={dict} locale="zh" />
    </>
  );
}
