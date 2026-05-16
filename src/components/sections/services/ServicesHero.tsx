'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ServicesHero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <p className="mb-4 text-xs tracking-[0.3em] text-[color:var(--gold-champagne)]/80 uppercase">
            {dict.nav.services}
          </p>
          <h1
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-balance`}
          >
            {dict.services.heroHeading}
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.3vw,1.2rem)] text-[color:var(--pearl)]/80">
            {dict.services.heroSubheading}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
