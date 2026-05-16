'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { swapLocaleInPath, type Locale } from '@/lib/i18n';

export function LangPill({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();
  const targetLocale: Locale = currentLocale === 'en' ? 'zh' : 'en';
  const targetPath = swapLocaleInPath(pathname, currentLocale, targetLocale);

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/40 px-1.5 py-1 text-xs backdrop-blur-md">
      <Link
        href={currentLocale === 'en' ? pathname : swapLocaleInPath(pathname, currentLocale, 'en')}
        className={cn(
          'rounded-full px-3 py-1 transition-colors',
          currentLocale === 'en'
            ? 'bg-[color:var(--gold-champagne)] text-[color:var(--ink-night)]'
            : 'text-[color:var(--pearl)]/80 hover:text-[color:var(--pearl)]',
        )}
        aria-current={currentLocale === 'en' ? 'page' : undefined}
      >
        EN
      </Link>
      <Link
        href={currentLocale === 'zh' ? pathname : targetPath}
        className={cn(
          'rounded-full px-3 py-1 transition-colors',
          currentLocale === 'zh'
            ? 'bg-[color:var(--gold-champagne)] text-[color:var(--ink-night)]'
            : 'text-[color:var(--pearl)]/80 hover:text-[color:var(--pearl)]',
        )}
        aria-current={currentLocale === 'zh' ? 'page' : undefined}
      >
        中
      </Link>
    </div>
  );
}
