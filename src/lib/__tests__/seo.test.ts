import { describe, it, expect } from 'vitest';
import { buildPageMetadata, buildLocalBusinessJsonLd } from '../seo';

describe('buildPageMetadata', () => {
  it('includes hreflang alternate for the other locale', () => {
    const md = buildPageMetadata({
      locale: 'en',
      path: '/about',
      title: 'About',
      description: 'About page',
    });
    expect(md.alternates?.languages?.['zh-CN']).toBe('/zh/about');
    expect(md.alternates?.languages?.['en']).toBe('/about');
  });

  it('builds zh alternates correctly', () => {
    const md = buildPageMetadata({
      locale: 'zh',
      path: '/zh/about',
      title: '關於',
      description: '關於我們',
    });
    expect(md.alternates?.languages?.['en']).toBe('/about');
    expect(md.alternates?.languages?.['zh-CN']).toBe('/zh/about');
  });
});

describe('buildLocalBusinessJsonLd', () => {
  it('returns a valid LocalBusiness JSON-LD object', () => {
    const ld = buildLocalBusinessJsonLd('en');
    expect(ld['@type']).toBe('HealthAndBeautyBusiness');
    expect(ld.name).toBeTruthy();
    expect(ld.address).toBeTruthy();
  });
});
