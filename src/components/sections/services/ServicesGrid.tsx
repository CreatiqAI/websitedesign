'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { ModalityCard } from './ModalityCard';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ServicesGrid({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const contactHref = locale === 'zh' ? '/zh/contact' : '/contact';

  return (
    <section className="py-12 md:py-20">
      <Container>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {dict.services.items.map((item) => (
            <motion.div key={item.slug} variants={fadeUp}>
              <ModalityCard
                item={item}
                inquireLabel={dict.services.inquireCta}
                contactHref={contactHref}
                locale={locale}
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
