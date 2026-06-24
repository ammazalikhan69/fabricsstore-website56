import { useState } from 'react';
import { Link } from 'wouter';
import { useCartStore } from '@/store/cartStore';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const { addItem } = useCartStore();
  const activeVariant = product.variants[activeVariantIdx];
  const displayVariants = product.variants.slice(0, 5);
  const extraCount = product.variants.length - 5;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      variantId: activeVariant.id,
      title: product.title,
      colorName: activeVariant.colorName,
      colorHex: activeVariant.colorHex,
      imageUrl: activeVariant.imageUrl,
      price: product.basePrice,
    });
  }

  return (
    <Link href={`/products/${product.id}`} className="block group cursor-pointer w-full" data-testid={`card-product-${product.id}`}>
      <div className="relative overflow-hidden bg-gray-50">
        {product.isNewArrival && (
          <span className="absolute top-2 left-2 z-10 bg-white/90 text-[#111] text-[10px] font-medium tracking-wider px-2.5 py-1 rounded-full uppercase">
            New Arrival
          </span>
        )}
        {/* Square-ish ratio on mobile, portrait on larger screens */}
        <div className="aspect-square md:aspect-[3/4] overflow-hidden">
          <img
            src={activeVariant.imageUrl}
            alt={`${product.title} — ${activeVariant.colorName}`}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-[#111] text-white text-[11px] tracking-widest uppercase py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium hidden md:block"
          data-testid={`button-add-cart-${product.id}`}
        >
          Add to Cart
        </button>
      </div>

      <div className="mt-2.5 px-0.5">
        <div className="flex items-center gap-1.5 mb-2 flex-wrap">
          {displayVariants.map((variant, idx) => (
            <button
              key={variant.id}
              title={variant.colorName}
              onMouseEnter={() => setActiveVariantIdx(idx)}
              onClick={(e) => { e.preventDefault(); setActiveVariantIdx(idx); }}
              className={`w-3.5 h-3.5 md:w-4 md:h-4 rounded-full border-2 transition-all flex-shrink-0 ${
                idx === activeVariantIdx ? 'border-[#111] scale-125' : 'border-gray-200'
              }`}
              style={{ backgroundColor: variant.colorHex }}
              data-testid={`swatch-${product.id}-${variant.id}`}
            />
          ))}
          {extraCount > 0 && (
            <span className="text-[10px] text-muted-foreground">+{extraCount}</span>
          )}
        </div>
        <p className="text-[13px] md:text-sm font-medium text-foreground tracking-wide leading-snug">{product.title}</p>
        <p className="text-[12px] md:text-sm text-muted-foreground mt-0.5">From Rs. {product.basePrice.toLocaleString()}.00</p>
      </div>
    </Link>
  );
}
