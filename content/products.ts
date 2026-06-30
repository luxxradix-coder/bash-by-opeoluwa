import type { Product } from "@/lib/types";

/*
  ── PRODUCTS ─────────────────────────────────────────────────
  Placeholder catalogue. Swap for Shopify / Storefront API data
  later — keep this shape (see lib/types.ts `Product`).
  Prices: priceNGN drives the ₦ display; priceUSD is the note.
  Replace `image` / `hoverImage` with real product photography.
  ─────────────────────────────────────────────────────────────
*/

const portrait = { width: 1200, height: 1600 };

export const newArrivals: Product[] = [
  {
    id: "ndako-trench",
    name: "Ndako Structured Trench",
    priceNGN: 480000,
    priceUSD: 320,
    category: "Ready-to-Wear",
    tag: "New",
    description:
      "A sculpted take on the trench: clean shoulders, a precise belted waist and an architectural fall through the hem. Cut from a structured cotton blend in the Lagos atelier.",
    details: [
      "Structured cotton-blend gabardine",
      "Self-belt, hidden press-stud closure",
      "Fully lined · dry clean only",
      "Designed and made in Lagos",
    ],
    image: { src: "/images/product-1.svg", alt: "Structured trench coat in warm stone, photographed front-on.", ...portrait },
    hoverImage: { src: "/images/product-1-alt.svg", alt: "Back view of the Ndako structured trench coat.", ...portrait },
  },
  {
    id: "lagoon-column-dress",
    name: "Lagoon Column Dress",
    priceNGN: 395000,
    priceUSD: 263,
    category: "Occasion",
    tag: "New",
    image: { src: "/images/product-2.svg", alt: "Floor-length column dress with architectural seaming.", ...portrait },
    hoverImage: { src: "/images/product-2-alt.svg", alt: "Side profile of the Lagoon column dress.", ...portrait },
  },
  {
    id: "ode-pleated-skirt",
    name: "Ode Pleated Midi Skirt",
    priceNGN: 215000,
    priceUSD: 143,
    category: "Ready-to-Wear",
    image: { src: "/images/product-3.svg", alt: "Pleated midi skirt in terracotta, mid-movement.", ...portrait },
    hoverImage: { src: "/images/product-3-alt.svg", alt: "Detail of the Ode skirt pleating.", ...portrait },
  },
  {
    id: "marina-blazer",
    name: "Marina Sculpted Blazer",
    priceNGN: 410000,
    priceUSD: 273,
    category: "Ready-to-Wear",
    tag: "New",
    image: { src: "/images/product-4.svg", alt: "Sculpted single-button blazer in charcoal.", ...portrait },
    hoverImage: { src: "/images/product-4-alt.svg", alt: "Shoulder detail of the Marina blazer.", ...portrait },
  },
];

export const bestsellers: Product[] = [
  {
    id: "ife-wrap-gown",
    name: "Ife Wrap Gown",
    priceNGN: 620000,
    priceUSD: 413,
    category: "Occasion",
    tag: "Signature",
    description:
      "Our signature occasion gown — a draped bodice that folds into a column skirt and a floor-sweeping finish. Quiet drama, engineered to move.",
    details: [
      "Fluid crepe with a matte finish",
      "Concealed side zip · draped self-tie",
      "Partially lined · dry clean only",
      "Designed and made in Lagos",
    ],
    image: { src: "/images/product-5.svg", alt: "Floor-sweeping wrap gown with draped bodice.", ...portrait },
    hoverImage: { src: "/images/product-5-alt.svg", alt: "Drape detail of the Ife wrap gown.", ...portrait },
  },
  {
    id: "kano-shirt-dress",
    name: "Kano Poplin Shirt Dress",
    priceNGN: 268000,
    priceUSD: 179,
    category: "Ready-to-Wear",
    tag: "Signature",
    image: { src: "/images/product-6.svg", alt: "Crisp poplin shirt dress, belted at the waist.", ...portrait },
    hoverImage: { src: "/images/product-6-alt.svg", alt: "Collar detail of the Kano shirt dress.", ...portrait },
  },
  {
    id: "osa-tailored-trouser",
    name: "Osa Tailored Trouser",
    priceNGN: 235000,
    priceUSD: 157,
    category: "Ready-to-Wear",
    image: { src: "/images/product-7.svg", alt: "High-waisted tailored trouser with a clean break.", ...portrait },
    hoverImage: { src: "/images/product-7-alt.svg", alt: "Hem detail of the Osa trouser.", ...portrait },
  },
  {
    id: "abeo-cape-set",
    name: "Abeo Cape & Trouser Set",
    priceNGN: 540000,
    priceUSD: 360,
    category: "Occasion",
    tag: "Signature",
    image: { src: "/images/product-8.svg", alt: "Two-piece cape and trouser set in deep charcoal.", ...portrait },
    hoverImage: { src: "/images/product-8-alt.svg", alt: "Movement shot of the Abeo cape.", ...portrait },
  },
];
