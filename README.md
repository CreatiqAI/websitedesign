# Lumina · 灵境

A bilingual (EN / 简体中文) marketing site for a high-end spiritual healing center. Built with Next.js 15, TypeScript, Tailwind CSS v4, and React Bits animation components.

## Quick start

```bash
pnpm install
pnpm dev
```

Visit http://localhost:3000 (EN) and http://localhost:3000/zh (中文).

## Scripts

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm start` — run production build locally
- `pnpm test` — run Vitest test suite
- `pnpm test:watch` — watch mode
- `pnpm format` — Prettier all files

## Editing content

All copy lives in `src/content/en.json` and `src/content/zh.json`. Brand constants (name, contact, socials) live in `src/content/brand.ts`. Music tracks listed in `src/content/music.json` and the actual mp3s in `public/audio/`. See `docs/EDITING_COPY.md` for non-developer instructions.

## Deployment

See `docs/HOSTING.md` for Vercel deploy walkthrough, DNS setup, and Baidu/Google submission.

## Stack

Next.js 15 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger · Lenis · React Three Fiber + Drei · React Bits · Vitest

## License

MIT (or whatever your client prefers — replace this section).
