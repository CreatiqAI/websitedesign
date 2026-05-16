# Lumina · 灵境 — Design Spec

**Date:** 2026-05-16
**Scope:** Frontend-only build of a high-end bilingual website for a spiritual/holistic healing center serving premium clientele.
**Status:** Approved for implementation planning.

---

## 1. Brief Recap

A 3–4 page bilingual (EN / 简体中文) marketing site for a high-end healing center. The site must feel premium, animated, and ceremonial — emotionally aligned with the sintra.ai reference (cosmic gradients, smooth scroll choreography, glassmorphism, modern motion) but translated into a mystical/spiritual register.

**Hard requirements pulled from the client brief:**
- 3–4 pages (Home, About, Services, Contact)
- Scroll-driven animations on the landing page
- Background music with an elegant on/off toggle
- Pixel-perfect responsive (mobile and desktop both correct, no overflow, no clipped text)
- Lazy loading throughout
- Basic SEO (Google + Baidu) including meta tags, structured data, sitemap, hreflang
- Speed optimization (Lighthouse ≥ 92 mobile / 98 desktop)
- Source code delivered to client at the end
- A simple CMS-friendly content layer **(architecture only — the CMS itself is deferred to a later phase)**
- Bilingual EN + 简体中文 with route-based locales

**Out of scope for this phase:**
- The actual CMS (Sanity Studio) — architecture is CMS-ready, the studio is not built
- Booking system integration — Contact page uses a simple form (`mailto:` or Formspree placeholder)
- Real brand assets — we use a placeholder brand the client can replace
- Real photography — we list image prompts in `docs/IMAGE_PROMPTS.md` for image2.0 generation
- Real ambient audio — we ship 3 royalty-free placeholders the client can swap

---

## 2. Brand (Placeholder)

| Field | Value |
|---|---|
| Name (EN) | **Lumina** |
| Name (中) | **灵境** (líng jìng — "realm of the spirit") |
| Combined wordmark | **Lumina · 灵境** |
| Tagline (EN) | *Where stillness becomes light.* |
| 标语 (中) | *於靜，見光。* |
| Token in code | `BRAND.name`, `BRAND.tagline.en`, `BRAND.tagline.zh` (single source in `src/content/brand.ts`) |

**Replacement workflow:** the client edits `src/content/brand.ts` and `src/content/{en,zh}.json`. No component file changes required.

**Voice:**
- English: poetic, restrained, present-tense, ceremonial. Short sentences. *"Step inside. Breathe once. The world quiets."*
- 中文：留白、靜謐，半詩半邀請。短句為主，避免直譯英文。

---

## 3. Pages & Information Architecture

### 3.1 Site map

| # | EN URL | 中文 URL | EN title | 中文 title |
|---|---|---|---|---|
| 1 | `/` | `/zh` | Home | 首页 |
| 2 | `/about` | `/zh/about` | The Sanctum | 关于灵境 |
| 3 | `/services` | `/zh/services` | Modalities | 疗愈方式 |
| 4 | `/contact` | `/zh/contact` | Begin | 預約 |

### 3.2 Home (`/` and `/zh`) — the cinematic page

Scroll-driven story. Each section snaps to roughly one viewport tall on desktop; on mobile sections stack naturally and pinned effects unpin.

| Order | Section | Content | Key motion |
|---|---|---|---|
| 1 | **Hero** | Wordmark + tagline + small "Begin" CTA | `Aurora` background, `Orb` centerpiece slowly rotating, `SplitText` reveal on tagline, soft particle drift |
| 2 | **Philosophy** | One short paragraph philosophy + one pull-quote | Pinned section; text mask reveals as user scrolls; parallax mist |
| 3 | **Modalities preview** | 3 of the 6 modalities (see §3.4) featured here with icon + name + 1-line teaser, link to `/services` | `ChromaGrid` cards stagger-fade up; cursor-following glow on hover |
| 4 | **Testimonials** | 3 client testimonials (anonymised — initials + city) | `CardSwap` 3D stacked rotation as user scrolls |
| 5 | **Begin CTA** | Single ember-gold magnetic button to `/contact` | `Magnet` wrapper with pulse |
| 6 | **Footer** | Brand mark · brief address · social row · © | Subtle starfield parallax |

### 3.3 About (`/about`, `/zh/about`)

- Hero strip: large editorial photo of the space + heading
- Origin story (2–3 short paragraphs)
- Founder / lead practitioner card with portrait + bio + credentials
- Space gallery (4–6 images, lazy-loaded with `ScrollReveal`)
- Values triplet (e.g., Presence · Care · Discretion)
- Footer CTA back to `/contact`

### 3.4 Services / Modalities (`/services`, `/zh/services`)

- Hero strip with section heading + 1-line intro
- Grid of modality cards. Initial list (placeholder, easily editable):
  1. Sound Healing — 声波疗愈
  2. Reiki — 灵气
  3. Breathwork — 呼吸疗法
  4. Meditation Guidance — 冥想引导
  5. Crystal Therapy — 水晶疗愈
  6. Energy Alignment — 能量调和
- Each card: name, 1-sentence description, duration, "Inquire" link to `/contact?modality=...`
- Cards open an inline expanded view (no separate page) for fuller description + benefits — `framer-motion layout` animates the expansion
- Subtle aurora gradient differs per card (warm gold, cool teal, violet, etc.) — gives the grid visual rhythm

### 3.5 Contact / Begin (`/contact`, `/zh/contact`)

- Hero strip with heading + invitation copy
- Inquiry form: name, email, phone (optional), modality interest (dropdown, pre-filled from query param), preferred date (optional), message
- Submission: `POST` to a configurable URL via `NEXT_PUBLIC_FORM_ENDPOINT` env var (Formspree free tier is the default suggestion in `docs/HOSTING.md`). If the env var is empty, the form opens a pre-filled `mailto:` with the brand inbox as the recipient — no broken state ever.
- Location card: address + opening hours + map link (Google Maps in EN, 高德/Baidu Map in 中)
- Social row: Instagram, 小红书 (Xiaohongshu), WeChat (QR popover), TikTok
- Subtle confirmation animation on form submit (no full-page reload)

---

## 4. Visual System

### 4.1 Color tokens (CSS variables exposed in Tailwind)

```css
--ink-night:        #0A0A14;   /* canvas base */
--ink-deep:         #14132A;   /* cards, deeper layer */
--violet-aurora:    #3E2F62;   /* primary mid */
--lavender-light:   #B197FC;   /* highlights, glow */
--teal-ethereal:    #8CD6CB;   /* secondary accent */
--gold-champagne:   #D4B27D;   /* premium accent, CTAs */
--gold-ember:       #B5915C;   /* darker gold for hover */
--pearl:            #F5EFE6;   /* light text */
--mist:             rgba(245,239,230,0.08); /* glass surfaces */
```

Contrast: pearl on ink-night = 14.8:1 (AAA). Gold CTAs verified AA+ on ink-deep.

### 4.2 Typography

| Role | Family | Loading |
|---|---|---|
| Headlines (EN) | **Fraunces** (variable serif) | `next/font/google` self-hosted, subset latin |
| Headlines (中) | **Noto Serif SC** | `next/font/google` self-hosted, subset chinese-simplified |
| Body (EN + 中) | **Inter** | `next/font/google` self-hosted |
| Display italic | **Fraunces** italic, large sizes | same |

All headings use `clamp()` fluid scale. No fixed-pixel H1–H3.

### 4.3 Motion principles (non-negotiable)

1. **Breathe, don't bounce.** Default ease: `cubic-bezier(0.22, 1, 0.36, 1)`. No springy overshoot.
2. **Slow rhythm.** Reveal duration default `1.2s`, parallax movement ≤ ±40px.
3. **Depth through layers.** Background drifts slower than midground; midground slower than foreground.
4. **Reduced motion is mandatory.** `prefers-reduced-motion: reduce` → all transforms replaced by opacity-only fades; `Orb` stops rotating; `Aurora` becomes static gradient.

### 4.4 React Bits component mapping (MIT, installed via `jsrepo`, source owned in `src/components/reactbits/`)

| Use | Component | Notes |
|---|---|---|
| Site-wide animated background | `Aurora` | Tuned to violet → teal → gold |
| Hero centerpiece | `Orb` | Procedural — no `.glb` asset required. Lazy-loaded. Mobile fallback to static PNG below 768px. |
| Ambient floating motes | `Particles` | Low density, gold tinted |
| Section transition overlay | `Silk` or `Iridescence` | Subtle, behind cards |
| Tagline letter reveal | `SplitText` or `BlurText` | Letter-by-letter blur-in |
| Section heading on scroll | `ScrollReveal` + `ScrollFloat` | Mask reveal as element enters viewport |
| Brand wordmark shimmer | `ShinyText` or `GradientText` | Gold → lavender gradient sweep |
| Testimonial type emphasis | `VariableProximity` | Letter weight shifts near cursor |
| CTA buttons | `Magnet` | Wrapped around custom gold ember button |
| Music toggle button | `FluidGlass` | Glassmorphic circle, bottom-right |
| Modalities grid | `ChromaGrid` | Per-card colored glow follows cursor |
| Testimonials carousel | `CardSwap` | 3D stacked rotation on scroll |

### 4.5 Hero 3D strategy

- Phase 1: use React Bits `Orb` (procedural, ~30KB JS for Three.js core, no asset weight).
- Phase 2 (optional, post-handoff): swap to a custom crystal `.glb` via `ModelViewer` if client wants more brand-specific.
- Below 768px: dynamic-import skipped, `<Image>` static fallback PNG used. Saves ≥ 200KB JS on mobile.

---

## 5. Responsive Contract (Hard Non-Negotiable)

| Aspect | Rule |
|---|---|
| Breakpoints | Tailwind defaults: `sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536` |
| Container | `max-w-[1440px]` with fluid padding `px-6 md:px-10 lg:px-16` |
| Type scale | `clamp(min, fluid, max)` for all H1–H3; no fixed `px` |
| Grids | Card grids collapse `1 col → 2 col (md) → 3 col (lg)` with explicit gap per breakpoint |
| Images | `next/image` with explicit `sizes` per breakpoint; never fixed pixel widths |
| Hero 3D | Static PNG fallback below `md` (768px) |
| Music toggle | Fixed bottom-right with `env(safe-area-inset-*)` for iOS notch / home bar |
| Mobile nav | Full-screen aurora menu; tap targets ≥ 44×44pt |
| Manual QA matrix (before handoff) | iPhone SE 375 · iPhone 14 Pro 393 · iPad mini 768 · iPad Pro 1024 · MacBook 1440 · 4K 2560. Every page, every section, no horizontal scroll, no clipped text, no overlap. |

---

## 6. Bilingual (i18n) Strategy

- **Route-based locales**, no middleware redirects. `/` = EN, `/zh` = 中文. Cleaner for Baidu indexing.
- **Dictionaries**: `src/content/en.json` + `src/content/zh.json`, typed via shared `Dictionary` interface so missing keys are TS compile errors.
- **Lang pill in header** navigates to the mirrored route preserving the current path (`/about` ↔ `/zh/about`).
- `<html lang="en">` or `<html lang="zh-CN">` set per-route via `app/layout.tsx` and `app/zh/layout.tsx`.
- `hreflang` alternate links auto-injected in metadata for each page pair.
- Why not param-based or middleware-based: simpler crawler story, no flicker, easier mental model for the future CMS.

---

## 7. Background Music

| Aspect | Decision |
|---|---|
| Tracks | 3 royalty-free ambient placeholders (Pixabay/Mixkit), client swaps later |
| Track list source | `src/content/music.json` (shape mirrors a future CMS response) |
| Initial state | **Muted.** Browser autoplay policy forbids unmuted autoplay. |
| First-load prompt | Elegant text "Enable ambience" pill near music toggle; fades 6s after first user interaction whether accepted or not |
| Toggle UI | `FluidGlass` circular button (~56px) + small adjacent chevron button (~24px) that opens the tray, both bottom-right with safe-area inset. Same UX on desktop and mobile — no long-press, no hover-only behavior. |
| Toggle visual state | Muted: soft pulse outline. Playing: golden ring + subtle bloom. |
| Expanded tray | Opens upward from the chevron, contains: track list (titles from `music.json`), volume slider, close button. Dismisses on outside click / Esc. |
| Default volume | 0.35 |
| Cross-fade between tracks | 2s linear |
| Persistence | `localStorage` keys: `lumina.audio.muted`, `lumina.audio.volume`, `lumina.audio.trackIndex` |
| Accessibility | `aria-pressed`, readable label per locale, keyboard focus ring |

---

## 8. SEO & Performance

### 8.1 SEO

- Per-page `generateMetadata()`: title, description, OG image, Twitter card, canonical URL, alternate hreflang.
- **JSON-LD structured data** (server-rendered):
  - `LocalBusiness` + `HealthAndBeautyBusiness` on Home
  - `Service` schema on each modality card (rendered as a list on `/services`)
  - `BreadcrumbList` on inner pages
- **Sitemap.xml** auto-generated at `/sitemap.xml` listing both locales.
- **robots.txt** auto-generated, allow all, sitemap reference.
- **Baidu specifics**: verification meta-tag slot in `app/zh/layout.tsx`. Chinese routes are server-rendered (Baidu spider has limited JS evaluation). Sitemap submission to Baidu Webmaster Tools documented in `docs/HOSTING.md`.
- **OG images**: one per locale, 1200×630, stored in `public/og/`. Generated via image2.0 (prompts in `IMAGE_PROMPTS.md`).

### 8.2 Performance budget

| Metric | Target |
|---|---|
| Home initial JS (gzipped) | ≤ 180 KB |
| Other pages initial JS | ≤ 100 KB |
| LCP (mobile, 4G) | ≤ 2.5 s |
| CLS | ≤ 0.05 |
| INP | ≤ 200 ms |
| Lighthouse Performance | ≥ 92 mobile / ≥ 98 desktop |
| Lighthouse SEO | ≥ 95 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Best Practices | ≥ 95 |

### 8.3 Optimization techniques applied

- AVIF → WebP → JPG fallback chain via `next/image`
- Hero LCP image preloaded
- `next/font/google` self-hosted with `display: swap`, subset to actually-used glyph ranges
- Heavy components (`Orb`, `Particles`, `CardSwap`, `Aurora` 3D layer) dynamically imported with `ssr: false` and IntersectionObserver triggers
- Route-segment code splitting (Next.js default)
- Prefetch on hover/intersection for in-app nav

---

## 9. Accessibility

- Semantic HTML with single H1 per page and landmark roles (`<header>`, `<nav>`, `<main>`, `<footer>`).
- Visible focus indicators (gold ember ring) on all keyboard-tabbable elements.
- `prefers-reduced-motion` honored globally (see §4.3).
- Music toggle: `aria-pressed`, label in active locale.
- Color contrast verified AAA for body text, AA for large text and UI components.
- All images have `alt` text (per-locale strings in dictionaries).
- Form labels properly associated, error states announced via `aria-live`.

---

## 10. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | Best SEO, image opt, easy bilingual routing, CMS-friendly |
| Styling | **Tailwind CSS v4** + CSS variables | Token-driven design system, easy theming |
| Animation (declarative) | **Framer Motion** | Component reveals, stagger, layout animations |
| Animation (scroll-driven) | **GSAP + ScrollTrigger** | Pinned sections, scroll choreography on Home |
| Smooth scroll | **Lenis** | Buttery scroll, reduced-motion fallback |
| 3D | **React Three Fiber + Drei** (via React Bits `Orb`) | Hero centerpiece; lazy-loaded |
| Components | **React Bits** (jsrepo-installed, MIT) | Source-owned animated components |
| Forms | Native HTML + lightweight handler | No heavy form lib needed |
| Package manager | **pnpm** | Fast, deterministic |
| Linter / formatter | ESLint + Prettier | Standard |
| Pre-commit | Husky + lint-staged | Quality gate |

---

## 11. File Structure

```
lumina/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # root: fonts, metadata, Aurora bg, MusicProvider
│   │   ├── page.tsx                # Home (EN)
│   │   ├── about/page.tsx
│   │   ├── services/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── zh/
│   │   │   ├── layout.tsx          # zh-specific lang + metadata
│   │   │   ├── page.tsx            # Home (中)
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── manifest.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── LangPill.tsx
│   │   │   └── MusicPlayer.tsx
│   │   ├── sections/
│   │   │   ├── home/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Philosophy.tsx
│   │   │   │   ├── ModalitiesPreview.tsx
│   │   │   │   ├── Testimonials.tsx
│   │   │   │   └── BeginCTA.tsx
│   │   │   ├── about/...
│   │   │   ├── services/...
│   │   │   └── contact/...
│   │   ├── reactbits/              # source-owned from jsrepo
│   │   └── ui/                     # Button, GlassCard, Container primitives
│   ├── content/
│   │   ├── brand.ts                # BRAND constant (name, tagline, socials)
│   │   ├── en.json                 # all EN copy
│   │   ├── zh.json                 # all 中文 copy
│   │   └── music.json              # track list
│   ├── lib/
│   │   ├── i18n.ts
│   │   ├── motion.ts               # eased curves, durations, presets
│   │   ├── seo.ts                  # metadata builders, JSON-LD
│   │   └── music-context.tsx       # play/pause/track state + localStorage
│   └── styles/
│       └── globals.css             # CSS vars, Tailwind layers
├── public/
│   ├── audio/                      # 3 ambient placeholder mp3s
│   ├── images/                     # WebP/AVIF originals
│   └── og/                         # OG card per locale
├── docs/
│   ├── README.md                   # setup, dev, build, deploy
│   ├── IMAGE_PROMPTS.md            # all image2.0 prompts
│   ├── HOSTING.md                  # Vercel deploy + DNS + Baidu submission
│   └── EDITING_COPY.md             # how to change text without me
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc
├── package.json
└── pnpm-lock.yaml
```

---

## 12. CMS-Ready Architecture (not built this phase)

- All copy lives in `src/content/*.json`. Components consume via a typed `getDictionary(locale)` helper.
- Later swap: implement a Sanity/Strapi/Payload adapter that returns the same `Dictionary` shape. Components don't change.
- Future admin path: Sanity Studio mounted at `/studio` (~1 day work in phase 2).
- `music.json` shape mirrors what a future CMS would return (same field names) — trivial swap.

---

## 13. Hosting Recommendation

Primary recommendation in `docs/HOSTING.md`:

- **Vercel (Pro $20/mo)** — best Next.js DX, NVMe edge cache, unmetered bandwidth on Pro, automatic image optimization. Free tier works until ~100K visits/mo.
- **Cloudflare Pages** — alt; true unmetered bandwidth, NVMe edge, slightly more Next.js setup.
- **Netlify** — equivalent to Vercel, slightly worse Next.js DX.

Avoid: shared cPanel hosting (no Node), generic Hostinger basic (cold-starts).

---

## 14. Handoff Deliverables

1. Full source code committed to git
2. `docs/README.md` — setup (`pnpm install && pnpm dev`), build, deploy
3. `docs/IMAGE_PROMPTS.md` — every image2.0 prompt with aspect ratio + mood notes
4. `docs/HOSTING.md` — Vercel deploy walkthrough, DNS setup, Baidu Webmaster submission
5. `docs/EDITING_COPY.md` — how to change text/swap music without a developer
6. License file (MIT default unless client specifies otherwise)
7. Three royalty-free ambient audio placeholders in `public/audio/`
8. Manual QA checklist completed (per §5 device matrix)

---

## 15. Success Criteria

The build is complete when:

- [ ] All 8 routes render without console errors (4 EN + 4 中)
- [ ] All §5 device sizes pass manual QA — no horizontal scroll, no clipping, no overlap
- [ ] Lighthouse mobile + desktop hit §8.2 targets on every page
- [ ] `prefers-reduced-motion: reduce` disables all transforms; site still beautiful
- [ ] Music toggle works on first interaction (not blocked by autoplay policy), state persists across sessions and across language switch
- [ ] Language pill switches `/x` ↔ `/zh/x` preserving route
- [ ] Sitemap, robots.txt, hreflang, JSON-LD all validate (Google Rich Results Test passes)
- [ ] All `docs/*.md` exist with non-placeholder content
- [ ] Source builds cleanly on `pnpm build` with no errors and only acceptable warnings

---

## 16. Open Questions / Deferred Decisions

| Topic | Status | Notes |
|---|---|---|
| Real brand name / logo | **Deferred** | Using `Lumina · 灵境` placeholder. Single find-and-replace via `src/content/brand.ts`. |
| Real photos | **Deferred** | Image prompts in `docs/IMAGE_PROMPTS.md` for image2.0 generation. |
| Real testimonial copy | **Deferred** | 3 placeholder testimonials, easily edited in `content/{en,zh}.json`. |
| Booking system | **Deferred** | Form posts to env-configurable endpoint (`NEXT_PUBLIC_FORM_ENDPOINT`). Default = `mailto:`. |
| CMS (Sanity Studio) | **Deferred to Phase 2** | Architecture is ready; studio not built. |
| Custom 3D `.glb` crystal | **Deferred** | Phase 1 uses procedural `Orb`. Custom asset optional in phase 2. |
| Real ambient audio | **Deferred** | 3 royalty-free placeholders shipped; client swaps via `public/audio/` + `music.json`. |

---

*End of spec. Implementation plan will follow via the `writing-plans` skill.*
