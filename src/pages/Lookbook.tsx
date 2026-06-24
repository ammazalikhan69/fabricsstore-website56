import catCottonImg from '@/assets/images/cat-cotton.png';
import catWashWearImg from '@/assets/images/cat-wash-wear.png';
import catLuxuryImg from '@/assets/images/cat-luxury.png';
import catPremiumImg from '@/assets/images/cat-premium.png';

const lookbookItems = [
  { image: catCottonImg, season: 'Spring / Summer 2026', title: 'Cotton Essentials', desc: 'Clean lines and natural textures for the modern man.' },
  { image: catWashWearImg, season: 'All Season', title: 'Effortless Every Day', desc: 'The wash & wear collection designed for life in motion.' },
  { image: catLuxuryImg, season: 'Festive Edit', title: 'Luxury in Every Thread', desc: 'For the occasions that demand nothing less than extraordinary.' },
  { image: catPremiumImg, season: 'Formal Collection', title: 'Command the Room', desc: 'Premium suiting crafted for the man who means business.' },
];

export default function Lookbook() {
  return (
    <main className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      <div className="text-center mb-16">
        <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-medium">RIVIERA Fabrics</p>
        <h1 className="font-serif text-5xl md:text-6xl text-foreground">Lookbook</h1>
        <p className="text-muted-foreground mt-4 text-sm tracking-wide">Season 2026 Editorial</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lookbookItems.map((item, i) => (
          <div key={i} className="group relative overflow-hidden aspect-[4/5]">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <p className="text-xs tracking-[0.3em] uppercase opacity-70 mb-2 font-medium">{item.season}</p>
              <h2 className="font-serif text-3xl mb-2">{item.title}</h2>
              <p className="text-sm opacity-80 max-w-xs">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
