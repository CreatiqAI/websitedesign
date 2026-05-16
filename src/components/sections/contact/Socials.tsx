'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import { BRAND } from '@/content/brand';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Socials({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const links = [
    { href: BRAND.socials.instagram, label: 'Instagram' },
    { href: BRAND.socials.xiaohongshu, label: '小红书' },
    { href: BRAND.socials.tiktok, label: 'TikTok' },
  ];
  return (
    <section className="py-12 md:py-20">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <h2
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-6 text-xl`}
          >
            {dict.contact.socialsHeading}
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[color:var(--pearl)]/80">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[color:var(--gold-champagne)]"
              >
                {l.label}
              </Link>
            ))}
            <span className="text-[color:var(--pearl)]/50">WeChat: {BRAND.socials.wechat}</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
