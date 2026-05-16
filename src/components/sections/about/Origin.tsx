'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Origin({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container className="grid gap-12 md:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="md:col-span-4"
        >
          <h2
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}
          >
            {dict.about.originHeading}
          </h2>
        </motion.div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="md:col-span-8"
        >
          <p className="leading-relaxed text-pretty text-[color:var(--pearl)]/85">
            {dict.about.originBody}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
