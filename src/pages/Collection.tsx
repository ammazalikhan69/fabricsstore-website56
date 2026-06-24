import { useParams } from 'wouter';
import { useState } from 'react';
import { ProductCard } from '@/components/product/ProductCard';
import { mockProducts } from '@/data/products';

const categoryLabels: Record<string, string> = {
  'new-arrivals': 'New Arrivals',
  'summer-collection': "Summer Collection' 26",
  'wash-wear': 'Wash & Wear Collection',
  'luxury': 'Luxury Fabrics',
  'cotton': 'Cotton Collection',
  'premium-suiting': 'Premium Suiting',
  'all-season': 'All Season Fabrics',
};

const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
];

export default function Collection() {
  const params = useParams<{ category: string }>();
  const category = params.category || '';
  const [sort, setSort] = useState('default');

  let products = category === 'new-arrivals'
    ? mockProducts.filter((p) => p.isNewArrival)
    : mockProducts.filter((p) => p.category === category);

  if (sort === 'price-asc') products = [...products].sort((a, b) => a.basePrice - b.basePrice);
  if (sort === 'price-desc') products = [...products].sort((a, b) => b.basePrice - a.basePrice);
  if (sort === 'name-asc') products = [...products].sort((a, b) => a.title.localeCompare(b.title));

  const label = categoryLabels[category] || 'All Products';

  return (
    <main className="max-w-[1600px] mx-auto px-4 md:px-8 py-12">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-3 font-medium">RIVIERA Fabrics</p>
        <h1 className="font-serif text-4xl md:text-5xl text-foreground">{label}</h1>
        <p className="text-sm text-muted-foreground mt-4">{products.length} products</p>
      </div>

      <div className="flex justify-end mb-8">
        <div className="flex items-center gap-3">
          <label className="text-xs tracking-widest uppercase text-muted-foreground">Sort:</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-border bg-white text-sm px-3 py-2 outline-none focus:border-foreground transition-colors"
            data-testid="select-sort"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-muted-foreground text-lg">No products found in this collection.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
          {products.map((product) => (
            <div key={product.id} className="w-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
