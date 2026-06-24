import { Link } from 'wouter';

export function BrandStory() {
  return (
    <section className="py-24 px-6 text-center max-w-3xl mx-auto">
      <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6 font-medium">Our Heritage</p>
      <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-8 leading-snug text-foreground">
        Moments That Move Millions
      </h2>
      <p className="text-base text-muted-foreground leading-relaxed mb-10">
        Established in 1985, RIVIERA represents the epitome of exclusive fabrics crafted with high-quality yarn, earning a global reputation for unparalleled excellence. The foundation of RIVIERA's esteemed stature is rooted in over half a century of experience, coupled with a profound appreciation for the methods and skills essential for creating superior products.
      </p>
      <Link
        href="/pages/our-story"
        className="inline-block border border-[#111] text-[#111] px-10 py-3.5 text-xs tracking-[0.3em] uppercase font-medium hover:bg-[#111] hover:text-white transition-all duration-300"
        data-testid="link-discover-story"
      >
        Discover Our Story
      </Link>
    </section>
  );
}
