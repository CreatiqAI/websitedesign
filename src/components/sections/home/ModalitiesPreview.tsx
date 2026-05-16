'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ModalitiesPreview({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const featured = dict.services.items.slice(0, 3);
  const allHref = isZh ? '/zh/services' : '/services';

  return (
    <section className="relative py-24 md:py-40">
      <Container>
        <motion.header
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2
              className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(2rem,4vw,3.25rem)] leading-tight text-balance`}
            >
              {dict.home.modalitiesHeading}
            </h2>
            <p className="mt-2 text-[color:var(--pearl)]/70">{dict.home.modalitiesIntro}</p>
          </div>
          <Link
            href={allHref}
            className="text-sm tracking-wide text-[color:var(--gold-champagne)] hover:underline"
          >
            {dict.home.modalitiesViewAll} →
          </Link>
        </motion.header>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((item) => (
            <motion.div key={item.slug} variants={fadeUp}>
              <Link href={`${allHref}#${item.slug}`} className="group block">
                <GlassCard className="h-full transition-transform duration-700 group-hover:-translate-y-1">
                  <div className="mb-3 text-xs tracking-[0.2em] text-[color:var(--gold-champagne)]/80">
                    {item.duration}
                  </div>
                  <h3
                    className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-2xl leading-tight`}
                  >
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--pearl)]/75">
                    {item.teaser}
                  </p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
