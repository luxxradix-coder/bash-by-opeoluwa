import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { Container } from "@/components/ui/Container";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { collections, getCollection, getCollectionProducts } from "@/lib/catalog";

type Params = { slug: string };

/* Pre-render every known collection at build time. */
export function generateStaticParams(): Params[] {
  return collections.map((c) => ({ slug: c.slug }));
}

/* Per-collection metadata. `params` is async in Next 16. */
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const products = getCollectionProducts(collection);

  return (
    <InteriorLayout
      eyebrow={`Collections · ${products.length} ${products.length === 1 ? "piece" : "pieces"}`}
      title={collection.name}
      intro={collection.description}
    >
      <Container className="mt-8">
        <Link href="/collections" className="text-eyebrow text-stone transition-colors hover:text-clay">
          ← All collections
        </Link>
      </Container>
      <ProductGrid products={products} />
    </InteriorLayout>
  );
}
