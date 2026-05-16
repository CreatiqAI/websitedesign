'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

const Orb = dynamic(() => import('@/components/reactbits/Orb'), {
  ssr: false,
  loading: () => null,
});

const SplitText = dynamic(() => import('@/components/reactbits/SplitText'), { ssr: false });

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const contactHref = locale === 'zh' ? '/zh/contact' : '/contact';
  const isZh = locale === 'zh';
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[88vh] items-center">
      {/* Desktop: animated Orb unless user prefers reduced motion */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <div className="absolute top-1/2 right-[8%] aspect-square w-[42vw] max-w-[640px] -translate-y-1/2">
            <Orb hue={280} hoverIntensity={0.25} />
          </div>
        </div>
      )}
      {/* Mobile (always) and desktop reduced-motion fallback: static image */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          prefersReducedMotion ? '' : 'md:hidden'
        }`}
      >
        <Image
          src="/images/hero-fallback.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.ceremonial, ease: EASE_BREATHE }}
          className="max-w-2xl"
        >
          <SplitText
            text={dict.home.heroTagline}
            tag="h1"
            className={`text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] tracking-tight text-balance ${
              isZh
                ? 'font-[family-name:var(--font-serif-cjk)]'
                : 'font-[family-name:var(--font-serif)]'
            }`}
            textAlign="left"
            delay={40}
            duration={1.4}
            from={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            splitType="chars"
            threshold={0.1}
            rootMargin="0px"
          />
          <div className="mt-10">
            <Button href={contactHref}>{dict.home.heroCta}</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
