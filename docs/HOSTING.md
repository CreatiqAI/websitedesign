# Hosting & deployment

## Recommended: Vercel

1. Push the repo to GitHub.
2. Visit https://vercel.com/new and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Environment variables (in Project Settings → Environment Variables):
   - `NEXT_PUBLIC_FORM_ENDPOINT` — Formspree URL or your own endpoint. Leave empty to fall back to `mailto:`.
   - `NEXT_PUBLIC_BAIDU_VERIFICATION` — paste the code from Baidu Webmaster Tools (Step 4 below).
5. Deploy. Subsequent pushes auto-deploy.

## Custom domain

1. Buy a domain (any registrar — Cloudflare, Namecheap, Hover are good).
2. In Vercel → Settings → Domains, add the domain.
3. Set the DNS records Vercel shows (A or CNAME).
4. SSL provisions automatically.

## Submit to Google

1. Visit https://search.google.com/search-console, add the property (Domain).
2. Verify ownership (DNS TXT record).
3. Submit `https://<your-domain>/sitemap.xml`.

## Submit to Baidu (for the Chinese audience)

1. Register at https://ziyuan.baidu.com.
2. Add your site, verify via the meta tag method.
3. Copy the verification code into `NEXT_PUBLIC_BAIDU_VERIFICATION` env var and redeploy.
4. Submit `https://<your-domain>/sitemap.xml` in Baidu's "普通收录" tool.
5. Note: Baidu indexes the SSR'd Chinese routes (`/zh/*`) — this is intentional.

## Alternative hosting

- **Cloudflare Pages** — true unmetered bandwidth on free tier. Use `@cloudflare/next-on-pages` adapter.
- **Netlify** — works well; install `@netlify/plugin-nextjs`.

Avoid shared cPanel / no-Node hosting.

## Performance targets to verify after deploy

Run https://pagespeed.web.dev/ on each page (EN + 中). Target: ≥ 92 mobile / ≥ 98 desktop Performance, ≥ 95 SEO, ≥ 95 Accessibility, ≥ 95 Best Practices.

## Music files

Drop royalty-free ambient mp3s into `public/audio/` matching the filenames in `src/content/music.json`. Recommended: Pixabay (CC0) or Mixkit Free Music. Loudness around -18 LUFS.
