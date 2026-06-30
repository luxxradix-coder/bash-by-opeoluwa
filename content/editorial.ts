import type { Category, EditorialBlock, InstagramPost } from "@/lib/types";

/*
  ── EDITORIAL & MERCHANDISING CONTENT ────────────────────────
  Brand story, lookbook feature, categories, press and social.
  All copy below is PLACEHOLDER — confident, understated, luxury.
  Replace before launch (marked per block).
  ─────────────────────────────────────────────────────────────
*/

/* Hero — short brand statement over full-bleed photography. */
export const hero = {
  eyebrow: "Lagos · Worldwide",
  // TODO: replace headline with final brand line.
  headline: "Architecture\nfor the body.",
  statement:
    "Considered tailoring and quiet luxury for the modern African woman — designed and made in Lagos.",
  ctaLabel: "Shop the Collection",
  ctaHref: "#new-arrivals",
  image: {
    src: "/images/hero-main.svg",
    alt: "Model in a sculpted Bash by Opeoluwa look against a warm architectural backdrop.",
    width: 1600,
    height: 2000,
  },
};

/* Brand story / philosophy — editorial split layout. */
export const story: EditorialBlock = {
  eyebrow: "The Atelier",
  title: "Made by hand, in Lagos.",
  body: [
    "Bash by Opeoluwa begins with structure — the line of a shoulder, the fall of a hem, the discipline of a single seam. Each piece is cut and finished in our Victoria Island atelier, where modern tailoring meets a West African sensibility for colour and craft.",
    "We design slowly and in small runs, for women who dress with intention. The result is ready-to-wear that feels architectural yet quietly personal — made to be worn, and kept.",
  ],
  image: {
    src: "/images/story-atelier.svg",
    alt: "Inside the Bash by Opeoluwa atelier in Lagos.",
    width: 1200,
    height: 1600,
  },
  cta: { label: "Read our story", href: "#footer" },
};

/* Lookbook — cinematic dark-section feature. */
export const lookbook = {
  eyebrow: "Season XII",
  title: "The Lagos Modern",
  caption:
    "A study in line and shadow — the new season, photographed across the city at first light.",
  ctaLabel: "View the Lookbook",
  ctaHref: "#lookbook",
  image: {
    src: "/images/lookbook.svg",
    alt: "Cinematic full-width lookbook image from the Season XII collection.",
    width: 2000,
    height: 1125,
  },
};

export const categories: Category[] = [
  {
    id: "ready-to-wear",
    name: "Ready-to-Wear",
    blurb: "Everyday tailoring with an architectural edge.",
    href: "/collections/ready-to-wear",
    image: { src: "/images/category-rtw.svg", alt: "Ready-to-wear category look.", width: 1200, height: 1500 },
  },
  {
    id: "occasion",
    name: "Occasion",
    blurb: "Gowns and sets for the moments that matter.",
    href: "/collections/occasion",
    image: { src: "/images/category-occasion.svg", alt: "Occasionwear category look.", width: 1200, height: 1500 },
  },
  {
    id: "new-in",
    name: "New In",
    blurb: "The latest arrivals from the atelier.",
    href: "/collections/new-in",
    image: { src: "/images/category-newin.svg", alt: "New-in category look.", width: 1200, height: 1500 },
  },
];

/* Press / "As seen in" — placeholder wordmarks (swap for real SVG logos). */
export const press: string[] = [
  "VOGUE",
  "ELLE",
  "BELLANAIJA",
  "GUARDIAN LIFE",
  "GENEVIEVE",
  "THISDAY STYLE",
];

export const instagram: InstagramPost[] = Array.from({ length: 6 }, (_, i) => ({
  id: `ig-${i + 1}`,
  href: "https://instagram.com", // TODO: link to the real post / profile.
  image: {
    src: `/images/instagram-${i + 1}.svg`,
    alt: `Bash by Opeoluwa Instagram post ${i + 1}.`,
    width: 1080,
    height: 1080,
  },
}));
