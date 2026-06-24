import { HeroSection } from '@/components/home/HeroSection';
import { ProductCarousel } from '@/components/home/ProductCarousel';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BrandStory } from '@/components/home/BrandStory';
import { mockProducts } from '@/data/products';

const newArrivals = mockProducts.filter((p) => p.isNewArrival);
const summerCollection = mockProducts.filter((p) => p.category === 'summer-collection');

export default function Home() {
  return (
    <main>
      <HeroSection />
      <div className="border-t border-border" />
      <ProductCarousel title="New In" products={newArrivals} />
      <div className="border-t border-border" />
      <ProductCarousel title="Summer Collection' 26" products={summerCollection} />
      <div className="border-t border-border" />
      <CategoryGrid />
      <div className="border-t border-border" />
      <BrandStory />
    </main>
  );
}
