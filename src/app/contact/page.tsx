import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { ContactHero } from '@/components/sections/contact/ContactHero';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { LocationCard } from '@/components/sections/contact/LocationCard';
import { Socials } from '@/components/sections/contact/Socials';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/contact',
    title: `${dict.nav.contact} · Lumina`,
    description: dict.contact.heroSubheading,
  });
}

export default async function ContactPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <ContactHero dict={dict} locale="en" />
      <section className="py-8 md:py-12">
        <Container>
          <Suspense fallback={null}>
            <ContactForm dict={dict} locale="en" />
          </Suspense>
        </Container>
      </section>
      <LocationCard dict={dict} locale="en" />
      <Socials dict={dict} locale="en" />
    </>
  );
}
