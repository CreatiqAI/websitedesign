import type { MetadataRoute } from 'next';

const BASE = 'https://lumina-sanctum.com';
const routes = ['', '/about', '/services', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const r of routes) {
    entries.push({
      url: `${BASE}${r || '/'}`,
      lastModified: now,
      alternates: { languages: { en: `${BASE}${r || '/'}`, 'zh-CN': `${BASE}/zh${r}` } },
    });
    entries.push({
      url: `${BASE}/zh${r}`,
      lastModified: now,
      alternates: { languages: { en: `${BASE}${r || '/'}`, 'zh-CN': `${BASE}/zh${r}` } },
    });
  }
  return entries;
}
