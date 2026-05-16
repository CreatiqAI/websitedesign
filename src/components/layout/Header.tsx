import Link from 'next/link';
import { BRAND } from '@/content/brand';
import { getDictionary, type Locale } from '@/lib/i18n';
import { LangPill } from './LangPill';
import { MobileMenu } from './MobileMenu';

export async function Header({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const prefix = locale === 'zh' ? '/zh' : '';

  const links = [
    { href: `${prefix}/about`, label: dict.nav.about },
    { href: `${prefix}/services`, label: dict.nav.services },
    { href: `${prefix}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto mt-4 flex w-[calc(100%-1.5rem)] max-w-[1400px] items-center justify-between rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-night)]/60 px-5 py-3 backdrop-blur-xl md:mt-6 md:w-[calc(100%-2.5rem)] md:px-7">
        <Link
          href={prefix || '/'}
          className="font-[family-name:var(--font-serif)] text-base tracking-wide md:text-lg"
        >
          {BRAND.combined}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm tracking-wide text-[color:var(--pearl)]/80 transition-colors hover:text-[color:var(--pearl)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangPill currentLocale={locale} />
          <MobileMenu locale={locale} />
        </div>
      </div>
    </header>
  );
}
