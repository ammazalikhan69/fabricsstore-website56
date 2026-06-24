import { Link } from 'wouter';
import heroImg from '@/assets/images/hero.png';

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">
      {/*
        Mobile  → fixed 500px tall, object-position: top center → shows faces/upper body
        Desktop → 85vh min 540px, object-position: center       → shows full wide shot
      */}
      <div
        className="relative w-full"
        style={{ height: 'clamp(420px, 75vw, 85vh)' }}
      >
        <img
          src={heroImg}
          alt="Summer Collection 2026"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center top' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        <div className="absolute bottom-8 md:bottom-14 left-0 right-0 text-center text-white px-4">
          <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase font-medium mb-2 md:mb-4 opacity-80">
            New Season
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-semibold tracking-wide mb-5 md:mb-8 drop-shadow-md leading-tight">
            Summer Collection' 26
          </h1>
          <Link
            href="/collections/summer-collection"
            className="inline-block border border-white text-white px-7 md:px-10 py-2.5 md:py-3.5 text-[11px] md:text-xs tracking-[0.25em] uppercase font-medium hover:bg-white hover:text-[#111] transition-all duration-300"
            data-testid="link-hero-shop-now"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
