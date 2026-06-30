import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { bestsellers } from "@/content/products";

/*
  Bestsellers / signature pieces — a curated highlight row.
  On small screens this becomes a horizontal snap-scroll carousel.
*/
export function Bestsellers() {
  return (
    <section id="bestsellers" className="border-t border-line py-section">
      <Container>
        <SectionHeading
          eyebrow="Signature Pieces"
          title="The pieces we're known for"
          link={{ label: "Shop all", href: "/shop" }}
        />

        {/* Mobile: snap carousel · Desktop: 4-up grid */}
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible lg:pb-0">
          {bestsellers.map((product, i) => (
            <Reveal
              key={product.id}
              delay={(i % 4) * 0.08}
              className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-auto"
            >
              <ProductCard product={product} sizes="(min-width: 1024px) 22vw, 68vw" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
