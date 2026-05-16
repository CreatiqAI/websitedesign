import { describe, it, expect } from 'vitest';
import { getDictionary, type Locale, swapLocaleInPath, getOtherLocale } from '../i18n';

describe('getDictionary', () => {
  it('returns English dictionary for "en"', async () => {
    const dict = await getDictionary('en');
    expect(dict.nav.home).toBe('Home');
  });

  it('returns 中文 dictionary for "zh"', async () => {
    const dict = await getDictionary('zh');
    expect(dict.nav.home).toBe('首页');
  });
});

describe('getOtherLocale', () => {
  it('returns zh for en', () => {
    expect(getOtherLocale('en' as Locale)).toBe('zh');
  });

  it('returns en for zh', () => {
    expect(getOtherLocale('zh' as Locale)).toBe('en');
  });
});

describe('swapLocaleInPath', () => {
  it('swaps / (en root) to /zh', () => {
    expect(swapLocaleInPath('/', 'en', 'zh')).toBe('/zh');
  });

  it('swaps /about (en) to /zh/about', () => {
    expect(swapLocaleInPath('/about', 'en', 'zh')).toBe('/zh/about');
  });

  it('swaps /zh (zh root) to /', () => {
    expect(swapLocaleInPath('/zh', 'zh', 'en')).toBe('/');
  });

  it('swaps /zh/about to /about', () => {
    expect(swapLocaleInPath('/zh/about', 'zh', 'en')).toBe('/about');
  });

  it('swaps /zh/services to /services', () => {
    expect(swapLocaleInPath('/zh/services', 'zh', 'en')).toBe('/services');
  });
});
