import Link from 'next/link';
import { BRAND } from '@/content/brand';
import { getDictionary, type Locale } from '@/lib/i18n';
import { Container } from '@/components/ui/Container';

export async function Footer({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);

  return (
    <footer className="mt-32 border-t border-[color:var(--mist)] py-12 text-sm">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div className="font-[family-name:var(--font-serif)] text-lg">{BRAND.combined}</div>
          <div className="mt-1 text-[color:var(--pearl)]/60">{BRAND.address[locale]}</div>
        </div>
        <div className="flex flex-col gap-3 text-[color:var(--pearl)]/70 md:flex-row md:items-center md:gap-8">
          <Link href={BRAND.socials.instagram} target="_blank" rel="noreferrer">
            Instagram
          </Link>
          <Link href={BRAND.socials.xiaohongshu} target="_blank" rel="noreferrer">
            小红书
          </Link>
          <Link href={BRAND.socials.tiktok} target="_blank" rel="noreferrer">
            TikTok
          </Link>
          <span className="text-[color:var(--pearl)]/40">WeChat: {BRAND.socials.wechat}</span>
        </div>
      </Container>
      <Container className="mt-8 flex flex-col items-start justify-between gap-2 text-xs text-[color:var(--pearl)]/40 md:flex-row md:items-center">
        <span>
          © {new Date().getFullYear()} {BRAND.name}. {dict.footer.rights}
        </span>
        <span>{dict.footer.credit}</span>
      </Container>
    </footer>
  );
}
