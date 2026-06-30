import type { Metadata } from "next";
import Link from "next/link";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { allProducts, collections } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Bash by Opeoluwa collections — New In, Ready-to-Wear and Occasion. Architectural luxury womenswear from Lagos.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <InteriorLayout
      eyebrow="Collections"
      title="Edits from the atelier"
      intro="Curated groupings of the collection — find the pieces made for your moment."
    >
      <Container className="mt-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {collections.map((collection, i) => {
            const count = collection.select(allProducts).length;
            return (
              <Reveal key={collection.slug} delay={(i % 2) * 0.1}>
                <Link href={`/collections/${collection.slug}`} className="group block">
                  <div className="relative overflow-hidden">
                    <Media
                      image={collection.image}
                      aspect="editorial"
                      sizes="(min-width: 640px) 48vw, 100vw"
                      zoomOnHover
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                      <div>
                        <h2 className="font-display text-2xl text-bone sm:text-3xl">{collection.name}</h2>
                        <p className="mt-1 max-w-[34ch] text-sm text-bone/80">{collection.description}</p>
                      </div>
                      <span className="shrink-0 text-eyebrow text-bone/80">
                        {count} {count === 1 ? "piece" : "pieces"}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </InteriorLayout>
  );
}
