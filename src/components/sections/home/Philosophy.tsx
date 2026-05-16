'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

// Note: React Bits `ScrollReveal` renders its own <h2><p> wrapper with hard-coded
// styling and only animates string children. To preserve the plan's typography
// (and to allow rich children like the pull-quote), we use framer-motion's
// whileInView fadeUp with an added blur filter — matching the reveal intent.
const revealVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: DURATION.slow, ease: EASE_BREATHE },
  },
};

export function Philosophy({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="relative py-32 md:py-48">
      <Container className="grid gap-16 md:grid-cols-12 md:items-center">
        {/* Text column */}
        <div className="md:col-span-7">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight text-balance`}
          >
            {dict.home.philosophyHeading}
          </motion.h2>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="mt-8 max-w-xl text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-pretty text-[color:var(--pearl)]/85"
          >
            {dict.home.philosophyBody}
          </motion.p>
          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mt-12 max-w-xl text-[clamp(1.5rem,3vw,2.25rem)] leading-tight text-balance text-[color:var(--gold-champagne)] italic`}
          >
            &ldquo;{dict.home.philosophyPullQuote}&rdquo;
          </motion.p>
        </div>

        {/* Image column */}
        <motion.figure
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative md:col-span-5"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/space-2.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[color:var(--ink-night)]/40 via-transparent to-[color:var(--gold-champagne)]/10 mix-blend-soft-light" />
          </div>
          {/* Thin gold frame accent */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-4 right-4 bottom-4 left-4 border border-[color:var(--gold-champagne)]/20"
          />
        </motion.figure>
      </Container>
    </section>
  );
}
