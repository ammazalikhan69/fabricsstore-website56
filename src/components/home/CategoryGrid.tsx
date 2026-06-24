import { Link } from 'wouter';
import { categories } from '@/data/categories';

export function CategoryGrid() {
  return (
    <section className="py-10 md:py-16 px-4 md:px-8 max-w-[1600px] mx-auto">
      <h2 className="font-serif text-2xl md:text-4xl tracking-wide text-center mb-6 md:mb-10">Shop By Category</h2>
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/collections/${cat.id}`}
            className="relative overflow-hidden group aspect-square block"
            data-testid={`link-category-${cat.id}`}
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent group-hover:from-black/75 transition-all duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
              <h3 className="font-serif text-base md:text-2xl font-semibold tracking-wide leading-tight">{cat.title}</h3>
              <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium hidden md:block">
                Shop Now →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
