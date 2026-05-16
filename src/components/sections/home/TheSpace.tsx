'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Locale } from '@/lib/i18n';

type SpaceImage = {
  src: string;
  alt: string;
  caption: string;
  /** parallax intensity: higher = more travel */
  intensity: number;
};

function ParallaxImage({ image, isZh }: { image: SpaceImage; isZh: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [image.intensity, -image.intensity]);

  return (
    <motion.figure
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="relative aspect-[3/4] overflow-hidden rounded-sm"
    >
      <motion.div style={prefersReducedMotion ? undefined : { y }} className="absolute inset-[-8%]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </motion.div>
      {/* Bottom gradient + caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[color:var(--ink-night)]/85 via-[color:var(--ink-night)]/30 to-transparent" />
      <motion.figcaption
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`absolute right-0 bottom-5 left-5 text-sm tracking-[0.18em] text-[color:var(--gold-champagne)] uppercase mix-blend-screen ${
          isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'
        }`}
      >
        {image.caption}
      </motion.figcaption>
    </motion.figure>
  );
}

export function TheSpace({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';

  const heading = isZh ? '走進空間' : 'Inside the sanctum';
  const subheading = isZh ? '用心構築，靜謐如初。' : 'Built with care, kept in stillness.';

  const captions = isZh
    ? ['療癒室', '水晶缽', '冥想壇', '香氛細節']
    : ['Treatment room', 'Crystal bowls', 'Meditation altar', 'Incense detail'];

  const altPrefix = isZh ? '空間細節' : 'Space detail';

  // Images 1+3 slower (smaller intensity); images 2+4 normal.
  const images: SpaceImage[] = [
    {
      src: '/images/space-1.jpg',
      alt: `${altPrefix} — ${captions[0]}`,
      caption: captions[0],
      intensity: 14,
    },
    {
      src: '/images/space-2.jpg',
      alt: `${altPrefix} — ${captions[1]}`,
      caption: captions[1],
      intensity: 30,
    },
    {
      src: '/images/space-3.jpg',
      alt: `${altPrefix} — ${captions[2]}`,
      caption: captions[2],
      intensity: 14,
    },
    {
      src: '/images/space-4.jpg',
      alt: `${altPrefix} — ${captions[3]}`,
      caption: captions[3],
      intensity: 30,
    },
  ];

  return (
    <section className="relative py-24 md:py-40">
      <Container>
        <motion.header
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 max-w-2xl"
        >
          <h2
            className={`text-[clamp(2rem,4vw,3.25rem)] leading-tight text-balance ${
              isZh
                ? 'font-[family-name:var(--font-serif-cjk)]'
                : 'font-[family-name:var(--font-serif)]'
            }`}
          >
            {heading}
          </h2>
          <p
            className={`mt-3 text-[color:var(--pearl)]/70 ${
              isZh
                ? 'font-[family-name:var(--font-serif-cjk)]'
                : 'font-[family-name:var(--font-serif)]'
            } italic`}
          >
            {subheading}
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {images.map((image) => (
            <ParallaxImage key={image.src} image={image} isZh={isZh} />
          ))}
        </div>
      </Container>
    </section>
  );
}
