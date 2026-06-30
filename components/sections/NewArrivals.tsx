import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { newArrivals } from "@/content/products";

export function NewArrivals() {
  return (
    <section id="new-arrivals" className="py-section">
      <Container>
        <SectionHeading
          eyebrow="New Arrivals"
          title="The latest from the atelier"
          link={{ label: "Shop all", href: "/shop" }}
        />

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-7">
          {newArrivals.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.08}>
              <ProductCard product={product} sizes="(min-width: 1024px) 22vw, 45vw" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
