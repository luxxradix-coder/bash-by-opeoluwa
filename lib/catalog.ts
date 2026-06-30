import { allProducts, collections, type Collection } from "@/content/collections";
import type { Product } from "@/lib/types";

/** Find a collection by its slug (or undefined). */
export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

/** Resolve the products belonging to a collection. */
export function getCollectionProducts(collection: Collection): Product[] {
  return collection.select(allProducts);
}

/** Find a single product by id (or undefined). */
export function getProduct(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}

/** Up to `limit` other products, preferring the same category. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const others = allProducts.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export { allProducts, collections };
export type { Collection };
