import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/data/products';

interface ProductCarouselProps {
  title: string;
  products: Product[];
}

export function ProductCarousel({ title, products }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: 'left' | 'right') {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.querySelector('a')?.offsetWidth ?? 220;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -(cardWidth + 12) : (cardWidth + 12), behavior: 'smooth' });
  }

  return (
    <section className="py-10 md:py-16 px-4 md:px-8 max-w-[1600px] mx-auto">
      <div className="flex items-center justify-center gap-5 mb-6 md:mb-10">
        <button
          onClick={() => scroll('left')}
          className="w-8 h-8 md:w-9 md:h-9 border border-border flex items-center justify-center hover:bg-foreground hover:text-white transition-all flex-shrink-0"
          data-testid="button-carousel-prev"
          aria-label="Previous"
        >
          <ChevronLeft size={16} strokeWidth={1.5} />
        </button>
        <h2 className="font-serif text-2xl md:text-4xl tracking-wide text-foreground text-center">{title}</h2>
        <button
          onClick={() => scroll('right')}
          className="w-8 h-8 md:w-9 md:h-9 border border-border flex items-center justify-center hover:bg-foreground hover:text-white transition-all flex-shrink-0"
          data-testid="button-carousel-next"
          aria-label="Next"
        >
          <ChevronRight size={16} strokeWidth={1.5} />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 md:gap-5 overflow-x-auto pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' } as React.CSSProperties}
      >
        {products.map((product) => (
          <div key={product.id} className="flex-shrink-0 w-[44vw] md:w-[260px] lg:w-[280px]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
