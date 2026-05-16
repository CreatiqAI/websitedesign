'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Values({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2
          className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}
        >
          {dict.about.valuesHeading}
        </h2>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 md:grid-cols-3"
        >
          {dict.about.values.map((v) => (
            <motion.div key={v.title} variants={fadeUp}>
              <GlassCard className="h-full">
                <h3
                  className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-xl`}
                >
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-[color:var(--pearl)]/80">{v.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
