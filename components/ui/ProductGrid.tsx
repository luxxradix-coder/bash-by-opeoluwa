import { Container } from "./Container";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import type { Product } from "@/lib/types";

/** Responsive 2-up / 4-up product grid shared by Shop and Collection pages. */
export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <Container>
        <p className="py-section text-center text-stone">
          No pieces here just yet — please check back soon.
        </p>
      </Container>
    );
  }

  return (
    <Container>
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-7">
        {products.map((product, i) => (
          <Reveal key={product.id} delay={(i % 4) * 0.08}>
            <ProductCard product={product} sizes="(min-width: 1024px) 22vw, 45vw" />
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
