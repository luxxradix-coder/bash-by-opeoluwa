import type { Metadata } from "next";
import Link from "next/link";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <InteriorLayout
      eyebrow="404"
      title="This page has slipped the rail"
      intro="The page you're looking for can't be found. It may have moved, or the link may be incomplete."
    >
      <Container className="mt-10">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/" className="text-eyebrow text-ink underline decoration-clay decoration-2 underline-offset-8">
            Return home
          </Link>
          <Link href="/shop" className="text-eyebrow text-stone transition-colors hover:text-clay">
            Shop the collection
          </Link>
        </div>
      </Container>
    </InteriorLayout>
  );
}
