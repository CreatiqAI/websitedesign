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

const Particles = dynamic(() => import('@/components/reactbits/Particles'), {
  ssr: false,
  loading: () => null,
});

const Magnet = dynamic(() => import('@/components/reactbits/Magnet'), {
  ssr: false,
});

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const contactHref = locale === 'zh' ? '/zh/contact' : '/contact';
  const isZh = locale === 'zh';
  const prefersReducedMotion = useReducedMotion();

  const overline = isZh ? '靜謐療癒 · 吉隆坡' : 'A SANCTUARY · KUALA LUMPUR';
  const subTagline = isZh ? '聲音 · 呼吸 · 當下' : 'Sound. Breath. Presence.';
  const scrollLabel = isZh ? '向下' : 'Scroll';

  return (
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden md:min-h-[100vh]">
      {/* Particles layer (gold flecks) */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <Particles
            particleCount={120}
            particleSpread={12}
            speed={0.06}
            particleBaseSize={70}
            sizeRandomness={0.8}
            alphaParticles
            particleColors={['#D4B27D', '#B197FC', '#F5EFE6']}
            disableRotation
          />
        </div>
      )}

      {/* Orb behind text on desktop */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <div className="absolute top-1/2 right-[-6%] aspect-square w-[55vw] max-w-[760px] -translate-y-1/2 opacity-90">
            <Orb hue={280} hoverIntensity={0.25} />
          </div>
        </div>
      )}

      {/* Mobile + reduced-motion static fallback */}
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
          className="object-cover opacity-40"
        />
      </div>

      <Container className="relative">
        <div className="relative grid md:grid-cols-12">
          <div className="relative md:col-span-7 lg:col-span-6">
            {/* Vertical accent line */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-[8%] left-[-1.25rem] hidden h-[60%] w-px bg-gradient-to-b from-[color:var(--gold-champagne)]/70 via-[color:var(--gold-champagne)]/20 to-transparent md:block"
            >
              <span className="absolute top-2 left-1/2 block h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[color:var(--gold-champagne)] shadow-[0_0_12px_rgba(212,178,125,0.7)]" />
            </div>

            {/* Overline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.medium, ease: EASE_BREATHE, delay: 0.2 }}
              className="mb-6 text-[0.7rem] tracking-[0.32em] text-[color:var(--gold-champagne)]/85 uppercase"
            >
              {overline}
            </motion.p>

            {/* Tagline (SplitText cascade) */}
            <SplitText
              text={dict.home.heroTagline}
              tag="h1"
              className={`text-[clamp(2.75rem,7.5vw,6rem)] leading-[1.02] tracking-tight text-balance ${
                isZh
                  ? 'font-[family-name:var(--font-serif-cjk)]'
                  : 'font-[family-name:var(--font-serif)]'
              }`}
              textAlign="left"
              delay={60}
              duration={1.4}
              from={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              splitType="chars"
              threshold={0.1}
              rootMargin="0px"
            />

            {/* Sub-tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.medium, ease: EASE_BREATHE, delay: 1.2 }}
              className={`mt-6 text-[clamp(1rem,1.4vw,1.2rem)] tracking-[0.05em] text-[color:var(--pearl)]/80 ${
                isZh
                  ? 'font-[family-name:var(--font-serif-cjk)]'
                  : 'font-[family-name:var(--font-serif)]'
              } italic`}
            >
              {subTagline}
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.medium, ease: EASE_BREATHE, delay: 1.6 }}
              className="mt-12"
            >
              {prefersReducedMotion ? (
                <Button href={contactHref}>{dict.home.heroCta}</Button>
              ) : (
                <Magnet padding={120} magnetStrength={3}>
                  <Button href={contactHref}>{dict.home.heroCta}</Button>
                </Magnet>
              )}
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={
          prefersReducedMotion ? { opacity: 0.7 } : { opacity: [0.55, 1, 0.55], y: [0, 6, 0] }
        }
        transition={
          prefersReducedMotion
            ? { duration: DURATION.medium, ease: EASE_BREATHE, delay: 2 }
            : { duration: 2.4, ease: 'easeInOut', repeat: Infinity, delay: 2 }
        }
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[color:var(--gold-champagne)]/80"
      >
        <span className="text-[0.65rem] tracking-[0.4em] uppercase">{scrollLabel}</span>
        <svg
          width="14"
          height="22"
          viewBox="0 0 14 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 13l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 19V2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
          />
        </svg>
      </motion.div>
    </section>
  );
}
