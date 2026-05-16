import en from '@/content/en.json';
import zh from '@/content/zh.json';
import type { Dictionary, Locale } from '@/content/dictionary';

export type { Locale } from '@/content/dictionary';

const dictionaries: Record<Locale, Dictionary> = {
  en: en as Dictionary,
  zh: zh as Dictionary,
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale];
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'zh' : 'en';
}

export function swapLocaleInPath(pathname: string, from: Locale, to: Locale): string {
  if (from === 'en' && to === 'zh') {
    if (pathname === '/') return '/zh';
    return `/zh${pathname}`;
  }
  if (from === 'zh' && to === 'en') {
    if (pathname === '/zh') return '/';
    return pathname.replace(/^\/zh/, '');
  }
  return pathname;
}
