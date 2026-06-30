import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { NewArrivals } from "@/components/sections/NewArrivals";
import { BrandStory } from "@/components/sections/BrandStory";
import { ShopByCategory } from "@/components/sections/ShopByCategory";
import { Lookbook } from "@/components/sections/Lookbook";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { Press } from "@/components/sections/Press";
import { Newsletter } from "@/components/sections/Newsletter";
import { InstagramFeed } from "@/components/sections/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <NewArrivals />
        <BrandStory />
        <ShopByCategory />
        <Lookbook />
        <Bestsellers />
        <Press />
        <Newsletter />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  );
}
