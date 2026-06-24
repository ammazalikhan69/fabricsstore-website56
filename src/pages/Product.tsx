import { useParams } from 'wouter';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'wouter';
import { mockProducts } from '@/data/products';
import { useCartStore } from '@/store/cartStore';

export default function Product() {
  const params = useParams<{ id: string }>();
  const product = mockProducts.find((p) => p.id === params.id);
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h1 className="font-serif text-3xl mb-4">Product not found</h1>
        <Link href="/" className="text-sm underline text-muted-foreground">Return to home</Link>
      </div>
    );
  }

  const activeVariant = product.variants[activeVariantIdx];

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product!.id,
        variantId: activeVariant.id,
        title: product!.title,
        colorName: activeVariant.colorName,
        colorHex: activeVariant.colorHex,
        imageUrl: activeVariant.imageUrl,
        price: product!.basePrice,
      });
    }
  }

  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8 tracking-wide uppercase" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link href={`/collections/${product.category}`} className="hover:text-foreground transition-colors">
          {product.category.replace(/-/g, ' ')}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image Gallery */}
        <div>
          <div className="aspect-[3/4] bg-gray-50 overflow-hidden mb-4">
            <img
              src={activeVariant.imageUrl}
              alt={`${product.title} — ${activeVariant.colorName}`}
              className="w-full h-full object-cover"
              data-testid="img-product-main"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.variants.slice(0, 4).map((variant, idx) => (
              <button
                key={variant.id}
                onClick={() => setActiveVariantIdx(idx)}
                className={`aspect-square overflow-hidden border-2 transition-all ${idx === activeVariantIdx ? 'border-[#111]' : 'border-transparent'}`}
                data-testid={`thumb-variant-${variant.id}`}
              >
                <img src={variant.imageUrl} alt={variant.colorName} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-2">RIVIERA Fabrics</p>
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">{product.title}</h1>
          <p className="text-2xl font-medium text-foreground mb-8">Rs. {product.basePrice.toLocaleString()}.00</p>

          {/* Color Selection */}
          <div className="mb-8">
            <p className="text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Color: <span className="text-muted-foreground font-normal normal-case tracking-normal">{activeVariant.colorName}</span>
            </p>
            <div className="flex gap-3 flex-wrap">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.id}
                  onClick={() => setActiveVariantIdx(idx)}
                  title={variant.colorName}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${idx === activeVariantIdx ? 'border-[#111] scale-110' : 'border-gray-200 hover:border-gray-400'}`}
                  style={{ backgroundColor: variant.colorHex }}
                  data-testid={`swatch-detail-${variant.id}`}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <p className="text-xs tracking-[0.3em] uppercase font-medium mb-4">Quantity</p>
            <div className="flex items-center border border-border w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 hover:bg-gray-50 transition-colors text-lg"
                data-testid="button-qty-decrease"
              >−</button>
              <span className="px-6 py-3 text-sm border-l border-r border-border min-w-[60px] text-center" data-testid="text-quantity">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 hover:bg-gray-50 transition-colors text-lg"
                data-testid="button-qty-increase"
              >+</button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-[#111] text-white py-4 text-sm tracking-[0.3em] uppercase font-medium hover:bg-black transition-colors mb-4"
            data-testid="button-add-to-cart"
          >
            Add to Cart
          </button>

          <div className="border-t border-border pt-8 mt-4 space-y-4 text-sm text-muted-foreground">
            <details className="group">
              <summary className="flex justify-between items-center cursor-pointer text-foreground font-medium tracking-wide uppercase text-xs py-3 border-b border-border list-none">
                Product Details
                <span className="group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <p className="pt-4 pb-2 leading-relaxed">
                Premium unstitched fabric crafted with finest quality yarn. Perfect for formal and semi-formal occasions.
                This {product.title} fabric features exceptional softness and durability, ideal for tailored suits and formal wear.
              </p>
            </details>
            <details className="group">
              <summary className="flex justify-between items-center cursor-pointer text-foreground font-medium tracking-wide uppercase text-xs py-3 border-b border-border list-none">
                Shipping & Returns
                <span className="group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <p className="pt-4 pb-2 leading-relaxed">Free shipping nationwide on all orders. Easy 30-day return policy on unopened products.</p>
            </details>
          </div>
        </div>
      </div>
    </main>
  );
}
