# Bash by Opeoluwa — marketing site

A production-grade, multi-section marketing landing page for **Bash by Opeoluwa**, a
contemporary luxury ready-to-wear womenswear label based in Lagos. The aesthetic is
modern and architectural: structural grids, generous whitespace, editorial typography,
full-bleed imagery and restrained motion.

> **Status:** front-end scaffold with on-brand placeholder content and imagery.
> Every place that needs real photography, copy, or a backend is marked with a
> `TODO` / `CONNECT HERE` comment in the source.

---

## Tech stack

| Concern        | Choice                                                            |
| -------------- | ----------------------------------------------------------------- |
| Framework      | **Next.js 16** (App Router) + **TypeScript**                      |
| Styling        | **Tailwind CSS v4** — design tokens live in CSS via `@theme`      |
| Motion         | **Framer Motion** (`motion` package), reduced-motion aware        |
| Images         | **next/image** (responsive, lazy below the fold, no layout shift) |
| Fonts          | **next/font** — self-hosted **Fraunces** (display) + **Manrope**  |
| Deploy target  | **Vercel** (clean `next build`, fully static)                     |

> **Note on Tailwind v4:** there is no `tailwind.config.js`. All design tokens
> (colour, type scale, spacing, easing) are centralised in the `@theme` block at the
> top of [`app/globals.css`](app/globals.css) — that file _is_ the design-token config.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (Turbopack)
npm run start    # serve the production build
npm run lint     # ESLint
```

Requires Node.js 20.9+ (Next 16 minimum).

---

## Project structure

```
app/
  layout.tsx        Root layout: fonts, metadata, OG/Twitter, JSON-LD, skip link
  page.tsx          Home page — composes all sections top-to-bottom
  shop/             /shop (catalogue grid) + /shop/[product] (detail page, SSG)
  collections/      /collections (listing) + /collections/[slug] (detail, SSG)
  api/subscribe/    POST route handler for newsletter signup (connect ESP here)
  not-found.tsx     Branded 404
  globals.css       Design tokens (@theme) + base styles + reduced-motion safety net
  sitemap.ts        sitemap.xml (home + shop + every collection)
  robots.ts         robots.txt
components/
  layout/           Header (+ announcement bar), MobileMenu, Footer, InteriorLayout
  sections/         Hero, NewArrivals, BrandStory, ShopByCategory, Lookbook,
                    Bestsellers, Press, Newsletter, InstagramFeed
  ui/               Reusable primitives: Container, Eyebrow, Media, ProductCard,
                    Reveal (scroll animation), SectionHeading
content/            ← TYPED CONTENT. Edit these, not the JSX.
  site.ts           Brand name, nav, announcement, contact, socials, footer columns
  products.ts       New arrivals + bestsellers catalogue
  editorial.ts      Hero, brand story, lookbook, categories, press, Instagram
lib/
  types.ts          Shared content types (the CMS/commerce contract)
  format.ts         ₦ / $ currency formatting
  motion.ts         Shared Framer Motion variants + easing
public/images/      Placeholder SVGs (generated — see below)
scripts/
  generate-placeholders.mjs   Regenerates the placeholder imagery
```

---

## Where to plug in real data, photography & services

Everything is content-driven, so swapping placeholders for the real thing rarely
touches component code. Search the repo for `TODO` and `CONNECT HERE`.

### 1. Photography
- Placeholders are generated SVGs in `public/images/`. Replace each file with a real,
  optimised asset **using the same filename and aspect ratio** (3:4 product/portrait,
  16:9 editorial, 1:1 social, 1200×630 OG). All imagery flows through
  [`components/ui/Media.tsx`](components/ui/Media.tsx).
- Regenerate placeholders any time with `node scripts/generate-placeholders.mjs`.
- When serving real photography from a CDN, add the host to `images.remotePatterns`
  in [`next.config.ts`](next.config.ts) (and you can drop `dangerouslyAllowSVG`).
- The hero supports a muted autoplay `<video>` — see the commented example in
  [`components/sections/Hero.tsx`](components/sections/Hero.tsx).

### 2. Copy
All copy is placeholder and lives in `content/`. It is confident/understated/luxury
and marked with `TODO` where a final brand line is expected.

### 3. E-commerce (Shopify / Storefront API)
- Products are typed in [`content/products.ts`](content/products.ts) against the
  `Product` shape in [`lib/types.ts`](lib/types.ts). Replace the arrays with a fetch
  from the Storefront API returning the same shape — the catalogue, collection and
  product detail (`/shop/[product]`) pages render unchanged.
- The detail page's size selector + add-to-bag live in
  [`components/product/AddToBag.tsx`](components/product/AddToBag.tsx) — the `CONNECT HERE`
  comment marks where to call a real cart mutation (`cartLinesAdd`). The header
  cart/search icons are likewise stubbed.

### 4. Headless CMS (Sanity)
The `content/` files mirror what a CMS would return. Point each export at a Sanity
query (typed to `lib/types.ts`) and the sections render unchanged.

### 5. Newsletter (Klaviyo / Mailchimp)
The form in [`components/sections/Newsletter.tsx`](components/sections/Newsletter.tsx)
POSTs to a real route handler at
[`app/api/subscribe/route.ts`](app/api/subscribe/route.ts), which validates the email
server-side (returns `200` / `422` / `405`). The handler currently logs and returns
success — replace the `CONNECT HERE` block with a call to your ESP, reading the key
from an env var (e.g. `KLAVIYO_API_KEY`) so it never reaches the client.

### 6. Instagram feed
[`components/sections/InstagramFeed.tsx`](components/sections/InstagramFeed.tsx) uses
static squares. Swap for the Instagram Graph API or an embed service and link real
post permalinks.

---

## Design system

Defined as Tailwind tokens in [`app/globals.css`](app/globals.css):

- **Colour** — `bone` background, `ink` text, `stone` secondary, `clay` (West African
  terracotta accent, used sparingly), `line` hairlines. The Lookbook + Footer use the
  dark variant (`ink` ground, `bone` text).
- **Type** — Fraunces (display serif) / Manrope (grotesque body) / uppercase wide-tracked
  eyebrows (`.text-eyebrow`). Modular scale via `--text-*` tokens.
- **Motion** — slow editorial easing; scroll reveals and image hover-zoom, all gated by
  `prefers-reduced-motion`.

---

## Accessibility, SEO & performance

- Semantic landmarks (`header`/`main`/`footer`/`nav`/`section`), logical headings,
  descriptive `alt`, visible focus rings, skip link.
- Mobile menu is a focus-trapped dialog (ESC to close, returns focus to trigger,
  background scroll locked).
- Per-page metadata, Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`, and
  JSON-LD `Organization` structured data.
- `next/image` with fixed aspect ratios (no CLS), self-hosted fonts (no FOUT),
  minimal client JS — the page prerenders as static content.

> **Before launch:** replace the OG image (`public/images/og-default.svg`) with a real
> 1200×630 raster, add a real `favicon`/`apple-icon`, and set the production domain in
> [`content/site.ts`](content/site.ts) (`siteConfig.url`).

---

## Out of scope (clean seams left in place)

Checkout (Shopify), Sanity CMS, multi-currency (NGN/USD/GBP), customer accounts,
search backend, and email integration are intentionally not built — the typed content
layer and stubbed handlers are structured so each can be wired in without a rewrite.
