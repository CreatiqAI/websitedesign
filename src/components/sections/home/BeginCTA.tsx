'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function BeginCTA({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const href = locale === 'zh' ? '/zh/contact' : '/contact';
  const isZh = locale === 'zh';
  return (
    <section className="relative py-32 md:py-48">
      <Container className="text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(2rem,5vw,4rem)] leading-tight text-balance`}
          >
            {dict.home.beginHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[color:var(--pearl)]/70">
            {dict.home.beginBody}
          </p>
          <div className="mt-10">
            <Button href={href}>{dict.home.beginCta}</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
