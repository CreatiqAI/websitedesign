# Lumina · 灵境 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready bilingual (EN / 简体中文) Next.js 15 marketing site for a high-end spiritual healing center, with scroll-driven animations, background music, full responsiveness, and CMS-ready content architecture.

**Architecture:** Next.js 15 App Router with route-based locales (`/` for EN, `/zh` for 中文). All copy lives in JSON dictionaries consumed via a typed loader. React Bits animation components are source-installed into `src/components/reactbits/` so we own and tune them. Heavy 3D / motion lazy-loads via `dynamic()` with intersection triggers. Background music handled by a `MusicProvider` context with `localStorage` persistence. Styling uses Tailwind CSS v4 with CSS-variable design tokens.

**Tech Stack:** Next.js 15 · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger · Lenis · React Three Fiber + Drei (via React Bits Orb) · Vitest + Testing Library · ESLint + Prettier + Husky + lint-staged · pnpm.

**Reference spec:** `docs/superpowers/specs/2026-05-16-lumina-sanctum-design.md` — the source of truth for design decisions. This plan implements it task-by-task.

---

## Phase 0 — Bootstrap

### Task 0.1: Scaffold Next.js 15 + TypeScript project at repo root

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `next-env.d.ts`, `postcss.config.mjs`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `.eslintrc.json`, `public/`

- [ ] **Step 1: Run scaffold**

```bash
cd c:/Users/USER/OneDrive/Desktop/Portfolio
pnpm dlx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --no-turbopack
```
When prompted to overwrite/proceed in non-empty dir, accept. Choose defaults for remaining prompts.

- [ ] **Step 2: Verify dev server boots**

```bash
pnpm dev
```
Expected: Next.js dev server starts on `http://localhost:3000` showing default Next.js welcome page. Stop with Ctrl+C.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js 15 + TS + Tailwind"
```

---

### Task 0.2: Pin pnpm + add engines field

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Add engines + packageManager**

In `package.json`, add at the top level (alongside `"name"`):
```json
"packageManager": "pnpm@9.12.0",
"engines": {
  "node": ">=20.0.0"
}
```

- [ ] **Step 2: Commit**

```bash
git add package.json
git commit -m "chore: pin pnpm and Node engine"
```

---

### Task 0.3: Install runtime dependencies

**Files:**
- Modify: `package.json`, `pnpm-lock.yaml`

- [ ] **Step 1: Install motion + 3D libraries**

```bash
pnpm add framer-motion gsap @gsap/react @studio-freight/lenis three @react-three/fiber @react-three/drei
```

- [ ] **Step 2: Install utility libraries**

```bash
pnpm add clsx tailwind-merge
```

- [ ] **Step 3: Install dev dependencies (testing + tooling)**

```bash
pnpm add -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitejs/plugin-react husky lint-staged prettier prettier-plugin-tailwindcss @types/three
```

- [ ] **Step 4: Verify install**

```bash
pnpm install
```
Expected: lockfile updated, no errors.

- [ ] **Step 5: Commit**

```bash
git add package.json pnpm-lock.yaml
git commit -m "chore: install runtime + dev dependencies"
```

---

### Task 0.4: Configure Prettier

**Files:**
- Create: `.prettierrc.json`, `.prettierignore`

- [ ] **Step 1: Create `.prettierrc.json`**

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

- [ ] **Step 2: Create `.prettierignore`**

```
node_modules
.next
out
build
dist
public
pnpm-lock.yaml
```

- [ ] **Step 3: Add format scripts to `package.json`**

In `"scripts"`, add:
```json
"format": "prettier --write .",
"format:check": "prettier --check ."
```

- [ ] **Step 4: Run format**

```bash
pnpm format
```
Expected: files reformatted, no errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: configure Prettier with Tailwind plugin"
```

---

### Task 0.5: Configure Husky + lint-staged pre-commit

**Files:**
- Create: `.husky/pre-commit`
- Modify: `package.json`

- [ ] **Step 1: Initialize Husky**

```bash
pnpm exec husky init
```

- [ ] **Step 2: Replace `.husky/pre-commit` contents**

```bash
pnpm exec lint-staged
```

- [ ] **Step 3: Add lint-staged config to `package.json`**

At top level of `package.json`:
```json
"lint-staged": {
  "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
  "*.{json,md,css}": ["prettier --write"]
}
```

- [ ] **Step 4: Verify hook works**

```bash
git add .husky package.json
git commit -m "chore: add husky pre-commit with lint-staged"
```
Expected: pre-commit hook runs and passes (no staged files needing fixes).

---

### Task 0.6: Configure Vitest

**Files:**
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Modify: `package.json`, `tsconfig.json`

- [ ] **Step 1: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
    css: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

- [ ] **Step 2: Create `vitest.setup.ts`**

```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 3: Add test scripts to `package.json`**

```json
"test": "vitest run",
"test:watch": "vitest",
"test:ui": "vitest --ui"
```

- [ ] **Step 4: Add types reference to `tsconfig.json`**

In `compilerOptions.types`, add `"vitest/globals"` and `"@testing-library/jest-dom"`. Full `types` array:
```json
"types": ["vitest/globals", "@testing-library/jest-dom"]
```

- [ ] **Step 5: Write smoke test to verify config**

Create `src/lib/__tests__/smoke.test.ts`:
```ts
import { describe, it, expect } from 'vitest';

describe('vitest setup', () => {
  it('runs', () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 6: Run tests**

```bash
pnpm test
```
Expected: 1 test passes.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: configure Vitest with jsdom + RTL"
```

---

## Phase 1 — Design Tokens & Global Styles

### Task 1.1: Define CSS color tokens in globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Replace the file contents**

```css
@import 'tailwindcss';

@layer base {
  :root {
    --ink-night: #0a0a14;
    --ink-deep: #14132a;
    --violet-aurora: #3e2f62;
    --lavender-light: #b197fc;
    --teal-ethereal: #8cd6cb;
    --gold-champagne: #d4b27d;
    --gold-ember: #b5915c;
    --pearl: #f5efe6;
    --mist: rgba(245, 239, 230, 0.08);

    --ease-breathe: cubic-bezier(0.22, 1, 0.36, 1);
    --duration-reveal: 1200ms;
  }

  html {
    background-color: var(--ink-night);
    color: var(--pearl);
    color-scheme: dark;
  }

  body {
    min-height: 100vh;
    overflow-x: hidden;
    font-feature-settings: 'liga', 'kern';
  }

  /* Focus ring */
  :focus-visible {
    outline: 2px solid var(--gold-champagne);
    outline-offset: 3px;
    border-radius: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}

@theme {
  --color-ink-night: var(--ink-night);
  --color-ink-deep: var(--ink-deep);
  --color-violet-aurora: var(--violet-aurora);
  --color-lavender-light: var(--lavender-light);
  --color-teal-ethereal: var(--teal-ethereal);
  --color-gold-champagne: var(--gold-champagne);
  --color-gold-ember: var(--gold-ember);
  --color-pearl: var(--pearl);
}
```

- [ ] **Step 2: Verify dev server still renders**

```bash
pnpm dev
```
Expected: site loads with near-black background, light text. No errors. Ctrl+C to stop.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "feat(styles): add Aurora Sanctum color tokens + reduced motion"
```

---

### Task 1.2: Configure self-hosted fonts via next/font

**Files:**
- Create: `src/lib/fonts.ts`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create `src/lib/fonts.ts`**

```ts
import { Fraunces, Inter, Noto_Serif_SC } from 'next/font/google';

export const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  axes: ['opsz', 'SOFT'],
});

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const notoSerifSC = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-serif-sc',
  preload: false,
});
```

- [ ] **Step 2: Replace `src/app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { fraunces, inter, notoSerifSC } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lumina · 灵境 — Where stillness becomes light',
  description: 'A sanctuary for sound, breath, and presence.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${notoSerifSC.variable}`}>
      <body className="font-[var(--font-inter)] antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Map fonts in globals.css**

Add inside `@theme` block in `src/app/globals.css`:
```css
  --font-serif: var(--font-fraunces);
  --font-sans: var(--font-inter);
  --font-serif-cjk: var(--font-noto-serif-sc);
```

- [ ] **Step 4: Verify**

```bash
pnpm dev
```
Expected: page loads with Inter body font visible. Ctrl+C.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(fonts): self-host Fraunces, Inter, Noto Serif SC via next/font"
```

---

### Task 1.3: Add cn() className utility

**Files:**
- Create: `src/lib/cn.ts`, `src/lib/__tests__/cn.test.ts`

- [ ] **Step 1: Write failing test**

Create `src/lib/__tests__/cn.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { cn } from '../cn';

describe('cn', () => {
  it('joins truthy class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('skips falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });

  it('merges Tailwind classes deterministically', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });
});
```

- [ ] **Step 2: Run test, verify failure**

```bash
pnpm test cn
```
Expected: FAIL — cannot find module `../cn`.

- [ ] **Step 3: Implement**

Create `src/lib/cn.ts`:
```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 4: Run test, verify pass**

```bash
pnpm test cn
```
Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(lib): add cn() className utility"
```

---

### Task 1.4: Add motion presets

**Files:**
- Create: `src/lib/motion.ts`

- [ ] **Step 1: Create `src/lib/motion.ts`**

```ts
import type { Variants, Transition } from 'framer-motion';

export const EASE_BREATHE: Transition['ease'] = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.4,
  medium: 0.8,
  slow: 1.2,
  ceremonial: 1.8,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE_BREATHE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.medium, ease: EASE_BREATHE } },
};

export const staggerChildren: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(lib): add Framer Motion easing + variants presets"
```

---

## Phase 2 — Content Dictionaries & i18n

### Task 2.1: Define brand constant

**Files:**
- Create: `src/content/brand.ts`

- [ ] **Step 1: Create `src/content/brand.ts`**

```ts
export const BRAND = {
  name: 'Lumina',
  nameZh: '灵境',
  combined: 'Lumina · 灵境',
  tagline: {
    en: 'Where stillness becomes light.',
    zh: '於靜，見光。',
  },
  email: 'hello@lumina-sanctum.com',
  phone: '+60 12 345 6789',
  address: {
    en: '24 Jalan Telawi, Bangsar Baru, 59100 Kuala Lumpur',
    zh: '吉隆坡孟沙 24 Jalan Telawi, 59100',
  },
  hours: {
    en: 'Tue – Sun · 10:00 – 20:00',
    zh: '週二至週日 · 10:00 – 20:00',
  },
  socials: {
    instagram: 'https://instagram.com/lumina.sanctum',
    xiaohongshu: 'https://xiaohongshu.com/user/lumina.sanctum',
    wechat: 'lumina_sanctum_wx',
    tiktok: 'https://tiktok.com/@lumina.sanctum',
  },
} as const;
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(content): add brand constant"
```

---

### Task 2.2: Define Dictionary interface

**Files:**
- Create: `src/content/dictionary.ts`

- [ ] **Step 1: Create `src/content/dictionary.ts`**

```ts
export type Locale = 'en' | 'zh';

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
  };
  home: {
    heroTagline: string;
    heroCta: string;
    philosophyHeading: string;
    philosophyBody: string;
    philosophyPullQuote: string;
    modalitiesHeading: string;
    modalitiesIntro: string;
    modalitiesViewAll: string;
    testimonialsHeading: string;
    beginHeading: string;
    beginBody: string;
    beginCta: string;
  };
  about: {
    heroHeading: string;
    heroSubheading: string;
    originHeading: string;
    originBody: string;
    founderHeading: string;
    founderName: string;
    founderBio: string;
    founderCredentials: string;
    valuesHeading: string;
    values: { title: string; body: string }[];
    galleryHeading: string;
  };
  services: {
    heroHeading: string;
    heroSubheading: string;
    inquireCta: string;
    items: {
      slug: string;
      name: string;
      teaser: string;
      duration: string;
      description: string;
      benefits: string[];
    }[];
  };
  contact: {
    heroHeading: string;
    heroSubheading: string;
    form: {
      name: string;
      email: string;
      phone: string;
      modality: string;
      modalityPlaceholder: string;
      date: string;
      message: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
    };
    locationHeading: string;
    addressLabel: string;
    hoursLabel: string;
    socialsHeading: string;
  };
  testimonials: { quote: string; attribution: string }[];
  footer: {
    rights: string;
    credit: string;
  };
  music: {
    enablePrompt: string;
    toggleAriaPlay: string;
    toggleAriaPause: string;
    trayHeading: string;
    volume: string;
    close: string;
  };
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(content): add Dictionary type interface"
```

---

### Task 2.3: Author EN dictionary

**Files:**
- Create: `src/content/en.json`

- [ ] **Step 1: Create `src/content/en.json`**

```json
{
  "nav": {
    "home": "Home",
    "about": "The Sanctum",
    "services": "Modalities",
    "contact": "Begin"
  },
  "home": {
    "heroTagline": "Where stillness becomes light.",
    "heroCta": "Begin",
    "philosophyHeading": "A quieter return to yourself",
    "philosophyBody": "Lumina is a small sanctuary for sound, breath, and presence. Treatments are unhurried. Sessions are private. Nothing here asks anything of you.",
    "philosophyPullQuote": "The work of healing is the work of remembering you were never broken.",
    "modalitiesHeading": "Modalities",
    "modalitiesIntro": "Six ways to come back to your body.",
    "modalitiesViewAll": "View all modalities",
    "testimonialsHeading": "From our guests",
    "beginHeading": "Begin your session",
    "beginBody": "We respond within one working day.",
    "beginCta": "Begin"
  },
  "about": {
    "heroHeading": "The Sanctum",
    "heroSubheading": "A private space, built around your nervous system.",
    "originHeading": "Origin",
    "originBody": "Lumina began as a single room above a bookshop, opened for friends who had nowhere to land. We grew slowly, by referral, into the practice we are now. Discretion is still our quiet rule.",
    "founderHeading": "The lead practitioner",
    "founderName": "Dr. Anya Lim",
    "founderBio": "Anya trained in sound therapy in Bali and breathwork in Berlin. She has held space for over four hundred guests across a decade of practice.",
    "founderCredentials": "MA Integrative Health · IICT Certified Sound Practitioner · Wim Hof Instructor",
    "valuesHeading": "What guides us",
    "values": [
      { "title": "Presence", "body": "We meet you where you are. We do not rush." },
      { "title": "Care", "body": "Every detail of the room is for your nervous system." },
      { "title": "Discretion", "body": "Your visit is yours. We hold it gently." }
    ],
    "galleryHeading": "The space"
  },
  "services": {
    "heroHeading": "Modalities",
    "heroSubheading": "Six practices, each chosen for depth.",
    "inquireCta": "Inquire about this session",
    "items": [
      {
        "slug": "sound-healing",
        "name": "Sound Healing",
        "teaser": "Crystal bowls, gongs, and tuning forks tuned to your body.",
        "duration": "75 min",
        "description": "Lying still, you receive frequencies that gently re-pattern the nervous system. Many guests describe it as the rest they had been chasing for years.",
        "benefits": ["Deep parasympathetic rest", "Gentle release of held tension", "Mental clarity post-session"]
      },
      {
        "slug": "reiki",
        "name": "Reiki",
        "teaser": "A traditional Japanese energy practice. Touch is light or none at all.",
        "duration": "60 min",
        "description": "Reiki invites your system to do its own work. We hold space; you do less than you think.",
        "benefits": ["Settled mind", "Restored sleep", "Sense of completion"]
      },
      {
        "slug": "breathwork",
        "name": "Breathwork",
        "teaser": "Guided breath patterns to move stuck feeling through the body.",
        "duration": "60 min",
        "description": "A structured session that uses your breath as a doorway. We work in cycles, with quiet music.",
        "benefits": ["Emotional release", "Embodied focus", "Energetic reset"]
      },
      {
        "slug": "meditation-guidance",
        "name": "Meditation Guidance",
        "teaser": "One-to-one mentoring for a sustainable practice.",
        "duration": "50 min",
        "description": "Whether you are starting or refining, we work with what your life actually holds.",
        "benefits": ["A practice that fits your week", "Less performance, more rest", "Practical tools"]
      },
      {
        "slug": "crystal-therapy",
        "name": "Crystal Therapy",
        "teaser": "Stones placed along the body to support intention.",
        "duration": "75 min",
        "description": "An older practice, held lightly. We pair stones to what you are working with this season.",
        "benefits": ["A sense of being held", "Symbolic anchor for change", "Quiet rest"]
      },
      {
        "slug": "energy-alignment",
        "name": "Energy Alignment",
        "teaser": "An integrative session combining hands-on work and stillness.",
        "duration": "90 min",
        "description": "Our deepest offering, weaving multiple modalities into a single ceremony.",
        "benefits": ["Comprehensive reset", "Sustained calm", "Sense of recalibration"]
      }
    ]
  },
  "contact": {
    "heroHeading": "Begin",
    "heroSubheading": "Tell us a little. We will answer with care.",
    "form": {
      "name": "Your name",
      "email": "Email",
      "phone": "Phone (optional)",
      "modality": "Modality",
      "modalityPlaceholder": "Select a modality (optional)",
      "date": "Preferred date (optional)",
      "message": "A note",
      "submit": "Send",
      "submitting": "Sending…",
      "success": "Thank you. We will respond within one working day.",
      "error": "Something went wrong. Please try again or write to us directly."
    },
    "locationHeading": "Where to find us",
    "addressLabel": "Address",
    "hoursLabel": "Hours",
    "socialsHeading": "Elsewhere"
  },
  "testimonials": [
    { "quote": "I have not slept like that in years.", "attribution": "L.W., Kuala Lumpur" },
    { "quote": "Something gentle and final happened.", "attribution": "C.T., Singapore" },
    { "quote": "I cried in the quietest way. Then I felt better than I had in months.", "attribution": "M.S., Penang" }
  ],
  "footer": {
    "rights": "All rights reserved.",
    "credit": "Crafted with care."
  },
  "music": {
    "enablePrompt": "Enable ambience",
    "toggleAriaPlay": "Play ambient music",
    "toggleAriaPause": "Pause ambient music",
    "trayHeading": "Ambience",
    "volume": "Volume",
    "close": "Close"
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(content): add English dictionary"
```

---

### Task 2.4: Author 中文 dictionary

**Files:**
- Create: `src/content/zh.json`

- [ ] **Step 1: Create `src/content/zh.json`**

```json
{
  "nav": {
    "home": "首页",
    "about": "關於灵境",
    "services": "療癒方式",
    "contact": "預約"
  },
  "home": {
    "heroTagline": "於靜，見光。",
    "heroCta": "預約",
    "philosophyHeading": "回到自己，輕柔地",
    "philosophyBody": "灵境是一處靜謐的所在，為聲音、呼吸與當下而設。療程從容，空間私密。在這裡，無需證明，無需追趕。",
    "philosophyPullQuote": "療癒的本質，是想起你從未破碎。",
    "modalitiesHeading": "療癒方式",
    "modalitiesIntro": "六種回到身體的方式。",
    "modalitiesViewAll": "查看全部療癒方式",
    "testimonialsHeading": "客人的話",
    "beginHeading": "預約您的療程",
    "beginBody": "我們將於一個工作日內回覆。",
    "beginCta": "預約"
  },
  "about": {
    "heroHeading": "關於灵境",
    "heroSubheading": "一處私密空間，為您的身心而設。",
    "originHeading": "源起",
    "originBody": "灵境始於書店樓上的一個房間，為當時無處安放的友人開啟。我們在轉介中慢慢成長，至今仍以靜默為原則。",
    "founderHeading": "主理療癒師",
    "founderName": "Anya Lim 博士",
    "founderBio": "Anya 於峇里學習聲音療癒，於柏林修習呼吸功法。十年來，為超過四百位客人提供療程。",
    "founderCredentials": "整合健康碩士 · IICT 認證聲音療癒師 · Wim Hof 認證導師",
    "valuesHeading": "我們的信念",
    "values": [
      { "title": "在場", "body": "我們與您同在此刻，從容不催促。" },
      { "title": "用心", "body": "空間中的每一個細節，皆為您的身心而設。" },
      { "title": "守密", "body": "您的造訪屬於您。我們，靜靜守候。" }
    ],
    "galleryHeading": "空間"
  },
  "services": {
    "heroHeading": "療癒方式",
    "heroSubheading": "六種練習，每一種都選自深處。",
    "inquireCta": "預約此療程",
    "items": [
      {
        "slug": "sound-healing",
        "name": "聲音療癒",
        "teaser": "水晶缽、銅鑼與音叉，與身體共振。",
        "duration": "75 分鐘",
        "description": "靜靜躺下，接收為神經系統溫柔調頻的聲波。許多客人形容，這是他們多年來追尋的休息。",
        "benefits": ["深層放鬆", "釋放積累的張力", "療程後的清明"]
      },
      {
        "slug": "reiki",
        "name": "靈氣",
        "teaser": "源自日本的能量傳統。觸碰輕微，或全然不接觸。",
        "duration": "60 分鐘",
        "description": "靈氣邀請您的系統自行運作。我們守候，您比想像中更少作為。",
        "benefits": ["心緒安定", "恢復睡眠", "完整感"]
      },
      {
        "slug": "breathwork",
        "name": "呼吸療法",
        "teaser": "引導性呼吸，使停滯的情緒在身體中流動。",
        "duration": "60 分鐘",
        "description": "結構化的療程，以呼吸為門。我們以循環方式進行，伴隨靜謐音樂。",
        "benefits": ["情緒釋放", "身體聚焦", "能量重啟"]
      },
      {
        "slug": "meditation-guidance",
        "name": "冥想引導",
        "teaser": "一對一指導，建立可持續的練習。",
        "duration": "50 分鐘",
        "description": "無論是初學或精進，我們從您真實的生活出發。",
        "benefits": ["適合您日常的練習", "少表演，多休息", "實用工具"]
      },
      {
        "slug": "crystal-therapy",
        "name": "水晶療癒",
        "teaser": "依意圖將水晶置於身體之上。",
        "duration": "75 分鐘",
        "description": "一個古老的練習，輕輕承接。我們依您此刻的課題搭配水晶。",
        "benefits": ["被承接的感受", "改變的象徵之錨", "靜謐休息"]
      },
      {
        "slug": "energy-alignment",
        "name": "能量調和",
        "teaser": "整合型療程，結合手作與靜止。",
        "duration": "90 分鐘",
        "description": "我們最深入的療程，將多種方式編織為一場儀式。",
        "benefits": ["全面重置", "持續寧靜", "重新校準之感"]
      }
    ]
  },
  "contact": {
    "heroHeading": "預約",
    "heroSubheading": "告訴我們一些，我們將用心回覆。",
    "form": {
      "name": "姓名",
      "email": "電郵",
      "phone": "電話（選填）",
      "modality": "療癒方式",
      "modalityPlaceholder": "選擇療癒方式（選填）",
      "date": "希望日期（選填）",
      "message": "備註",
      "submit": "送出",
      "submitting": "送出中…",
      "success": "感謝您。我們將於一個工作日內回覆。",
      "error": "出現問題，請再試一次，或直接聯絡我們。"
    },
    "locationHeading": "如何尋得",
    "addressLabel": "地址",
    "hoursLabel": "營業時間",
    "socialsHeading": "其他空間"
  },
  "testimonials": [
    { "quote": "我已多年未曾如此入眠。", "attribution": "L.W.，吉隆坡" },
    { "quote": "某種輕柔而完整的事，發生了。", "attribution": "C.T.，新加坡" },
    { "quote": "我以最安靜的方式落淚。然後，是數月來最舒展的一刻。", "attribution": "M.S.，檳城" }
  ],
  "footer": {
    "rights": "版權所有。",
    "credit": "用心呈獻。"
  },
  "music": {
    "enablePrompt": "開啟氛圍音樂",
    "toggleAriaPlay": "播放氛圍音樂",
    "toggleAriaPause": "暫停氛圍音樂",
    "trayHeading": "氛圍",
    "volume": "音量",
    "close": "關閉"
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(content): add Chinese dictionary"
```

---

### Task 2.5: Implement i18n loader

**Files:**
- Create: `src/lib/i18n.ts`, `src/lib/__tests__/i18n.test.ts`

- [ ] **Step 1: Write failing test**

Create `src/lib/__tests__/i18n.test.ts`:
```ts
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
```

- [ ] **Step 2: Run test, verify failure**

```bash
pnpm test i18n
```
Expected: FAIL — cannot find module.

- [ ] **Step 3: Implement**

Create `src/lib/i18n.ts`:
```ts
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
```

- [ ] **Step 4: Add resolveJsonModule to tsconfig if needed**

Open `tsconfig.json` and ensure `compilerOptions` has:
```json
"resolveJsonModule": true,
"esModuleInterop": true
```

- [ ] **Step 5: Run test, verify pass**

```bash
pnpm test i18n
```
Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(i18n): add dictionary loader + path locale swap"
```

---

## Phase 3 — Primitive UI Components

### Task 3.1: Build Container primitive

**Files:**
- Create: `src/components/ui/Container.tsx`

- [ ] **Step 1: Create file**

```tsx
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16', className)}
      {...props}
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(ui): add Container primitive"
```

---

### Task 3.2: Build Button primitive

**Files:**
- Create: `src/components/ui/Button.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost';

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

type Props = ButtonAsButton | ButtonAsLink;

const base =
  'inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-[transform,background,box-shadow] duration-500 will-change-transform';

const variants: Record<Variant, string> = {
  primary:
    'bg-[color:var(--gold-champagne)] text-[color:var(--ink-night)] shadow-[0_0_30px_rgba(212,178,125,0.25)] hover:bg-[color:var(--gold-ember)] hover:shadow-[0_0_40px_rgba(212,178,125,0.45)]',
  ghost:
    'border border-[color:var(--mist)] bg-transparent text-[color:var(--pearl)] hover:border-[color:var(--gold-champagne)]/60',
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(function Button(
  { variant = 'primary', className, children, ...rest },
  ref,
) {
  const cls = cn(base, variants[variant], className);
  if ('href' in rest && rest.href !== undefined) {
    return (
      <Link href={rest.href} ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
});
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(ui): add Button primitive (button + link variants)"
```

---

### Task 3.3: Build GlassCard primitive

**Files:**
- Create: `src/components/ui/GlassCard.tsx`

- [ ] **Step 1: Create file**

```tsx
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/40 p-6 backdrop-blur-xl md:p-8',
        className,
      )}
      {...props}
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(ui): add GlassCard primitive"
```

---

## Phase 4 — React Bits Components

### Task 4.1: Install jsrepo and configure

**Files:**
- Create: `jsrepo.json`
- Modify: `package.json`

- [ ] **Step 1: Install jsrepo as dev dep**

```bash
pnpm add -D jsrepo
```

- [ ] **Step 2: Create `jsrepo.json`**

```json
{
  "$schema": "https://jsrepo.dev/schema.json",
  "repos": ["github/davidhdev/react-bits"],
  "includeTests": false,
  "paths": {
    "*": "./src/components/reactbits"
  },
  "watermark": false
}
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: configure jsrepo for React Bits installs"
```

---

### Task 4.2: Add Aurora background component

**Files:**
- Create: `src/components/reactbits/Aurora.tsx`

- [ ] **Step 1: Install via jsrepo**

```bash
pnpm exec jsrepo add Backgrounds/Aurora
```
If prompted for confirmation, accept. If the exact path differs in the registry, run `pnpm exec jsrepo list github/davidhdev/react-bits` to find it.

- [ ] **Step 2: Open the generated file and verify it exports a default React component**

The component should accept color stops, blend, amplitude, and speed props.

- [ ] **Step 3: Tune defaults to Aurora Sanctum palette**

In the generated `Aurora.tsx`, change the default `colorStops` array (or the equivalent prop default) to:
```ts
const defaultColorStops = ['#3E2F62', '#B197FC', '#8CD6CB', '#D4B27D'];
```
Set default `speed` to `0.5` and default `amplitude` to `1.0` (slower, more meditative).

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(reactbits): add Aurora background tuned to brand palette"
```

---

### Task 4.3: Add Orb component

**Files:**
- Create: `src/components/reactbits/Orb.tsx`

- [ ] **Step 1: Install**

```bash
pnpm exec jsrepo add Backgrounds/Orb
```

- [ ] **Step 2: Tune Orb default hue to gold-violet**

In the generated `Orb.tsx`, change the default `hue` prop to a value that produces gold-violet (e.g. `hue={280}`), and reduce default rotation speed by half (look for a `rotateOnHover` or `rotationSpeed` prop; halve it).

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(reactbits): add Orb tuned to brand hue"
```

---

### Task 4.4: Add Particles component

**Files:**
- Create: `src/components/reactbits/Particles.tsx`

- [ ] **Step 1: Install**

```bash
pnpm exec jsrepo add Backgrounds/Particles
```

- [ ] **Step 2: Set default particle color**

In the generated `Particles.tsx`, set default particle color to gold `#D4B27D` and lower default density by ~50%.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(reactbits): add Particles tuned to gold motes"
```

---

### Task 4.5: Add text-animation components

**Files:**
- Create: `src/components/reactbits/SplitText.tsx`, `src/components/reactbits/BlurText.tsx`, `src/components/reactbits/ScrollReveal.tsx`, `src/components/reactbits/ShinyText.tsx`, `src/components/reactbits/GradientText.tsx`

- [ ] **Step 1: Install batch**

```bash
pnpm exec jsrepo add TextAnimations/SplitText TextAnimations/BlurText TextAnimations/ScrollReveal TextAnimations/ShinyText TextAnimations/GradientText
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(reactbits): add SplitText/BlurText/ScrollReveal/ShinyText/GradientText"
```

---

### Task 4.6: Add interactive components

**Files:**
- Create: `src/components/reactbits/Magnet.tsx`, `src/components/reactbits/ChromaGrid.tsx`, `src/components/reactbits/CardSwap.tsx`, `src/components/reactbits/FluidGlass.tsx`

- [ ] **Step 1: Install batch**

```bash
pnpm exec jsrepo add Animations/Magnet Components/ChromaGrid Components/CardSwap Components/FluidGlass
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(reactbits): add Magnet/ChromaGrid/CardSwap/FluidGlass"
```

---

## Phase 5 — Layout Shell

### Task 5.1: Build LangPill component

**Files:**
- Create: `src/components/layout/LangPill.tsx`

- [ ] **Step 1: Create file**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(layout): add LangPill switch"
```

---

### Task 5.2: Build Header

**Files:**
- Create: `src/components/layout/Header.tsx`

- [ ] **Step 1: Create file**

```tsx
import Link from 'next/link';
import { BRAND } from '@/content/brand';
import { getDictionary, type Locale } from '@/lib/i18n';
import { LangPill } from './LangPill';
import { MobileMenu } from './MobileMenu';

export async function Header({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const prefix = locale === 'zh' ? '/zh' : '';

  const links = [
    { href: `${prefix}/about`, label: dict.nav.about },
    { href: `${prefix}/services`, label: dict.nav.services },
    { href: `${prefix}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto mt-4 flex w-[calc(100%-1.5rem)] max-w-[1400px] items-center justify-between rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-night)]/60 px-5 py-3 backdrop-blur-xl md:mt-6 md:w-[calc(100%-2.5rem)] md:px-7">
        <Link
          href={prefix || '/'}
          className="font-[family-name:var(--font-serif)] text-base tracking-wide md:text-lg"
        >
          {BRAND.combined}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm tracking-wide text-[color:var(--pearl)]/80 transition-colors hover:text-[color:var(--pearl)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangPill currentLocale={locale} />
          <MobileMenu locale={locale} />
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Commit (will fail to build until MobileMenu exists — that is the next task)**

Skip the commit until Task 5.3 completes.

---

### Task 5.3: Build MobileMenu

**Files:**
- Create: `src/components/layout/MobileMenu.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { getDictionary, type Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/dictionary';
import { BRAND } from '@/content/brand';
import { EASE_BREATHE, DURATION } from '@/lib/motion';

export function MobileMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [dict, setDict] = useState<Dictionary | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let mounted = true;
    getDictionary(locale).then((d) => {
      if (mounted) setDict(d);
    });
    return () => {
      mounted = false;
    };
  }, [locale]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const prefix = locale === 'zh' ? '/zh' : '';

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--mist)] md:hidden"
      >
        <span className="space-y-1">
          <span className="block h-px w-4 bg-[color:var(--pearl)]" />
          <span className="block h-px w-4 bg-[color:var(--pearl)]" />
        </span>
      </button>

      <AnimatePresence>
        {open && dict && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="fixed inset-0 z-50 bg-[color:var(--ink-night)]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between px-6 pt-5">
                <Link
                  href={prefix || '/'}
                  className="font-[family-name:var(--font-serif)] text-base"
                  onClick={() => setOpen(false)}
                >
                  {BRAND.combined}
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--mist)]"
                >
                  ×
                </button>
              </div>
              <nav className="flex flex-1 flex-col justify-center gap-8 px-6 text-center">
                {[
                  { href: `${prefix || '/'}`, label: dict.nav.home },
                  { href: `${prefix}/about`, label: dict.nav.about },
                  { href: `${prefix}/services`, label: dict.nav.services },
                  { href: `${prefix}/contact`, label: dict.nav.contact },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="font-[family-name:var(--font-serif)] text-3xl tracking-wide"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 2: Commit both Header and MobileMenu**

```bash
git add -A
git commit -m "feat(layout): add Header + MobileMenu"
```

---

### Task 5.4: Build Footer

**Files:**
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create file**

```tsx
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
          <div className="mt-1 text-[color:var(--pearl)]/60">
            {BRAND.address[locale]}
          </div>
        </div>
        <div className="flex flex-col gap-3 text-[color:var(--pearl)]/70 md:flex-row md:items-center md:gap-8">
          <Link href={BRAND.socials.instagram} target="_blank" rel="noreferrer">Instagram</Link>
          <Link href={BRAND.socials.xiaohongshu} target="_blank" rel="noreferrer">小红书</Link>
          <Link href={BRAND.socials.tiktok} target="_blank" rel="noreferrer">TikTok</Link>
          <span className="text-[color:var(--pearl)]/40">WeChat: {BRAND.socials.wechat}</span>
        </div>
      </Container>
      <Container className="mt-8 flex flex-col items-start justify-between gap-2 text-xs text-[color:var(--pearl)]/40 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {BRAND.name}. {dict.footer.rights}</span>
        <span>{dict.footer.credit}</span>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(layout): add Footer"
```

---

## Phase 6 — Music System

### Task 6.1: Define music.json + 3 placeholder tracks

**Files:**
- Create: `src/content/music.json`, `public/audio/README.md`

- [ ] **Step 1: Create `src/content/music.json`**

```json
[
  {
    "id": "stillpoint",
    "title": "Stillpoint",
    "titleZh": "靜心",
    "src": "/audio/stillpoint.mp3"
  },
  {
    "id": "mountain-air",
    "title": "Mountain Air",
    "titleZh": "山氣",
    "src": "/audio/mountain-air.mp3"
  },
  {
    "id": "inner-tide",
    "title": "Inner Tide",
    "titleZh": "內潮",
    "src": "/audio/inner-tide.mp3"
  }
]
```

- [ ] **Step 2: Create `public/audio/README.md`**

```markdown
# Audio tracks

Drop royalty-free ambient mp3s here with the filenames referenced in `src/content/music.json`:
- stillpoint.mp3
- mountain-air.mp3
- inner-tide.mp3

Recommended sources: Pixabay (CC0), Mixkit Free Music. Target loudness around -18 LUFS, 2–4 minutes per loop. The player cross-fades between tracks.
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(music): add music.json + audio folder readme"
```

---

### Task 6.2: Build MusicProvider context

**Files:**
- Create: `src/lib/music-context.tsx`, `src/lib/__tests__/music-state.test.ts`, `src/lib/music-state.ts`

- [ ] **Step 1: Write failing test for the pure reducer**

Create `src/lib/__tests__/music-state.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { musicReducer, initialMusicState } from '../music-state';

describe('musicReducer', () => {
  it('PLAY sets muted=false', () => {
    const next = musicReducer({ ...initialMusicState, muted: true }, { type: 'PLAY' });
    expect(next.muted).toBe(false);
  });

  it('PAUSE sets muted=true', () => {
    const next = musicReducer({ ...initialMusicState, muted: false }, { type: 'PAUSE' });
    expect(next.muted).toBe(true);
  });

  it('TOGGLE flips muted', () => {
    expect(musicReducer({ ...initialMusicState, muted: false }, { type: 'TOGGLE' }).muted).toBe(true);
    expect(musicReducer({ ...initialMusicState, muted: true }, { type: 'TOGGLE' }).muted).toBe(false);
  });

  it('SET_VOLUME clamps to [0, 1]', () => {
    expect(musicReducer(initialMusicState, { type: 'SET_VOLUME', value: 1.5 }).volume).toBe(1);
    expect(musicReducer(initialMusicState, { type: 'SET_VOLUME', value: -0.5 }).volume).toBe(0);
    expect(musicReducer(initialMusicState, { type: 'SET_VOLUME', value: 0.6 }).volume).toBeCloseTo(0.6);
  });

  it('SET_TRACK updates trackIndex modulo total', () => {
    expect(musicReducer(initialMusicState, { type: 'SET_TRACK', index: 0, total: 3 }).trackIndex).toBe(0);
    expect(musicReducer(initialMusicState, { type: 'SET_TRACK', index: 4, total: 3 }).trackIndex).toBe(1);
    expect(musicReducer(initialMusicState, { type: 'SET_TRACK', index: -1, total: 3 }).trackIndex).toBe(2);
  });
});
```

- [ ] **Step 2: Run test, verify failure**

```bash
pnpm test music-state
```
Expected: FAIL — cannot find module.

- [ ] **Step 3: Implement reducer**

Create `src/lib/music-state.ts`:
```ts
export interface MusicState {
  muted: boolean;
  volume: number;
  trackIndex: number;
}

export const initialMusicState: MusicState = {
  muted: true,
  volume: 0.35,
  trackIndex: 0,
};

export type MusicAction =
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'TOGGLE' }
  | { type: 'SET_VOLUME'; value: number }
  | { type: 'SET_TRACK'; index: number; total: number };

export function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case 'PLAY':
      return { ...state, muted: false };
    case 'PAUSE':
      return { ...state, muted: true };
    case 'TOGGLE':
      return { ...state, muted: !state.muted };
    case 'SET_VOLUME':
      return { ...state, volume: Math.max(0, Math.min(1, action.value)) };
    case 'SET_TRACK': {
      const n = ((action.index % action.total) + action.total) % action.total;
      return { ...state, trackIndex: n };
    }
  }
}
```

- [ ] **Step 4: Run test, verify pass**

```bash
pnpm test music-state
```
Expected: all tests pass.

- [ ] **Step 5: Implement React context**

Create `src/lib/music-context.tsx`:
```tsx
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import tracks from '@/content/music.json';
import { initialMusicState, musicReducer, type MusicState } from './music-state';

const STORAGE_KEY = 'lumina.audio';
const CROSSFADE_MS = 2000;

interface Track {
  id: string;
  title: string;
  titleZh: string;
  src: string;
}

interface MusicContextValue extends MusicState {
  tracks: Track[];
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (v: number) => void;
  setTrack: (i: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

function loadPersisted(): Partial<MusicState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<MusicState>;
  } catch {
    return {};
  }
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    musicReducer,
    initialMusicState,
    (init) => ({ ...init, ...loadPersisted() }),
  );

  const audioARef = useRef<HTMLAudioElement | null>(null);
  const audioBRef = useRef<HTMLAudioElement | null>(null);
  const activeRef = useRef<'A' | 'B'>('A');
  const trackList = tracks as Track[];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage unavailable; ignore
    }
  }, [state]);

  useEffect(() => {
    const a = audioARef.current;
    const b = audioBRef.current;
    if (!a || !b) return;
    a.volume = activeRef.current === 'A' && !state.muted ? state.volume : 0;
    b.volume = activeRef.current === 'B' && !state.muted ? state.volume : 0;
  }, [state.volume, state.muted]);

  useEffect(() => {
    const a = audioARef.current;
    const b = audioBRef.current;
    if (!a || !b) return;
    const incoming = activeRef.current === 'A' ? b : a;
    const outgoing = activeRef.current === 'A' ? a : b;
    incoming.src = trackList[state.trackIndex].src;
    incoming.currentTime = 0;
    incoming.loop = true;

    if (!state.muted) {
      incoming.volume = 0;
      void incoming.play().catch(() => {
        /* autoplay blocked — user not yet interacted */
      });
      const start = performance.now();
      const startVol = outgoing.volume;
      const targetVol = state.volume;
      const animate = (now: number) => {
        const t = Math.min(1, (now - start) / CROSSFADE_MS);
        incoming.volume = targetVol * t;
        outgoing.volume = startVol * (1 - t);
        if (t < 1) requestAnimationFrame(animate);
        else outgoing.pause();
      };
      requestAnimationFrame(animate);
      activeRef.current = activeRef.current === 'A' ? 'B' : 'A';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.trackIndex]);

  useEffect(() => {
    const a = audioARef.current;
    const b = audioBRef.current;
    if (!a || !b) return;
    const active = activeRef.current === 'A' ? a : b;
    if (state.muted) {
      active.pause();
    } else {
      if (!active.src) {
        active.src = trackList[state.trackIndex].src;
        active.loop = true;
      }
      active.volume = state.volume;
      void active.play().catch(() => {
        /* autoplay blocked */
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.muted]);

  const play = useCallback(() => dispatch({ type: 'PLAY' }), []);
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const toggle = useCallback(() => dispatch({ type: 'TOGGLE' }), []);
  const setVolume = useCallback((v: number) => dispatch({ type: 'SET_VOLUME', value: v }), []);
  const setTrack = useCallback(
    (i: number) => dispatch({ type: 'SET_TRACK', index: i, total: trackList.length }),
    [trackList.length],
  );

  return (
    <MusicContext.Provider
      value={{ ...state, tracks: trackList, play, pause, toggle, setVolume, setTrack }}
    >
      <audio ref={audioARef} preload="none" />
      <audio ref={audioBRef} preload="none" />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
}
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(music): add MusicProvider with persistence + crossfade"
```

---

### Task 6.3: Build MusicPlayer toggle + tray

**Files:**
- Create: `src/components/layout/MusicPlayer.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMusic } from '@/lib/music-context';
import { getDictionary, type Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/dictionary';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import { cn } from '@/lib/cn';

const PROMPT_KEY = 'lumina.audio.promptDismissed';

export function MusicPlayer({ locale }: { locale: Locale }) {
  const music = useMusic();
  const [trayOpen, setTrayOpen] = useState(false);
  const [promptVisible, setPromptVisible] = useState(false);
  const [dict, setDict] = useState<Dictionary | null>(null);

  useEffect(() => {
    let mounted = true;
    getDictionary(locale).then((d) => {
      if (mounted) setDict(d);
    });
    return () => {
      mounted = false;
    };
  }, [locale]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.localStorage.getItem(PROMPT_KEY)) return;
    setPromptVisible(true);
    const t = setTimeout(() => {
      setPromptVisible(false);
      try {
        window.localStorage.setItem(PROMPT_KEY, '1');
      } catch {}
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!trayOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTrayOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest('[data-music-tray]') && !target.closest('[data-music-tray-trigger]')) {
        setTrayOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [trayOpen]);

  if (!dict) return null;

  return (
    <div
      className="fixed right-4 z-30 flex flex-col items-end gap-3 md:right-6"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}
    >
      <AnimatePresence>
        {promptVisible && music.muted && (
          <motion.button
            onClick={() => {
              music.play();
              setPromptVisible(false);
              try {
                window.localStorage.setItem(PROMPT_KEY, '1');
              } catch {}
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/80 px-4 py-2 text-xs tracking-wide backdrop-blur-xl"
          >
            {dict.music.enablePrompt}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {trayOpen && (
          <motion.div
            data-music-tray
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="w-64 rounded-2xl border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/85 p-4 backdrop-blur-2xl"
          >
            <div className="mb-3 font-[family-name:var(--font-serif)] text-sm tracking-wide">
              {dict.music.trayHeading}
            </div>
            <ul className="mb-4 space-y-1">
              {music.tracks.map((t, i) => (
                <li key={t.id}>
                  <button
                    onClick={() => music.setTrack(i)}
                    className={cn(
                      'w-full rounded-md px-2 py-1.5 text-left text-sm transition-colors',
                      i === music.trackIndex
                        ? 'bg-[color:var(--mist)] text-[color:var(--pearl)]'
                        : 'text-[color:var(--pearl)]/70 hover:bg-[color:var(--mist)]/60',
                    )}
                  >
                    {locale === 'zh' ? t.titleZh : t.title}
                  </button>
                </li>
              ))}
            </ul>
            <label className="text-xs text-[color:var(--pearl)]/70">
              {dict.music.volume}
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={music.volume}
                onChange={(e) => music.setVolume(parseFloat(e.target.value))}
                className="mt-1 w-full accent-[color:var(--gold-champagne)]"
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setTrayOpen((o) => !o)}
          data-music-tray-trigger
          aria-label={dict.music.trayHeading}
          aria-expanded={trayOpen}
          className="grid h-6 w-6 place-items-center rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/60 text-[10px] backdrop-blur-md"
        >
          ▴
        </button>
        <button
          onClick={music.toggle}
          aria-pressed={!music.muted}
          aria-label={music.muted ? dict.music.toggleAriaPlay : dict.music.toggleAriaPause}
          className={cn(
            'relative grid h-14 w-14 place-items-center rounded-full border bg-[color:var(--ink-deep)]/70 text-[color:var(--pearl)] backdrop-blur-2xl transition-all duration-700',
            music.muted
              ? 'border-[color:var(--mist)] shadow-none'
              : 'border-[color:var(--gold-champagne)]/60 shadow-[0_0_30px_rgba(212,178,125,0.35)]',
          )}
        >
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-0 rounded-full',
              music.muted
                ? 'animate-[pulse_3s_ease-in-out_infinite] border border-[color:var(--pearl)]/15'
                : '',
            )}
          />
          {music.muted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 9h4l5-4v14l-5-4H5z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 5v14M10 5v14M16 5v14M20 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(music): add MusicPlayer toggle + tray"
```

---

## Phase 7 — Root Layouts Wired Together

### Task 7.1: Wire root EN layout with all shell pieces

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/components/layout/PageFrame.tsx`

- [ ] **Step 1: Create `src/components/layout/PageFrame.tsx`**

```tsx
import dynamic from 'next/dynamic';
import { Header } from './Header';
import { Footer } from './Footer';
import { MusicProvider } from '@/lib/music-context';
import { MusicPlayer } from './MusicPlayer';
import type { Locale } from '@/lib/i18n';

const Aurora = dynamic(() => import('@/components/reactbits/Aurora'), { ssr: false });

export function PageFrame({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <MusicProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-60">
          <Aurora />
        </div>
        <Header locale={locale} />
        <main className="pt-28 md:pt-32">{children}</main>
        <Footer locale={locale} />
        <MusicPlayer locale={locale} />
      </div>
    </MusicProvider>
  );
}
```

- [ ] **Step 2: Update `src/app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { fraunces, inter, notoSerifSC } from '@/lib/fonts';
import { PageFrame } from '@/components/layout/PageFrame';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lumina-sanctum.com'),
  title: { default: 'Lumina · 灵境 — Where stillness becomes light', template: '%s · Lumina' },
  description: 'A sanctuary for sound, breath, and presence in Kuala Lumpur.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${notoSerifSC.variable}`}>
      <body className="antialiased">
        <PageFrame locale="en">{children}</PageFrame>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Run dev server, verify**

```bash
pnpm dev
```
Expected: site loads with Aurora background visible, glass header at top, footer at bottom, music toggle bottom-right. No console errors. Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(layout): wire EN root layout with header, footer, aurora, music"
```

---

### Task 7.2: Create ZH layout segment

**Files:**
- Create: `src/app/zh/layout.tsx`

- [ ] **Step 1: Create file**

```tsx
import type { Metadata } from 'next';
import { PageFrame } from '@/components/layout/PageFrame';

export const metadata: Metadata = {
  title: { default: 'Lumina · 灵境 — 於靜，見光', template: '%s · 灵境' },
  description: '吉隆坡的一處身心靈療癒空間。',
};

export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.lang = "zh-CN";',
        }}
      />
      <PageFrame locale="zh">{children}</PageFrame>
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(layout): add zh route layout"
```

---

## Phase 8 — Home Page Sections

### Task 8.1: Build Hero section

**Files:**
- Create: `src/components/sections/home/Hero.tsx`
- Create: `public/images/hero-fallback.png` (placeholder until image2.0 generates)

- [ ] **Step 1: Create placeholder hero PNG**

For now, drop any 1920×1080 dark image at `public/images/hero-fallback.png` (or use a solid `#0A0A14` fill — generate via image2.0 prompts later). Actual prompt is captured in `docs/IMAGE_PROMPTS.md` (Task 14.2).

A quick stub:
```bash
node -e "const f=require('fs');f.writeFileSync('public/images/hero-fallback.png',Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVQYV2NgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII=','base64'));"
```

- [ ] **Step 2: Create `src/components/sections/home/Hero.tsx`**

```tsx
'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

const Orb = dynamic(() => import('@/components/reactbits/Orb'), {
  ssr: false,
  loading: () => null,
});

const SplitText = dynamic(() => import('@/components/reactbits/SplitText'), { ssr: false });

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const contactHref = locale === 'zh' ? '/zh/contact' : '/contact';

  return (
    <section className="relative isolate flex min-h-[88vh] items-center">
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 aspect-square w-[42vw] max-w-[640px]">
          <Orb />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 md:hidden">
        <Image
          src="/images/hero-fallback.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.ceremonial, ease: EASE_BREATHE }}
          className="max-w-2xl"
        >
          <h1
            className={`font-[family-name:var(--font-serif)] ${
              locale === 'zh' ? 'font-[family-name:var(--font-serif-cjk)]' : ''
            } text-balance text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] tracking-tight`}
          >
            <SplitText text={dict.home.heroTagline} delay={0.4} />
          </h1>
          <div className="mt-10">
            <Button href={contactHref}>{dict.home.heroCta}</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
```

> **Note for engineer:** the React Bits `SplitText` API may use a different prop name than `text` / `delay`. After installation (Task 4.5), open `src/components/reactbits/SplitText.tsx` and adapt the prop names here to match what the component exports. The intent is: a heading whose letters reveal with a soft blur cascade, starting ~400ms after mount.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(home): add Hero with Orb + SplitText tagline"
```

---

### Task 8.2: Build Philosophy section

**Files:**
- Create: `src/components/sections/home/Philosophy.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

const ScrollReveal = dynamic(() => import('@/components/reactbits/ScrollReveal'), { ssr: false });

export function Philosophy({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="relative py-32 md:py-48">
      <Container className="grid gap-16 md:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="md:col-span-5"
        >
          <h2
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight`}
          >
            {dict.home.philosophyHeading}
          </h2>
        </motion.div>
        <div className="md:col-span-7">
          <ScrollReveal>
            <p className="text-pretty text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-[color:var(--pearl)]/85">
              {dict.home.philosophyBody}
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <p
              className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mt-12 text-balance text-[clamp(1.5rem,3vw,2.25rem)] italic leading-tight text-[color:var(--gold-champagne)]`}
            >
              "{dict.home.philosophyPullQuote}"
            </p>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
```

> **Note:** the `ScrollReveal` component from React Bits may take different prop names. Adapt the wrapping pattern to whatever the installed component expects (e.g., it may need a `children` prop or specific config).

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(home): add Philosophy section with scroll reveals"
```

---

### Task 8.3: Build ModalitiesPreview section

**Files:**
- Create: `src/components/sections/home/ModalitiesPreview.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ModalitiesPreview({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const featured = dict.services.items.slice(0, 3);
  const allHref = isZh ? '/zh/services' : '/services';

  return (
    <section className="relative py-24 md:py-40">
      <Container>
        <motion.header
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(2rem,4vw,3.25rem)] leading-tight`}>
              {dict.home.modalitiesHeading}
            </h2>
            <p className="mt-2 text-[color:var(--pearl)]/70">{dict.home.modalitiesIntro}</p>
          </div>
          <Link
            href={allHref}
            className="text-sm tracking-wide text-[color:var(--gold-champagne)] hover:underline"
          >
            {dict.home.modalitiesViewAll} →
          </Link>
        </motion.header>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((item) => (
            <motion.div key={item.slug} variants={fadeUp}>
              <Link href={`${allHref}#${item.slug}`} className="group block">
                <GlassCard className="h-full transition-transform duration-700 group-hover:-translate-y-1">
                  <div className="mb-3 text-xs tracking-[0.2em] text-[color:var(--gold-champagne)]/80">
                    {item.duration}
                  </div>
                  <h3 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-2xl leading-tight`}>
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--pearl)]/75">
                    {item.teaser}
                  </p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(home): add ModalitiesPreview section"
```

---

### Task 8.4: Build Testimonials section

**Files:**
- Create: `src/components/sections/home/Testimonials.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Testimonials({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const items = dict.testimonials;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <section className="relative py-32 md:py-48">
      <Container>
        <h2
          className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-center text-xs uppercase tracking-[0.3em] text-[color:var(--pearl)]/50`}
        >
          {dict.home.testimonialsHeading}
        </h2>
        <div className="relative mx-auto min-h-[16rem] max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: DURATION.slow, ease: EASE_BREATHE }}
              className="text-center"
            >
              <blockquote
                className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(1.5rem,3.5vw,2.5rem)] italic leading-tight`}
              >
                "{items[index].quote}"
              </blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.3em] uppercase text-[color:var(--pearl)]/50">
                — {items[index].attribution}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-[color:var(--gold-champagne)]' : 'w-1.5 bg-[color:var(--pearl)]/30'}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(home): add Testimonials section"
```

---

### Task 8.5: Build BeginCTA section

**Files:**
- Create: `src/components/sections/home/BeginCTA.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function BeginCTA({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const href = locale === 'zh' ? '/zh/contact' : '/contact';
  const isZh = locale === 'zh';
  return (
    <section className="relative py-32 md:py-48">
      <Container className="text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2
            className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(2rem,5vw,4rem)] leading-tight`}
          >
            {dict.home.beginHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[color:var(--pearl)]/70">{dict.home.beginBody}</p>
          <div className="mt-10">
            <Button href={href}>{dict.home.beginCta}</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(home): add BeginCTA section"
```

---

### Task 8.6: Compose Home (EN)

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace file**

```tsx
import { getDictionary } from '@/lib/i18n';
import { Hero } from '@/components/sections/home/Hero';
import { Philosophy } from '@/components/sections/home/Philosophy';
import { ModalitiesPreview } from '@/components/sections/home/ModalitiesPreview';
import { Testimonials } from '@/components/sections/home/Testimonials';
import { BeginCTA } from '@/components/sections/home/BeginCTA';

export default async function HomePage() {
  const dict = await getDictionary('en');
  return (
    <>
      <Hero dict={dict} locale="en" />
      <Philosophy dict={dict} locale="en" />
      <ModalitiesPreview dict={dict} locale="en" />
      <Testimonials dict={dict} locale="en" />
      <BeginCTA dict={dict} locale="en" />
    </>
  );
}
```

- [ ] **Step 2: Run dev, manually verify Home renders without errors**

```bash
pnpm dev
```
Open http://localhost:3000. Expected: all 5 sections render in order. Hero shows Orb on desktop, fallback image on narrow viewport. Scroll triggers reveals. No console errors. Ctrl+C.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(home): compose EN home page from sections"
```

---

### Task 8.7: Compose Home (中)

**Files:**
- Create: `src/app/zh/page.tsx`

- [ ] **Step 1: Create file**

```tsx
import { getDictionary } from '@/lib/i18n';
import { Hero } from '@/components/sections/home/Hero';
import { Philosophy } from '@/components/sections/home/Philosophy';
import { ModalitiesPreview } from '@/components/sections/home/ModalitiesPreview';
import { Testimonials } from '@/components/sections/home/Testimonials';
import { BeginCTA } from '@/components/sections/home/BeginCTA';

export default async function HomePageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <Hero dict={dict} locale="zh" />
      <Philosophy dict={dict} locale="zh" />
      <ModalitiesPreview dict={dict} locale="zh" />
      <Testimonials dict={dict} locale="zh" />
      <BeginCTA dict={dict} locale="zh" />
    </>
  );
}
```

- [ ] **Step 2: Verify**

```bash
pnpm dev
```
Open http://localhost:3000/zh. Expected: all sections render with Chinese copy. Lang pill in header shows 中 selected. Ctrl+C.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(home): compose 中文 home page"
```

---

## Phase 9 — About Page

### Task 9.1: Build About sections

**Files:**
- Create: `src/components/sections/about/AboutHero.tsx`, `src/components/sections/about/Origin.tsx`, `src/components/sections/about/Founder.tsx`, `src/components/sections/about/Values.tsx`, `src/components/sections/about/Gallery.tsx`

- [ ] **Step 1: Create `AboutHero.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function AboutHero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="relative py-16 md:py-24">
      <Container>
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-champagne)]/80">
            {dict.nav.about}
          </p>
          <h1 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]`}>
            {dict.about.heroHeading}
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.3vw,1.2rem)] text-[color:var(--pearl)]/80">
            {dict.about.heroSubheading}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Create `Origin.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Origin({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container className="grid gap-12 md:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="md:col-span-4"
        >
          <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}>
            {dict.about.originHeading}
          </h2>
        </motion.div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="md:col-span-8"
        >
          <p className="text-pretty leading-relaxed text-[color:var(--pearl)]/85">
            {dict.about.originBody}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Create `Founder.tsx`**

```tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Founder({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}>
          {dict.about.founderHeading}
        </h2>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <GlassCard className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/founder.jpg"
                  alt={dict.about.founderName}
                  fill
                  sizes="(min-width: 768px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <div className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-2xl`}>
                {dict.about.founderName}
              </div>
              <p className="mt-4 text-[color:var(--pearl)]/85">{dict.about.founderBio}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[color:var(--gold-champagne)]/80">
                {dict.about.founderCredentials}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Create `Values.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Values({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}>
          {dict.about.valuesHeading}
        </h2>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 md:grid-cols-3"
        >
          {dict.about.values.map((v) => (
            <motion.div key={v.title} variants={fadeUp}>
              <GlassCard className="h-full">
                <h3 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-xl`}>
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-[color:var(--pearl)]/80">{v.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 5: Create `Gallery.tsx`**

```tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

const images = [
  '/images/space-1.jpg',
  '/images/space-2.jpg',
  '/images/space-3.jpg',
  '/images/space-4.jpg',
];

export function Gallery({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-12 text-[clamp(1.5rem,3vw,2.25rem)] leading-tight`}>
          {dict.about.galleryHeading}
        </h2>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {images.map((src, i) => (
            <motion.div key={src} variants={fadeUp} className="relative aspect-[3/4] overflow-hidden rounded-xl">
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 90vw"
                loading={i < 2 ? 'eager' : 'lazy'}
                className="object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
```

> **Note:** founder.jpg and space-1..4.jpg are placeholders — image2.0 prompts captured in `docs/IMAGE_PROMPTS.md` (Task 14.2). Until generated, use a 1×1 transparent PNG stub at each path to avoid 404 noise: run
> ```bash
> for n in founder space-1 space-2 space-3 space-4; do node -e "const f=require('fs');f.writeFileSync('public/images/$n.jpg',Buffer.from('/9j/4AAQSkZJRgABAQEAAAAAAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAAB//EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAH/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AVQB//9k=','base64'));"; done
> ```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat(about): add AboutHero/Origin/Founder/Values/Gallery sections"
```

---

### Task 9.2: Compose About pages

**Files:**
- Create: `src/app/about/page.tsx`, `src/app/zh/about/page.tsx`

- [ ] **Step 1: Create `src/app/about/page.tsx`**

```tsx
import { getDictionary } from '@/lib/i18n';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { Origin } from '@/components/sections/about/Origin';
import { Founder } from '@/components/sections/about/Founder';
import { Values } from '@/components/sections/about/Values';
import { Gallery } from '@/components/sections/about/Gallery';

export default async function AboutPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <AboutHero dict={dict} locale="en" />
      <Origin dict={dict} locale="en" />
      <Founder dict={dict} locale="en" />
      <Values dict={dict} locale="en" />
      <Gallery dict={dict} locale="en" />
    </>
  );
}
```

- [ ] **Step 2: Create `src/app/zh/about/page.tsx`**

```tsx
import { getDictionary } from '@/lib/i18n';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { Origin } from '@/components/sections/about/Origin';
import { Founder } from '@/components/sections/about/Founder';
import { Values } from '@/components/sections/about/Values';
import { Gallery } from '@/components/sections/about/Gallery';

export default async function AboutPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <AboutHero dict={dict} locale="zh" />
      <Origin dict={dict} locale="zh" />
      <Founder dict={dict} locale="zh" />
      <Values dict={dict} locale="zh" />
      <Gallery dict={dict} locale="zh" />
    </>
  );
}
```

- [ ] **Step 3: Verify**

```bash
pnpm dev
```
Open `/about` and `/zh/about`. Both should render. Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(about): compose About pages (EN + 中)"
```

---

## Phase 10 — Services Page

### Task 10.1: Build ModalityCard with expand-on-click

**Files:**
- Create: `src/components/sections/services/ModalityCard.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import { cn } from '@/lib/cn';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

type Item = Dictionary['services']['items'][number];

interface Props {
  item: Item;
  inquireLabel: string;
  contactHref: string;
  locale: Locale;
}

export function ModalityCard({ item, inquireLabel, contactHref, locale }: Props) {
  const [expanded, setExpanded] = useState(false);
  const isZh = locale === 'zh';

  return (
    <GlassCard id={item.slug} className={cn('cursor-pointer transition-shadow', expanded && 'shadow-[0_0_50px_rgba(212,178,125,0.15)]')}>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="block w-full text-left"
      >
        <div className="text-xs tracking-[0.2em] uppercase text-[color:var(--gold-champagne)]/80">
          {item.duration}
        </div>
        <h3 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mt-3 text-2xl`}>
          {item.name}
        </h3>
        <p className="mt-3 text-sm text-[color:var(--pearl)]/80">{item.teaser}</p>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="overflow-hidden"
          >
            <div className="pt-6">
              <p className="text-sm leading-relaxed text-[color:var(--pearl)]/85">{item.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-[color:var(--pearl)]/75">
                {item.benefits.map((b) => (
                  <li key={b} className="before:mr-2 before:text-[color:var(--gold-champagne)] before:content-['—']">
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href={`${contactHref}?modality=${item.slug}`}
                  className="text-sm tracking-wide text-[color:var(--gold-champagne)] hover:underline"
                >
                  {inquireLabel} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(services): add ModalityCard with expand-on-click"
```

---

### Task 10.2: Build ServicesHero + ServicesGrid

**Files:**
- Create: `src/components/sections/services/ServicesHero.tsx`, `src/components/sections/services/ServicesGrid.tsx`

- [ ] **Step 1: Create `ServicesHero.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ServicesHero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-champagne)]/80">
            {dict.nav.services}
          </p>
          <h1 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]`}>
            {dict.services.heroHeading}
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.3vw,1.2rem)] text-[color:var(--pearl)]/80">
            {dict.services.heroSubheading}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Create `ServicesGrid.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { ModalityCard } from './ModalityCard';
import { fadeUp, staggerChildren } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ServicesGrid({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const contactHref = locale === 'zh' ? '/zh/contact' : '/contact';

  return (
    <section className="py-12 md:py-20">
      <Container>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {dict.services.items.map((item) => (
            <motion.div key={item.slug} variants={fadeUp}>
              <ModalityCard
                item={item}
                inquireLabel={dict.services.inquireCta}
                contactHref={contactHref}
                locale={locale}
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(services): add ServicesHero + ServicesGrid"
```

---

### Task 10.3: Compose Services pages

**Files:**
- Create: `src/app/services/page.tsx`, `src/app/zh/services/page.tsx`

- [ ] **Step 1: Create `src/app/services/page.tsx`**

```tsx
import { getDictionary } from '@/lib/i18n';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';

export default async function ServicesPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <ServicesHero dict={dict} locale="en" />
      <ServicesGrid dict={dict} locale="en" />
    </>
  );
}
```

- [ ] **Step 2: Create `src/app/zh/services/page.tsx`**

```tsx
import { getDictionary } from '@/lib/i18n';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';

export default async function ServicesPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <ServicesHero dict={dict} locale="zh" />
      <ServicesGrid dict={dict} locale="zh" />
    </>
  );
}
```

- [ ] **Step 3: Verify**

```bash
pnpm dev
```
Open `/services` and `/zh/services`. Cards should expand on click. Linking to `/contact?modality=...` works. Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(services): compose Services pages (EN + 中)"
```

---

## Phase 11 — Contact Page

### Task 11.1: Build ContactForm

**Files:**
- Create: `src/components/sections/contact/ContactForm.tsx`

- [ ] **Step 1: Create file**

```tsx
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';
import { BRAND } from '@/content/brand';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const params = useSearchParams();
  const [modality, setModality] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const isZh = locale === 'zh';

  useEffect(() => {
    const m = params.get('modality');
    if (m) setModality(m);
  }, [params]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!endpoint) {
      const body = encodeURIComponent(
        Array.from(data.entries())
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n'),
      );
      window.location.href = `mailto:${BRAND.email}?subject=Inquiry&body=${body}`;
      setStatus('success');
      return;
    }
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <motion.div variants={fadeUp} initial="hidden" animate="visible">
        <GlassCard className="text-center">
          <p className="text-lg">{dict.contact.form.success}</p>
        </GlassCard>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeUp} initial="hidden" animate="visible">
      <GlassCard>
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <Field label={dict.contact.form.name} name="name" required />
          <Field label={dict.contact.form.email} name="email" type="email" required />
          <Field label={dict.contact.form.phone} name="phone" />
          <SelectField
            label={dict.contact.form.modality}
            name="modality"
            placeholder={dict.contact.form.modalityPlaceholder}
            value={modality}
            onChange={(v) => setModality(v)}
            options={dict.services.items.map((i) => ({ value: i.slug, label: i.name }))}
          />
          <Field label={dict.contact.form.date} name="date" type="date" />
          <Field label={dict.contact.form.message} name="message" textarea className="md:col-span-2" />
          <div className="md:col-span-2">
            <Button type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? dict.contact.form.submitting : dict.contact.form.submit}
            </Button>
            {status === 'error' && (
              <p className="mt-3 text-sm text-red-300/80">{dict.contact.form.error}</p>
            )}
          </div>
        </form>
      </GlassCard>
    </motion.div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  textarea,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  className?: string;
}) {
  const baseClasses =
    'mt-2 w-full rounded-lg border border-[color:var(--mist)] bg-[color:var(--ink-night)]/60 px-3 py-2 text-sm text-[color:var(--pearl)] outline-none focus:border-[color:var(--gold-champagne)]/60';
  return (
    <label className={`block text-xs uppercase tracking-[0.2em] text-[color:var(--pearl)]/60 ${className ?? ''}`}>
      {label}
      {textarea ? (
        <textarea name={name} required={required} rows={5} className={baseClasses} />
      ) : (
        <input name={name} type={type} required={required} className={baseClasses} />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  placeholder,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block text-xs uppercase tracking-[0.2em] text-[color:var(--pearl)]/60">
      {label}
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-[color:var(--mist)] bg-[color:var(--ink-night)]/60 px-3 py-2 text-sm text-[color:var(--pearl)] outline-none focus:border-[color:var(--gold-champagne)]/60"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat(contact): add ContactForm with mailto fallback"
```

---

### Task 11.2: Build ContactHero + LocationCard + Socials

**Files:**
- Create: `src/components/sections/contact/ContactHero.tsx`, `src/components/sections/contact/LocationCard.tsx`, `src/components/sections/contact/Socials.tsx`

- [ ] **Step 1: Create `ContactHero.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function ContactHero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  return (
    <section className="py-16 md:py-24">
      <Container>
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[color:var(--gold-champagne)]/80">
            {dict.nav.contact}
          </p>
          <h1 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-balance text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]`}>
            {dict.contact.heroHeading}
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.3vw,1.2rem)] text-[color:var(--pearl)]/80">
            {dict.contact.heroSubheading}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Create `LocationCard.tsx`**

```tsx
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';
import { BRAND } from '@/content/brand';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function LocationCard({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const mapHref = isZh
    ? `https://uri.amap.com/marker?position=&name=${encodeURIComponent(BRAND.name)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.address.en)}`;

  return (
    <section className="py-12 md:py-20">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <GlassCard>
            <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} text-xl`}>
              {dict.contact.locationHeading}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--pearl)]/50">
                  {dict.contact.addressLabel}
                </div>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-sm text-[color:var(--pearl)]/85 hover:text-[color:var(--gold-champagne)]"
                >
                  {BRAND.address[locale]}
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--pearl)]/50">
                  {dict.contact.hoursLabel}
                </div>
                <p className="mt-2 text-sm text-[color:var(--pearl)]/85">{BRAND.hours[locale]}</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Create `Socials.tsx`**

```tsx
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { fadeUp } from '@/lib/motion';
import { BRAND } from '@/content/brand';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

export function Socials({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isZh = locale === 'zh';
  const links = [
    { href: BRAND.socials.instagram, label: 'Instagram' },
    { href: BRAND.socials.xiaohongshu, label: '小红书' },
    { href: BRAND.socials.tiktok, label: 'TikTok' },
  ];
  return (
    <section className="py-12 md:py-20">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <h2 className={`${isZh ? 'font-[family-name:var(--font-serif-cjk)]' : 'font-[family-name:var(--font-serif)]'} mb-6 text-xl`}>
            {dict.contact.socialsHeading}
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[color:var(--pearl)]/80">
            {links.map((l) => (
              <Link key={l.href} href={l.href} target="_blank" rel="noreferrer" className="hover:text-[color:var(--gold-champagne)]">
                {l.label}
              </Link>
            ))}
            <span className="text-[color:var(--pearl)]/50">WeChat: {BRAND.socials.wechat}</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(contact): add ContactHero + LocationCard + Socials"
```

---

### Task 11.3: Compose Contact pages

**Files:**
- Create: `src/app/contact/page.tsx`, `src/app/zh/contact/page.tsx`

- [ ] **Step 1: Create `src/app/contact/page.tsx`**

```tsx
import { Suspense } from 'react';
import { getDictionary } from '@/lib/i18n';
import { Container } from '@/components/ui/Container';
import { ContactHero } from '@/components/sections/contact/ContactHero';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { LocationCard } from '@/components/sections/contact/LocationCard';
import { Socials } from '@/components/sections/contact/Socials';

export default async function ContactPage() {
  const dict = await getDictionary('en');
  return (
    <>
      <ContactHero dict={dict} locale="en" />
      <section className="py-8 md:py-12">
        <Container>
          <Suspense fallback={null}>
            <ContactForm dict={dict} locale="en" />
          </Suspense>
        </Container>
      </section>
      <LocationCard dict={dict} locale="en" />
      <Socials dict={dict} locale="en" />
    </>
  );
}
```

- [ ] **Step 2: Create `src/app/zh/contact/page.tsx`**

```tsx
import { Suspense } from 'react';
import { getDictionary } from '@/lib/i18n';
import { Container } from '@/components/ui/Container';
import { ContactHero } from '@/components/sections/contact/ContactHero';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { LocationCard } from '@/components/sections/contact/LocationCard';
import { Socials } from '@/components/sections/contact/Socials';

export default async function ContactPageZh() {
  const dict = await getDictionary('zh');
  return (
    <>
      <ContactHero dict={dict} locale="zh" />
      <section className="py-8 md:py-12">
        <Container>
          <Suspense fallback={null}>
            <ContactForm dict={dict} locale="zh" />
          </Suspense>
        </Container>
      </section>
      <LocationCard dict={dict} locale="zh" />
      <Socials dict={dict} locale="zh" />
    </>
  );
}
```

- [ ] **Step 3: Verify**

```bash
pnpm dev
```
Open `/contact` and `/zh/contact`. Submit the form without filling out fields — required validation triggers. Without `NEXT_PUBLIC_FORM_ENDPOINT`, submitting opens `mailto:`. Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(contact): compose Contact pages (EN + 中)"
```

---

## Phase 12 — SEO Infrastructure

### Task 12.1: Add SEO helper

**Files:**
- Create: `src/lib/seo.ts`, `src/lib/__tests__/seo.test.ts`

- [ ] **Step 1: Write failing test**

Create `src/lib/__tests__/seo.test.ts`:
```ts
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
```

- [ ] **Step 2: Run test, verify failure**

```bash
pnpm test seo
```
Expected: FAIL — module not found.

- [ ] **Step 3: Implement**

Create `src/lib/seo.ts`:
```ts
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

export function buildPageMetadata({ locale, path, title, description, ogImage }: PageMeta): Metadata {
  const enPath = locale === 'en' ? path : path.replace(/^\/zh/, '') || '/';
  const zhPath = locale === 'zh' ? path : (path === '/' ? '/zh' : `/zh${path}`);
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
```

- [ ] **Step 4: Run test, verify pass**

```bash
pnpm test seo
```
Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(seo): add metadata + JSON-LD helpers"
```

---

### Task 12.2: Inject JSON-LD into root layouts

**Files:**
- Modify: `src/app/layout.tsx`, `src/app/zh/layout.tsx`

- [ ] **Step 1: Update EN layout to inject JSON-LD**

In `src/app/layout.tsx`, add inside the `<body>` element before `<PageFrame>`:
```tsx
import { buildLocalBusinessJsonLd } from '@/lib/seo';
```
Then in the JSX:
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd('en')) }}
/>
```

- [ ] **Step 2: Same for ZH layout**

In `src/app/zh/layout.tsx`, before `<PageFrame>`:
```tsx
import { buildLocalBusinessJsonLd } from '@/lib/seo';
```
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd('zh')) }}
/>
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(seo): inject LocalBusiness JSON-LD per locale"
```

---

### Task 12.3: Add per-page generateMetadata

**Files:**
- Modify: `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/services/page.tsx`, `src/app/contact/page.tsx`, and the 4 ZH equivalents

- [ ] **Step 1: Add to EN home `src/app/page.tsx`**

Add at the top of the file:
```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/',
    title: 'Lumina · 灵境 — Where stillness becomes light',
    description: dict.home.philosophyBody,
  });
}
```

- [ ] **Step 2: Add to `src/app/about/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/about',
    title: `${dict.nav.about} · Lumina`,
    description: dict.about.heroSubheading,
  });
}
```

- [ ] **Step 3: Add to `src/app/services/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/services',
    title: `${dict.nav.services} · Lumina`,
    description: dict.services.heroSubheading,
  });
}
```

- [ ] **Step 4: Add to `src/app/contact/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/en.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'en',
    path: '/contact',
    title: `${dict.nav.contact} · Lumina`,
    description: dict.contact.heroSubheading,
  });
}
```

- [ ] **Step 5: Add to `src/app/zh/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh',
    title: 'Lumina · 灵境 — 於靜，見光',
    description: dict.home.philosophyBody,
  });
}
```

- [ ] **Step 6: Add to `src/app/zh/about/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh/about',
    title: `${dict.nav.about} · 灵境`,
    description: dict.about.heroSubheading,
  });
}
```

- [ ] **Step 7: Add to `src/app/zh/services/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh/services',
    title: `${dict.nav.services} · 灵境`,
    description: dict.services.heroSubheading,
  });
}
```

- [ ] **Step 8: Add to `src/app/zh/contact/page.tsx`**

```ts
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const dict = await import('@/content/zh.json').then((m) => m.default);
  return buildPageMetadata({
    locale: 'zh',
    path: '/zh/contact',
    title: `${dict.nav.contact} · 灵境`,
    description: dict.contact.heroSubheading,
  });
}
```

- [ ] **Step 9: Verify build succeeds**

```bash
pnpm build
```
Expected: no metadata errors. All 8 routes prerender successfully.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat(seo): add per-page generateMetadata with hreflang"
```

---

### Task 12.4: Generate sitemap + robots

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`

- [ ] **Step 1: Create `src/app/sitemap.ts`**

```ts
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
```

- [ ] **Step 2: Create `src/app/robots.ts`**

```ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://lumina-sanctum.com/sitemap.xml',
  };
}
```

- [ ] **Step 3: Verify**

```bash
pnpm build
pnpm start
```
Open `http://localhost:3000/sitemap.xml` and `http://localhost:3000/robots.txt`. Expected: both render valid output. Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(seo): generate sitemap.xml + robots.txt"
```

---

### Task 12.5: Add Baidu verification slot

**Files:**
- Modify: `src/app/zh/layout.tsx`

- [ ] **Step 1: Add meta tag slot**

Inside the ZH layout's returned JSX, add a `<head>` slot via Next.js's `<head>` export. Actually since we are inside an App Router layout, add to `metadata.other`:
```ts
export const metadata: Metadata = {
  title: { default: 'Lumina · 灵境 — 於靜，見光', template: '%s · 灵境' },
  description: '吉隆坡的一處身心靈療癒空間。',
  other: {
    'baidu-site-verification': process.env.NEXT_PUBLIC_BAIDU_VERIFICATION ?? '',
  },
};
```

- [ ] **Step 2: Document the env var in handoff**

Add to `.env.example` (create if missing):
```
NEXT_PUBLIC_FORM_ENDPOINT=
NEXT_PUBLIC_BAIDU_VERIFICATION=
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat(seo): add Baidu verification meta slot + env example"
```

---

## Phase 13 — Performance & Reduced Motion Pass

### Task 13.1: Verify lazy-loading of heavy components

**Files:** none modified — verification only.

- [ ] **Step 1: Build + analyze**

```bash
pnpm build
```
Expected output includes route sizes. Home route's First Load JS should be < 200 KB.

If a route exceeds budget, identify the culprit and wrap it in `dynamic(() => import(...), { ssr: false })`. The `Orb`, `Aurora`, `Particles`, `CardSwap` are already dynamic.

- [ ] **Step 2: Add a comment-only commit if no changes needed**

If no fixes required, skip commit. If you tightened imports, commit:
```bash
git add -A
git commit -m "perf: tighten dynamic imports for heavy components"
```

---

### Task 13.2: Verify reduced-motion behavior

**Files:** none modified — verification only.

- [ ] **Step 1: Open Chrome devtools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`**

- [ ] **Step 2: Reload home page**

Expected: aurora becomes static-feeling, Orb still renders but rotation may continue (acceptable; Three.js animation loop is not driven by CSS transitions). Framer Motion variants animate at ~0ms.

- [ ] **Step 3: If Orb still rotates excessively, conditionally disable in `Hero.tsx`**

Wrap the `Orb` render in a check:
```tsx
const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```
Replace with the static fallback image when `reduceMotion` is true.

- [ ] **Step 4: Commit if changed**

```bash
git add -A
git commit -m "feat(a11y): honor prefers-reduced-motion for Orb"
```

---

## Phase 14 — Documentation

### Task 14.1: Write README.md

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create file**

````markdown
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
````

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "docs: add README"
```

---

### Task 14.2: Write IMAGE_PROMPTS.md

**Files:**
- Create: `docs/IMAGE_PROMPTS.md`

- [ ] **Step 1: Create file**

````markdown
# Image Prompts for image2.0

Drop generated images into `public/images/` with the exact filenames noted.

## hero-fallback.png — 1920×1080

> Ethereal aurora landscape at deep twilight, indigo and violet sky with soft pink and teal aurora ribbons, distant misty mountains, glowing crystal orb suspended in mid-air emitting champagne-gold light, very dark navy ground plane fading to black, cinematic composition, mood of stillness and ceremony, ultra-detailed, photoreal, no people, no text, 16:9.

Crop: center; ensure the crystal orb sits roughly centered-right.

## founder.jpg — 1200×1500 (4:5)

> Editorial portrait of a serene East Asian woman in her early 40s, soft natural light from window, neutral oatmeal linen clothing, gentle direct gaze, premium spa photography, shallow depth of field, no makeup style, very calm mood, soft golden warmth, no text, 4:5 vertical.

## space-1.jpg through space-4.jpg — 1200×1600 each (3:4)

Interior shots of the sanctuary space.

**space-1.jpg:** Quiet treatment room with a single low futon bed, brass tuning forks resting on a folded linen cloth, soft amber sconce light, warm clay walls, dusk light through sheer curtain, premium minimalist Asian interior design, 3:4.

**space-2.jpg:** Close-up of crystal singing bowls on a dark wood table, soft candlelight, small jade plant in the corner, intimate frame, 3:4.

**space-3.jpg:** Wide shot of a meditation room with floor cushions arranged in a half-circle around a low altar with a single white candle and a sprig of dried eucalyptus, raw plaster walls, very calm 3:4.

**space-4.jpg:** Detail of a brass incense holder with a single thin trail of smoke rising in a softly lit room, warm gold light, ceremonial atmosphere, 3:4.

## og/en.png and og/zh.png — 1200×630

**og/en.png:** Centered serif wordmark "Lumina · 灵境" in pearl white over an indigo-violet aurora gradient, tagline below "Where stillness becomes light." in smaller italic serif, champagne-gold underline accent, deep night background, OpenGraph card style, 1200×630.

**og/zh.png:** Same composition with tagline "於靜，見光。" instead, set in elegant CJK serif.

## Aspect & color guidance for all images

Palette: indigo-violet, soft lavender, teal mist, champagne gold, pearl. Avoid: pure black, harsh whites, garish saturation, generic spa stock photo look, visible faces in space shots, modern tech objects, text overlays.
````

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "docs: add image2.0 prompts for all needed visuals"
```

---

### Task 14.3: Write HOSTING.md

**Files:**
- Create: `docs/HOSTING.md`

- [ ] **Step 1: Create file**

````markdown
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
````

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "docs: add hosting/deployment guide"
```

---

### Task 14.4: Write EDITING_COPY.md

**Files:**
- Create: `docs/EDITING_COPY.md`

- [ ] **Step 1: Create file**

````markdown
# Editing copy

All text lives in two files:

- `src/content/en.json` — English copy
- `src/content/zh.json` — 中文 copy

Edit the value (the text after the colon, in quotes). Save. The change is live on next deploy. Do not change the key names (the words before the colon).

## Brand basics

In `src/content/brand.ts`, edit the constants: name, email, phone, address, hours, social URLs.

## Music

1. Drop a new mp3 into `public/audio/yourname.mp3`.
2. In `src/content/music.json`, change one of the three entries:
   ```json
   { "id": "stillpoint", "title": "Your Title", "titleZh": "你的標題", "src": "/audio/yourname.mp3" }
   ```
3. Commit. Redeploy.

## Images

1. Generate via image2.0 using the prompts in `docs/IMAGE_PROMPTS.md`.
2. Drop into `public/images/` with the exact filename listed.
3. Commit. Redeploy.

## Adding a new modality

In both `en.json` and `zh.json`, find `"services" → "items"` and add a new entry. Match the existing shape:

```json
{
  "slug": "new-modality",
  "name": "Display name",
  "teaser": "One-line teaser.",
  "duration": "60 min",
  "description": "Longer paragraph.",
  "benefits": ["First", "Second", "Third"]
}
```

The site picks it up automatically — both the `/services` grid and the contact form dropdown.

## Need help?

If something looks broken after an edit, your JSON probably has a syntax error (missing comma, extra quote). Paste the file into https://jsonlint.com to spot it.
````

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "docs: add non-developer copy editing guide"
```

---

## Phase 15 — Final QA

### Task 15.1: Full test + build + lint pass

**Files:** none modified

- [ ] **Step 1: Run full test suite**

```bash
pnpm test
```
Expected: all tests pass.

- [ ] **Step 2: Run lint**

```bash
pnpm lint
```
Expected: no errors. Warnings acceptable only if pre-existing in scaffold.

- [ ] **Step 3: Run production build**

```bash
pnpm build
```
Expected: build completes. Check route sizes printed at the end:
- Home `/`: First Load JS < 200 KB
- Other routes: < 130 KB

- [ ] **Step 4: Run production server and smoke each route**

```bash
pnpm start
```
Open all 8 routes:
- http://localhost:3000/
- http://localhost:3000/about
- http://localhost:3000/services
- http://localhost:3000/contact
- http://localhost:3000/zh
- http://localhost:3000/zh/about
- http://localhost:3000/zh/services
- http://localhost:3000/zh/contact

Verify each renders without console errors. Ctrl+C.

- [ ] **Step 5: Commit nothing — this is a verification gate**

---

### Task 15.2: Responsive QA matrix

**Files:** none modified

- [ ] **Step 1: Open Chrome devtools → responsive mode**

For each viewport, walk every page and every section. Report any breaks. Fix and re-verify.

- iPhone SE 375×667
- iPhone 14 Pro 393×852
- iPad mini 768×1024
- iPad Pro 1024×1366
- MacBook 1440×900
- 4K 2560×1440

For each: confirm
- No horizontal scroll
- No text clipping
- No overlapping elements
- Touch targets ≥ 44pt on small viewports
- Music toggle visible and tappable
- Header/footer correct
- Cards reflow cleanly

- [ ] **Step 2: Fix any issues inline**

Most likely culprits: a section using `min-w-` on a child, an image with fixed width, a `text-Xxl` without `clamp()`. Adjust and re-verify.

- [ ] **Step 3: Commit any fixes**

```bash
git add -A
git commit -m "fix(responsive): resolve QA matrix issues"
```

---

### Task 15.3: Lighthouse pass

**Files:** none modified

- [ ] **Step 1: Run Lighthouse mobile on each page**

In Chrome devtools → Lighthouse → Mobile, run on each of the 8 routes against the local production server (`pnpm start`).

Targets:
- Performance ≥ 92
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO ≥ 95

- [ ] **Step 2: Fix any failures**

Common fixes:
- LCP too slow → preload hero image, ensure `priority` on `Image`
- CLS → add explicit width/height to all `Image` (handled by `fill` + `sizes`)
- a11y → check color contrast, missing labels
- SEO → confirm `<meta name="description">` present

- [ ] **Step 3: Repeat Lighthouse desktop**

Targets desktop ≥ 98 Performance. If gap, audit the offender.

- [ ] **Step 4: Commit any fixes**

```bash
git add -A
git commit -m "perf: address Lighthouse audit findings"
```

---

### Task 15.4: Push to GitHub

**Files:** none modified

- [ ] **Step 1: Verify remote**

```bash
git remote -v
```
Expected: `origin → https://github.com/CreatiqAI/websitedesign.git`

- [ ] **Step 2: Push**

```bash
git push -u origin main
```
Expected: branch `main` published. Repo populated.

- [ ] **Step 3: Verify on github.com**

Visit the repo URL in a browser. Confirm files present.

---

## Done

The site is complete and pushed when:

- [ ] All 8 routes render correctly EN + 中
- [ ] All 6 device viewports pass manual responsive QA
- [ ] Music toggle works, persists, switches tracks, respects autoplay policy
- [ ] Language pill swaps between EN and 中 preserving route
- [ ] Lighthouse hits §15.3 targets on every page
- [ ] `pnpm test` passes
- [ ] `pnpm build` produces clean output
- [ ] Sitemap, robots, JSON-LD validate
- [ ] All `docs/*.md` exist with non-placeholder content
- [ ] Repo pushed to GitHub
