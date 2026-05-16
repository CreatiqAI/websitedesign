import type { Metadata } from 'next';
import { BRAND } from '@/content/brand';
import type { Locale } from './i18n';

interface PageMeta {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  ogImage?: string;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  ogImage,
}: PageMeta): Metadata {
  const enPath = locale === 'en' ? path : path.replace(/^\/zh/, '') || '/';
  const zhPath = locale === 'zh' ? path : path === '/' ? '/zh' : `/zh${path}`;
  const og = ogImage ?? `/og/${locale}.png`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: enPath,
        'zh-CN': zhPath,
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

export function buildLocalBusinessJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: BRAND.name,
    alternateName: BRAND.nameZh,
    description: BRAND.tagline[locale],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND.address[locale],
      addressCountry: 'MY',
    },
    telephone: BRAND.phone,
    email: BRAND.email,
    openingHours: 'Tu-Su 10:00-20:00',
    sameAs: [BRAND.socials.instagram, BRAND.socials.xiaohongshu, BRAND.socials.tiktok],
  };
}
