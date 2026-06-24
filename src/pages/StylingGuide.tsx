export default function StylingGuide() {
  const tips = [
    { title: 'The Art of the Unstitched', body: 'Choosing unstitched fabric gives you complete control over fit, cut, and silhouette. Work with your tailor to specify exact measurements — a well-fitted shalwar kameez is always more impressive than an off-the-rack piece.' },
    { title: 'Fabric for Every Season', body: 'Opt for lightweight cottons and lawns in summer for breathability. Wash & Wear blends are ideal year-round for formal occasions. Reserve luxury wool blends and premium suiting for cooler months and weddings.' },
    { title: 'Color & Occasion', body: 'Crisp whites and ivory tones work beautifully for Eid and celebrations. Deep navies, charcoals, and forest greens convey authority in formal settings. Earth tones like café, stone, and sand are effortlessly sophisticated for daily wear.' },
    { title: 'Caring for Your Fabric', body: 'Always dry-clean luxury and suiting fabrics. Cotton and wash & wear pieces can be machine-washed in cold water. Iron on low heat using a pressing cloth to preserve the weave and texture of the fabric.' },
  ];

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 font-medium">RIVIERA Fabrics</p>
        <h1 className="font-serif text-5xl md:text-6xl text-foreground">Styling Guide</h1>
      </div>
      <div className="space-y-12">
        {tips.map((tip) => (
          <div key={tip.title} className="border-t border-border pt-10">
            <h2 className="font-serif text-2xl text-foreground mb-4">{tip.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{tip.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
