'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import { cn } from '@/lib/cn';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

type Item = Dictionary['services']['items'][number];

interface Props {
  item: Item;
  inquireLabel: string;
  contactHref: string;
  locale: Locale;
}

export function ModalityCard({ item, inquireLabel, contactHref, locale }: Props) {
  const [expanded, setExpanded] = useState(false);
  const isZh = locale === 'zh';

  return (
    <GlassCard
      id={item.slug}
      className={cn(
        'cursor-pointer transition-shadow',
        expanded && 'shadow-[0_0_50px_rgba(212,178,125,0.15)]',
      )}
    >
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="block w-full text-left"
      >
        <div className="text-xs tracking-[0.2em] text-[color:var(--gold-champagne)]/80 uppercase">
          {item.duration}
        </div>
        <h3
          className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mt-3 text-2xl`}
        >
          {item.name}
        </h3>
        <p className="mt-3 text-sm text-[color:var(--pearl)]/80">{item.teaser}</p>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="overflow-hidden"
          >
            <div className="pt-6">
              <p className="text-sm leading-relaxed text-[color:var(--pearl)]/85">
                {item.description}
              </p>
              <ul className="mt-4 space-y-1 text-sm text-[color:var(--pearl)]/75">
                {item.benefits.map((b) => (
                  <li
                    key={b}
                    className="before:mr-2 before:text-[color:var(--gold-champagne)] before:content-['—']"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href={`${contactHref}?modality=${item.slug}`}
                  className="text-sm tracking-wide text-[color:var(--gold-champagne)] hover:underline"
                >
                  {inquireLabel} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
