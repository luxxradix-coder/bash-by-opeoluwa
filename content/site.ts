import type { NavLink, Social } from "@/lib/types";

/*
  ── SITE CONFIG ──────────────────────────────────────────────
  Global brand + navigation data. Replace the contact block,
  socials and announcement copy with real values at launch.
  ─────────────────────────────────────────────────────────────
*/

export const siteConfig = {
  name: "Bash by Opeoluwa",
  /** Wordmark rendering — split for tracking control in the header. */
  wordmark: "BASH BY OPEOLUWA",
  url: "https://bashbyopeoluwa.com",
  description:
    "Architectural luxury ready-to-wear, made in Lagos. Bash by Opeoluwa dresses the modern African woman in clean structural tailoring and considered craft — shipped worldwide.",

  // TODO: replace with the real announcement / promotional message.
  announcement: "Worldwide shipping from Lagos — explore the new season.",

  contact: {
    // TODO: replace with the real atelier address.
    addressLine: "14 Akin Olugbade Street, Victoria Island",
    city: "Lagos, Nigeria",
    email: "atelier@bashbyopeoluwa.com",
    phone: "+234 000 000 0000",
  },

  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ] satisfies Social[],
} as const;

/** Primary navigation. */
export const primaryNav: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Lookbook", href: "/#lookbook" },
  { label: "About", href: "/#story" },
  { label: "Contact", href: "/#footer" },
];

/** Footer link columns. */
export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Shop",
    links: [
      { label: "New In", href: "/collections/new-in" },
      { label: "Ready-to-Wear", href: "/collections/ready-to-wear" },
      { label: "Occasion", href: "/collections/occasion" },
      { label: "All Pieces", href: "/shop" },
    ],
  },
  {
    heading: "Atelier",
    links: [
      { label: "Our Story", href: "/#story" },
      { label: "Lookbook", href: "/#lookbook" },
      { label: "Press", href: "/#press" },
      { label: "Sustainability", href: "/#story" },
    ],
  },
  {
    heading: "Client Care",
    links: [
      { label: "Shipping", href: "/#footer" },
      { label: "Returns", href: "/#footer" },
      { label: "Size Guide", href: "/#footer" },
      { label: "Contact", href: "/#footer" },
    ],
  },
];
