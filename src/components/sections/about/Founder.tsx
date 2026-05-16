'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Founder({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2
          className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}
        >
          {dict.about.founderHeading}
        </h2>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <GlassCard className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/founder.jpg"
                  alt={dict.about.founderName}
                  fill
                  sizes="(min-width: 768px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <div
                className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-2xl`}
              >
                {dict.about.founderName}
              </div>
              <p className="mt-4 text-[color:var(--pearl)]/85">{dict.about.founderBio}</p>
              <p className="mt-6 text-xs tracking-[0.2em] text-[color:var(--gold-champagne)]/80 uppercase">
                {dict.about.founderCredentials}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
