# Aven Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first production-ready `Aven` homepage as a responsive, editorial-style premium brand site based on the approved design spec.

**Architecture:** Use a Next.js App Router app with a single homepage route, a small set of reusable presentational components, and one global design-token stylesheet. Keep content local and static for now because the approved scope is a single concept homepage, not a CMS-backed marketing system.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Testing Library, Vitest, Playwright

---

## File Structure

### Create

- `package.json` - project scripts and dependencies
- `tsconfig.json` - TypeScript config
- `next.config.ts` - Next.js config
- `postcss.config.mjs` - Tailwind PostCSS wiring
- `.gitignore` - ignore build and dependency artifacts
- `vitest.config.ts` - unit test config
- `playwright.config.ts` - browser smoke test config
- `app/layout.tsx` - root HTML shell and metadata
- `app/page.tsx` - homepage composition
- `app/globals.css` - design tokens and global styles
- `components/site-header.tsx` - top navigation and CTA row
- `components/hero-section.tsx` - hero copy, buttons, and floating callouts
- `components/value-grid.tsx` - three-card value section
- `components/editorial-section.tsx` - shared text/image section wrapper
- `components/product-detail-section.tsx` - product craft section
- `components/site-footer-cta.tsx` - closing conversion block
- `components/ui/pill-button.tsx` - reusable button primitive
- `components/ui/floating-card.tsx` - elevated artifact card primitive
- `lib/site-content.ts` - static homepage content model
- `tests/app/homepage.test.tsx` - homepage rendering tests
- `tests/e2e/homepage.spec.ts` - responsive smoke test
- `tests/setup.ts` - testing-library setup

### Modify

- `docs/superpowers/specs/2026-07-03-aven-homepage-design.md` - no changes planned

## Task 1: Bootstrap the App Shell

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `.gitignore`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`

- [ ] **Step 1: Write the failing route test**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the approved Aven hero headline", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        name: /a quieter standard for clean living\./i,
      }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- --runInBand
```

Expected: FAIL because the project files and test runner do not exist yet.

- [ ] **Step 3: Create the minimal app shell and toolchain**

`package.json`

```json
{
  "name": "aven",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "next": "15.3.4",
    "react": "19.1.0",
    "react-dom": "19.1.0"
  },
  "devDependencies": {
    "@playwright/test": "1.54.1",
    "@testing-library/jest-dom": "6.6.3",
    "@testing-library/react": "16.3.0",
    "@testing-library/user-event": "14.6.1",
    "@types/node": "24.0.10",
    "@types/react": "19.1.8",
    "@types/react-dom": "19.1.6",
    "autoprefixer": "10.4.21",
    "jsdom": "26.1.0",
    "postcss": "8.5.6",
    "tailwindcss": "4.1.11",
    "typescript": "5.8.3",
    "vitest": "3.2.4"
  }
}
```

`tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

`next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

`postcss.config.mjs`

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

`.gitignore`

```gitignore
node_modules
.next
playwright-report
test-results
coverage
```

`app/layout.tsx`

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aven",
  description: "Quiet order for refined living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

`app/page.tsx`

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>A quieter standard for clean living.</h1>
    </main>
  );
}
```

- [ ] **Step 4: Add minimal testing setup**

`vitest.config.ts`

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
  },
  resolve: {
    alias: {
      "@": new URL(".", import.meta.url).pathname,
    },
  },
});
```

`tests/setup.ts`

```ts
import "@testing-library/jest-dom/vitest";
```

`tests/app/homepage.test.tsx`

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the approved Aven hero headline", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        name: /a quieter standard for clean living\./i,
      }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 5: Install dependencies**

Run:

```bash
npm install
```

Expected: PASS with `added` packages and a generated `package-lock.json`.

- [ ] **Step 6: Run the test to verify it passes**

Run:

```bash
npm test -- --runInBand
```

Expected: PASS with `1 passed`.

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "feat: bootstrap aven next app"
```

## Task 2: Add Design Tokens and Global Layout Rules

**Files:**
- Create: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write the failing style-oriented test**

Add this test case to `tests/app/homepage.test.tsx`:

```tsx
it("renders the page inside the editorial shell", () => {
  render(<HomePage />);
  expect(screen.getByRole("main")).toHaveClass("min-h-screen");
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- --runInBand
```

Expected: FAIL because the `main` element does not have the required class.

- [ ] **Step 3: Implement global tokens and surface rules**

`app/globals.css`

```css
@import "tailwindcss";

:root {
  --color-ink-black: #17191c;
  --color-paper-white: #ffffff;
  --color-mist-gray: #f2f2f3;
  --color-fog-white: #fafafb;
  --color-slate-gray: #777b86;
  --color-ash-gray: #979799;
  --color-smoke-gray: #a3a6af;
  --color-blush-peach: #fbe1d1;
  --color-sienna-brown: #5d2a1a;
  --page-max-width: 1200px;
  --shadow-floating: rgba(4, 23, 43, 0.05) 0px 0px 0px 1px,
    rgba(0, 0, 0, 0.1) 0px 20px 25px -5px,
    rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: linear-gradient(180deg, #ffffff 0%, #fcfbfa 100%);
  color: var(--color-ink-black);
  font-family: "Sohne", "Helvetica Neue", Arial, sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}

.font-editorial {
  font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
}

.page-shell {
  width: min(var(--page-max-width), calc(100% - 48px));
  margin: 0 auto;
}
```

Update `app/layout.tsx` body:

```tsx
      <body className="antialiased">{children}</body>
```

Update `app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="page-shell py-24">
        <h1 className="font-editorial text-5xl text-[var(--color-ink-black)] md:text-7xl">
          A quieter standard for clean living.
        </h1>
      </section>
    </main>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run:

```bash
npm test -- --runInBand
```

Expected: PASS with `2 passed`.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css app/layout.tsx app/page.tsx tests/app/homepage.test.tsx
git commit -m "feat: add aven design tokens"
```

## Task 3: Build the Reusable Content Model and UI Primitives

**Files:**
- Create: `lib/site-content.ts`
- Create: `components/ui/pill-button.tsx`
- Create: `components/ui/floating-card.tsx`
- Modify: `tests/app/homepage.test.tsx`

- [ ] **Step 1: Write the failing component test**

Add this test case to `tests/app/homepage.test.tsx`:

```tsx
it("renders both primary hero actions", () => {
  render(<HomePage />);
  expect(screen.getByRole("link", { name: /discover the robot/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /book a private demo/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- --runInBand
```

Expected: FAIL because the CTA links do not exist.

- [ ] **Step 3: Create the shared content model**

`lib/site-content.ts`

```ts
export const siteContent = {
  nav: {
    brand: "Aven",
    links: ["Residences", "Craft", "Advisory"],
    cta: "Book a Private Demo",
  },
  hero: {
    title: "A quieter standard for clean living.",
    body:
      "Aven creates intelligent floor care for refined homes, combining quiet performance with a seamless sense of order.",
    primaryAction: "Discover the Robot",
    secondaryAction: "Book a Private Demo",
    cards: [
      "Ultra-quiet operation",
      "Precision edge cleaning",
      "Self-maintained docking",
    ],
  },
  values: [
    {
      title: "Quiet by Design",
      body: "A softer acoustic presence for homes that value stillness.",
    },
    {
      title: "Precision in Every Pass",
      body: "Controlled navigation across edges, corners, and open floor plans.",
    },
    {
      title: "Effortless Over Time",
      body: "A daily care experience shaped to feel seamless from use to upkeep.",
    },
  ],
} as const;
```

`components/ui/pill-button.tsx`

```tsx
import Link from "next/link";

type PillButtonProps = {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
};

export function PillButton({
  href,
  variant = "primary",
  children,
}: PillButtonProps) {
  const className =
    variant === "primary"
      ? "inline-flex items-center rounded-full bg-[var(--color-ink-black)] px-5 py-3 text-sm text-white transition hover:opacity-90"
      : "inline-flex items-center rounded-full border border-[var(--color-ink-black)] px-5 py-3 text-sm text-[var(--color-ink-black)] transition hover:bg-[var(--color-ink-black)] hover:text-white";

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
```

`components/ui/floating-card.tsx`

```tsx
type FloatingCardProps = {
  title: string;
  eyebrow?: string;
};

export function FloatingCard({ title, eyebrow }: FloatingCardProps) {
  return (
    <div className="rounded-[20px] bg-white px-4 py-4 shadow-[var(--shadow-floating)]">
      {eyebrow ? (
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--color-ash-gray)]">
          {eyebrow}
        </p>
      ) : null}
      <p className="text-sm text-[var(--color-ink-black)]">{title}</p>
    </div>
  );
}
```

- [ ] **Step 4: Use the content model in the homepage**

Update `app/page.tsx`:

```tsx
import { PillButton } from "@/components/ui/pill-button";
import { FloatingCard } from "@/components/ui/floating-card";
import { siteContent } from "@/lib/site-content";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="page-shell py-24">
        <div className="flex flex-col gap-8">
          <h1 className="font-editorial max-w-4xl text-5xl text-[var(--color-ink-black)] md:text-7xl">
            {siteContent.hero.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[var(--color-slate-gray)]">
            {siteContent.hero.body}
          </p>
          <div className="flex flex-wrap gap-4">
            <PillButton href="#product">{siteContent.hero.primaryAction}</PillButton>
            <PillButton href="#advisory" variant="ghost">
              {siteContent.hero.secondaryAction}
            </PillButton>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {siteContent.hero.cards.map((card) => (
              <FloatingCard key={card} title={card} eyebrow="Aven" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run the test to verify it passes**

Run:

```bash
npm test -- --runInBand
```

Expected: PASS with `3 passed`.

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx components/ui lib/site-content.ts tests/app/homepage.test.tsx
git commit -m "feat: add aven homepage primitives"
```

## Task 4: Compose the Full Homepage Sections

**Files:**
- Create: `components/site-header.tsx`
- Create: `components/hero-section.tsx`
- Create: `components/value-grid.tsx`
- Create: `components/editorial-section.tsx`
- Create: `components/product-detail-section.tsx`
- Create: `components/site-footer-cta.tsx`
- Modify: `lib/site-content.ts`
- Modify: `app/page.tsx`
- Modify: `tests/app/homepage.test.tsx`

- [ ] **Step 1: Write the failing section coverage test**

Add this test case to `tests/app/homepage.test.tsx`:

```tsx
it("renders the approved brand and closing sections", () => {
  render(<HomePage />);
  expect(
    screen.getByRole("heading", {
      name: /designed to disappear into the rhythm of home\./i,
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: /bring quiet precision home\./i,
    }),
  ).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- --runInBand
```

Expected: FAIL because the intermediate and closing sections do not exist.

- [ ] **Step 3: Expand the content model**

Replace `lib/site-content.ts` with:

```ts
export const siteContent = {
  nav: {
    brand: "Aven",
    links: ["Residences", "Craft", "Advisory"],
    cta: "Book a Private Demo",
  },
  hero: {
    title: "A quieter standard for clean living.",
    body:
      "Aven creates intelligent floor care for refined homes, combining quiet performance with a seamless sense of order.",
    primaryAction: "Discover the Robot",
    secondaryAction: "Book a Private Demo",
    cards: [
      "Ultra-quiet operation",
      "Precision edge cleaning",
      "Self-maintained docking",
    ],
  },
  brandStatement: {
    title: "Designed to disappear into the rhythm of home.",
    body:
      "In exceptional spaces, comfort is often defined by what goes unnoticed. Aven is built to care for the home with precision, calm, and minimal interruption.",
  },
  valuesTitle: "Care, reduced to what matters.",
  values: [
    {
      title: "Quiet by Design",
      body: "A softer acoustic presence for homes that value stillness.",
    },
    {
      title: "Precision in Every Pass",
      body: "Controlled navigation across edges, corners, and open floor plans.",
    },
    {
      title: "Effortless Over Time",
      body: "A daily care experience shaped to feel seamless from use to upkeep.",
    },
  ],
  livingSpaces: {
    title: "Made for residences where every detail matters.",
    body:
      "From open living rooms to private suites, Aven moves through the home with a quiet sense of consistency. Clean floors become part of the atmosphere, not the agenda.",
    details: ["Open-plan living", "Stone and oak transitions", "Private suite calm"],
  },
  productDetail: {
    title: "Engineered with restraint.",
    body:
      "Every line, surface, and interaction is considered to support a quieter relationship with technology at home.",
    callouts: [
      "Low-profile silhouette",
      "Considered docking design",
      "Refined material finish",
      "Minimal maintenance flow",
    ],
  },
  closing: {
    title: "Bring quiet precision home.",
    body:
      "Discover how Aven fits into residences designed for calm, clarity, and everyday ease.",
    primaryAction: "Request Product Details",
    secondaryAction: "Speak with an Advisor",
  },
} as const;
```

- [ ] **Step 4: Create the section components**

`components/site-header.tsx`

```tsx
import { PillButton } from "@/components/ui/pill-button";
import { siteContent } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="page-shell flex items-center justify-between py-6">
      <div className="text-lg tracking-[0.18em] text-[var(--color-ink-black)]">
        {siteContent.nav.brand}
      </div>
      <nav className="hidden gap-8 text-sm text-[var(--color-slate-gray)] md:flex">
        {siteContent.nav.links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </nav>
      <PillButton href="#advisory">{siteContent.nav.cta}</PillButton>
    </header>
  );
}
```

`components/hero-section.tsx`

```tsx
import { FloatingCard } from "@/components/ui/floating-card";
import { PillButton } from "@/components/ui/pill-button";
import { siteContent } from "@/lib/site-content";

export function HeroSection() {
  return (
    <section className="page-shell grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
      <div className="flex flex-col justify-center gap-8">
        <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-ash-gray)]">
          Quiet order for refined living
        </p>
        <h1 className="font-editorial max-w-4xl text-5xl leading-[1.05] md:text-[5.625rem]">
          {siteContent.hero.title}
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-[var(--color-slate-gray)]">
          {siteContent.hero.body}
        </p>
        <div className="flex flex-wrap gap-4">
          <PillButton href="#product">{siteContent.hero.primaryAction}</PillButton>
          <PillButton href="#advisory" variant="ghost">
            {siteContent.hero.secondaryAction}
          </PillButton>
        </div>
      </div>
      <div className="relative min-h-[420px] rounded-[32px] bg-[linear-gradient(160deg,#f7f4f1_0%,#ffffff_58%,#f4eee9_100%)] p-6">
        <div className="absolute left-6 top-6 max-w-[220px]">
          <FloatingCard title={siteContent.hero.cards[0]} eyebrow="Presence" />
        </div>
        <div className="absolute right-4 top-24 max-w-[220px]">
          <FloatingCard title={siteContent.hero.cards[1]} eyebrow="Precision" />
        </div>
        <div className="absolute bottom-6 left-10 max-w-[220px]">
          <FloatingCard title={siteContent.hero.cards[2]} eyebrow="Care" />
        </div>
        <div className="absolute bottom-0 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full border border-white/60 bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#dbd6d0_70%,#c7c0b8_100%)] shadow-[0_30px_80px_rgba(23,25,28,0.12)]" />
        <div className="absolute bottom-12 left-1/2 h-20 w-44 -translate-x-1/2 rounded-[9999px] bg-[rgba(23,25,28,0.08)] blur-2xl" />
      </div>
    </section>
  );
}
```

`components/value-grid.tsx`

```tsx
import { siteContent } from "@/lib/site-content";

export function ValueGrid() {
  return (
    <section className="bg-[var(--color-fog-white)] py-20">
      <div className="page-shell">
        <h2 className="font-editorial mb-10 max-w-3xl text-4xl md:text-5xl">
          {siteContent.valuesTitle}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {siteContent.values.map((value) => (
            <article key={value.title} className="rounded-[24px] bg-[var(--color-mist-gray)] p-8">
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[var(--color-ash-gray)]">
                Value
              </p>
              <h3 className="mb-4 text-2xl text-[var(--color-ink-black)]">{value.title}</h3>
              <p className="leading-7 text-[var(--color-slate-gray)]">{value.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

`components/editorial-section.tsx`

```tsx
type EditorialSectionProps = {
  id: string;
  title: string;
  body: string;
  details: string[];
  reverse?: boolean;
};

export function EditorialSection({
  id,
  title,
  body,
  details,
  reverse = false,
}: EditorialSectionProps) {
  return (
    <section id={id} className="page-shell grid gap-10 py-24 md:grid-cols-2">
      <div className={reverse ? "md:order-2" : ""}>
        <p className="mb-5 text-sm uppercase tracking-[0.24em] text-[var(--color-ash-gray)]">
          Residence
        </p>
        <h2 className="font-editorial mb-6 text-4xl leading-tight md:text-6xl">{title}</h2>
        <p className="max-w-xl text-lg leading-8 text-[var(--color-slate-gray)]">{body}</p>
      </div>
      <div className={reverse ? "md:order-1" : ""}>
        <div className="rounded-[28px] bg-[var(--color-mist-gray)] p-6">
          <div className="mb-10 aspect-[4/5] rounded-[24px] bg-[linear-gradient(180deg,#f6f2ee_0%,#dfd7cf_100%)]" />
          <div className="grid gap-3">
            {details.map((detail) => (
              <div
                key={detail}
                className="rounded-[20px] bg-white px-4 py-4 text-sm text-[var(--color-ink-black)] shadow-[var(--shadow-floating)]"
              >
                {detail}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

`components/product-detail-section.tsx`

```tsx
import { siteContent } from "@/lib/site-content";

export function ProductDetailSection() {
  return (
    <section id="product" className="bg-[var(--color-fog-white)] py-24">
      <div className="page-shell grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.24em] text-[var(--color-ash-gray)]">
            Craft
          </p>
          <h2 className="font-editorial mb-6 text-4xl leading-tight md:text-6xl">
            {siteContent.productDetail.title}
          </h2>
          <p className="max-w-lg text-lg leading-8 text-[var(--color-slate-gray)]">
            {siteContent.productDetail.body}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-white p-6 shadow-[var(--shadow-floating)]">
            <div className="mb-6 aspect-square rounded-[24px] bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#d8d1ca_72%,#c4beb7_100%)]" />
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ash-gray)]">
              Signature form
            </p>
          </div>
          <div className="grid gap-4">
            {siteContent.productDetail.callouts.map((callout) => (
              <div key={callout} className="rounded-[24px] bg-[var(--color-mist-gray)] p-6">
                <p className="text-lg text-[var(--color-ink-black)]">{callout}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

`components/site-footer-cta.tsx`

```tsx
import { PillButton } from "@/components/ui/pill-button";
import { siteContent } from "@/lib/site-content";

export function SiteFooterCta() {
  return (
    <section id="advisory" className="page-shell py-24">
      <div className="rounded-[32px] bg-[var(--color-blush-peach)] px-8 py-12 text-[var(--color-sienna-brown)] md:px-12">
        <p className="mb-5 text-sm uppercase tracking-[0.22em]">Advisory</p>
        <h2 className="font-editorial mb-6 max-w-3xl text-4xl leading-tight md:text-6xl">
          {siteContent.closing.title}
        </h2>
        <p className="mb-8 max-w-2xl text-lg leading-8">{siteContent.closing.body}</p>
        <div className="flex flex-wrap gap-4">
          <PillButton href="#contact">{siteContent.closing.primaryAction}</PillButton>
          <PillButton href="#contact" variant="ghost">
            {siteContent.closing.secondaryAction}
          </PillButton>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Compose the homepage**

Replace `app/page.tsx` with:

```tsx
import { EditorialSection } from "@/components/editorial-section";
import { HeroSection } from "@/components/hero-section";
import { ProductDetailSection } from "@/components/product-detail-section";
import { SiteFooterCta } from "@/components/site-footer-cta";
import { SiteHeader } from "@/components/site-header";
import { ValueGrid } from "@/components/value-grid";
import { siteContent } from "@/lib/site-content";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <EditorialSection
        id="residences"
        title={siteContent.brandStatement.title}
        body={siteContent.brandStatement.body}
        details={["Quiet movement", "Architectural calm", "Minimal interruption"]}
      />
      <ValueGrid />
      <EditorialSection
        id="craft"
        title={siteContent.livingSpaces.title}
        body={siteContent.livingSpaces.body}
        details={siteContent.livingSpaces.details}
        reverse
      />
      <ProductDetailSection />
      <SiteFooterCta />
    </main>
  );
}
```

- [ ] **Step 6: Run the test to verify it passes**

Run:

```bash
npm test -- --runInBand
```

Expected: PASS with `4 passed`.

- [ ] **Step 7: Commit**

```bash
git add app/page.tsx components lib/site-content.ts tests/app/homepage.test.tsx
git commit -m "feat: compose aven homepage sections"
```

## Task 5: Add Responsive Polish, Metadata, and Accessibility Checks

**Files:**
- Modify: `app/layout.tsx`
- Modify: `components/site-header.tsx`
- Modify: `components/hero-section.tsx`
- Modify: `components/site-footer-cta.tsx`
- Modify: `tests/app/homepage.test.tsx`

- [ ] **Step 1: Write the failing accessibility test**

Add this test case to `tests/app/homepage.test.tsx`:

```tsx
it("exposes landmark navigation and descriptive metadata content", () => {
  render(<HomePage />);
  expect(screen.getByRole("navigation")).toBeInTheDocument();
  expect(screen.getByText(/quiet order for refined living/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```bash
npm test -- --runInBand
```

Expected: FAIL if the navigation landmark or copy is missing in final markup.

- [ ] **Step 3: Add semantic and responsive polish**

Update `app/layout.tsx` metadata:

```tsx
export const metadata: Metadata = {
  title: "Aven | Quiet order for refined living",
  description:
    "Premium robotic floor care for refined homes, designed around calm, precision, and seamless daily maintenance.",
};
```

Update `components/site-header.tsx` nav opening tag:

```tsx
      <nav
        aria-label="Primary"
        className="hidden gap-8 text-sm text-[var(--color-slate-gray)] md:flex"
      >
```

Update `components/hero-section.tsx` wrapper classes:

```tsx
    <section className="page-shell grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24 lg:py-32">
```

Update `components/site-footer-cta.tsx` action wrapper:

```tsx
        <div className="flex flex-wrap gap-4" id="contact">
```

- [ ] **Step 4: Run the unit tests to verify they pass**

Run:

```bash
npm test -- --runInBand
```

Expected: PASS with `5 passed`.

- [ ] **Step 5: Run the production build**

Run:

```bash
npm run build
```

Expected: PASS with a successful Next.js production build.

- [ ] **Step 6: Commit**

```bash
git add app/layout.tsx components/site-header.tsx components/hero-section.tsx components/site-footer-cta.tsx tests/app/homepage.test.tsx
git commit -m "feat: polish aven homepage accessibility"
```

## Task 6: Add End-to-End Smoke Coverage

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/homepage.spec.ts`

- [ ] **Step 1: Write the smoke test**

`playwright.config.ts`

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:3000",
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
  },
  projects: [
    {
      name: "chromium-desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "iphone",
      use: { ...devices["iPhone 13"] },
    },
  ],
});
```

`tests/e2e/homepage.spec.ts`

```ts
import { expect, test } from "@playwright/test";

test("homepage renders key brand sections", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "A quieter standard for clean living." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Designed to disappear into the rhythm of home.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Bring quiet precision home." }),
  ).toBeVisible();
});
```

- [ ] **Step 2: Run the smoke test**

Run:

```bash
npx playwright install
npm run test:e2e
```

Expected: PASS for desktop and mobile projects.

- [ ] **Step 3: Commit**

```bash
git add playwright.config.ts tests/e2e/homepage.spec.ts
git commit -m "test: add aven homepage smoke coverage"
```

## Self-Review

### Spec coverage

- Hero section: covered in Tasks 1, 3, and 4
- Brand statement: covered in Task 4
- Core values grid: covered in Task 4
- Living spaces section: covered in Task 4
- Product detail section: covered in Task 4
- Closing CTA: covered in Task 4
- Responsive and accessible presentation: covered in Task 5
- Browser-level verification: covered in Task 6

No approved homepage requirement is missing from the plan.

### Placeholder scan

No `TBD`, `TODO`, or abstract “implement later” steps remain. Each task includes exact files, concrete code, and exact commands.

### Type consistency

- `siteContent` keys used in section components match the definitions in `lib/site-content.ts`
- CTA labels and section titles align with the approved spec
- Shared component names are consistent across the plan

Plan complete and saved to `docs/superpowers/plans/2026-07-03-aven-homepage-implementation.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

Which approach?
