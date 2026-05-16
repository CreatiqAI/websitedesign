'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Testimonials({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const items = dict.testimonials;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <section className="relative py-32 md:py-48">
      <Container>
        <h2
          className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-center text-xs tracking-[0.3em] text-[color:var(--pearl)]/50 uppercase`}
        >
          {dict.home.testimonialsHeading}
        </h2>
        <div className="relative mx-auto min-h-[16rem] max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: DURATION.slow, ease: EASE_BREATHE }}
              className="text-center"
            >
              <blockquote
                className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(1.5rem,3.5vw,2.5rem)] leading-tight text-balance italic`}
              >
                &ldquo;{items[index].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.3em] text-[color:var(--pearl)]/50 uppercase">
                — {items[index].attribution}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-[color:var(--gold-champagne)]' : 'w-1.5 bg-[color:var(--pearl)]/30'}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
