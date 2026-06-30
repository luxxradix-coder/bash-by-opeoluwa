import type { ImageRef, Product } from "@/lib/types";
import { newArrivals, bestsellers } from "./products";

/*
  ── COLLECTIONS ──────────────────────────────────────────────
  Collections group the catalogue for the /collections routes.
  Each collection resolves to a set of products via `select`.
  Swap `select` for a CMS/Storefront query later — the page code
  only depends on the resolved `Product[]`.
  ─────────────────────────────────────────────────────────────
*/

export type Collection = {
  slug: string;
  name: string;
  /** Short editorial line for the listing + detail header. */
  description: string;
  image: ImageRef;
  /** Resolve the products that belong to this collection. */
  select: (all: Product[]) => Product[];
};

const cat = (name: string) => (all: Product[]) =>
  all.filter((p) => p.category === name);

export const collections: Collection[] = [
  {
    slug: "new-in",
    name: "New In",
    description: "The latest arrivals from the atelier — fresh cuts and seasonal pieces.",
    image: { src: "/images/category-newin.svg", alt: "New In collection.", width: 1200, height: 1500 },
    // New In = everything currently tagged "New".
    select: (all) => all.filter((p) => p.tag === "New"),
  },
  {
    slug: "ready-to-wear",
    name: "Ready-to-Wear",
    description: "Everyday tailoring with an architectural edge, made to be worn and kept.",
    image: { src: "/images/category-rtw.svg", alt: "Ready-to-Wear collection.", width: 1200, height: 1500 },
    select: cat("Ready-to-Wear"),
  },
  {
    slug: "occasion",
    name: "Occasion",
    description: "Gowns and sets for the moments that matter — quiet drama, considered finish.",
    image: { src: "/images/category-occasion.svg", alt: "Occasion collection.", width: 1200, height: 1500 },
    select: cat("Occasion"),
  },
];

/** De-duplicated master catalogue assembled from the merchandised arrays. */
export const allProducts: Product[] = Array.from(
  new Map(
    [...newArrivals, ...bestsellers].map((p) => [p.id, p])
  ).values()
);
