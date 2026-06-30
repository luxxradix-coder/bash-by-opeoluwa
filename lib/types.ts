/*
  Shared content types. Every section is driven by typed data in /content,
  so a headless CMS (Sanity) or a commerce backend (Shopify Storefront API)
  can populate these same shapes later without touching component code.
*/

export type ImageRef = {
  /** Path under /public, or a remote URL once real photography is wired in. */
  src: string;
  /** Descriptive alt text — required for accessibility. */
  alt: string;
  /** Intrinsic dimensions so next/image avoids layout shift. */
  width: number;
  height: number;
};

export type NavLink = {
  label: string;
  href: string;
};

export type Social = {
  label: string;
  href: string;
};

export type Product = {
  id: string;
  name: string;
  /** Price in Nigerian Naira (kobo not used — whole naira). */
  priceNGN: number;
  /** Approximate USD price shown as a secondary note. */
  priceUSD: number;
  category: string;
  image: ImageRef;
  /** Optional second image revealed on hover / shown on the detail page. */
  hoverImage?: ImageRef;
  /** Marketing flag, e.g. "New" or "Signature". */
  tag?: string;
  /** Short editorial description shown on the product detail page. */
  description?: string;
  /** Composition & care bullet points. */
  details?: string[];
  /** Available sizes (defaults applied on the PDP when omitted). */
  sizes?: string[];
};

export type Category = {
  id: string;
  name: string;
  blurb: string;
  href: string;
  image: ImageRef;
};

export type PressItem = {
  name: string;
  /** Wordmark rendered as text (placeholder for a real SVG logo). */
};

export type EditorialBlock = {
  eyebrow: string;
  title: string;
  body: string[];
  image: ImageRef;
  cta?: NavLink;
};

export type InstagramPost = {
  id: string;
  href: string;
  image: ImageRef;
};
