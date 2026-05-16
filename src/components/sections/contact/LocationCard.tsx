'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';
import { BRAND } from '@/content/brand';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function LocationCard({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const mapHref = isZh
    ? `https://uri.amap.com/marker?position=&name=${encodeURIComponent(BRAND.name)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.address.en)}`;

  return (
    <section className="py-12 md:py-20">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <GlassCard>
            <h2
              className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-xl`}
            >
              {dict.contact.locationHeading}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <div className="text-xs tracking-[0.2em] text-[color:var(--pearl)]/50 uppercase">
                  {dict.contact.addressLabel}
                </div>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-sm text-[color:var(--pearl)]/85 hover:text-[color:var(--gold-champagne)]"
                >
                  {BRAND.address[locale]}
                </a>
              </div>
              <div>
                <div className="text-xs tracking-[0.2em] text-[color:var(--pearl)]/50 uppercase">
                  {dict.contact.hoursLabel}
                </div>
                <p className="mt-2 text-sm text-[color:var(--pearl)]/85">{BRAND.hours[locale]}</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
