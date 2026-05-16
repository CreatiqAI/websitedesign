'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { getDictionary, type Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/dictionary';
import { BRAND } from '@/content/brand';
import { EASE_BREATHE, DURATION } from '@/lib/motion';

export function MobileMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [dict, setDict] = useState<Dictionary | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let mounted = true;
    getDictionary(locale).then((d) => {
      if (mounted) setDict(d);
    });
    return () => {
      mounted = false;
    };
  }, [locale]);

  useEffect(() => {
    // Auto-close menu on route navigation. The setState here is intentional —
    // pathname change is an external signal from the router, not a render-derived
    // value, so this does not cascade renders in practice.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const prefix = locale === 'zh' ? '/zh' : '';

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--mist)] md:hidden"
      >
        <span className="space-y-1">
          <span className="block h-px w-4 bg-[color:var(--pearl)]" />
          <span className="block h-px w-4 bg-[color:var(--pearl)]" />
        </span>
      </button>

      <AnimatePresence>
        {open && dict && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="fixed inset-0 z-50 bg-[color:var(--ink-night)]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between px-6 pt-5">
                <Link
                  href={prefix || '/'}
                  className="font-[family-name:var(--font-serif)] text-base"
                  onClick={() => setOpen(false)}
                >
                  {BRAND.combined}
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--mist)]"
                >
                  ×
                </button>
              </div>
              <nav className="flex flex-1 flex-col justify-center gap-8 px-6 text-center">
                {[
                  { href: `${prefix || '/'}`, label: dict.nav.home },
                  { href: `${prefix}/about`, label: dict.nav.about },
                  { href: `${prefix}/services`, label: dict.nav.services },
                  { href: `${prefix}/contact`, label: dict.nav.contact },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="font-[family-name:var(--font-serif)] text-3xl tracking-wide"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
