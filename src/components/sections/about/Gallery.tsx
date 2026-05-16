'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

const images = [
  '/images/space-1.jpg',
  '/images/space-2.jpg',
  '/images/space-3.jpg',
  '/images/space-4.jpg',
];

export function Gallery({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2
          className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}
        >
          {dict.about.galleryHeading}
        </h2>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {images.map((src, i) => (
            <motion.div
              key={src}
              variants={fadeUp}
              className="relative aspect-[3/4] overflow-hidden rounded-xl"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 90vw"
                loading={i < 2 ? 'eager' : 'lazy'}
                className="object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
