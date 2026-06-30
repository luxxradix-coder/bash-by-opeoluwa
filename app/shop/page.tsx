import type { Metadata } from "next";
import Link from "next/link";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { Container } from "@/components/ui/Container";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { allProducts, collections } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop the full Bash by Opeoluwa collection — architectural ready-to-wear and occasion pieces, designed and made in Lagos. Prices in ₦ with USD.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <InteriorLayout
      eyebrow="Shop"
      title="The full collection"
      intro="Every piece from the atelier, in one place. Prices shown in Naira with a USD guide."
    >
      {/* Quick filter into collections (TODO: client-side faceted filtering) */}
      <Container className="mt-8">
        <nav aria-label="Filter by collection" className="flex flex-wrap gap-x-6 gap-y-3">
          <span className="text-eyebrow text-ink underline decoration-clay decoration-2 underline-offset-8">
            All
          </span>
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="text-eyebrow text-stone transition-colors hover:text-clay"
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </Container>

      <ProductGrid products={allProducts} />
    </InteriorLayout>
  );
}
