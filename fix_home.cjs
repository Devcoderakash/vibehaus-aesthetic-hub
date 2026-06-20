const fs = require('fs');

let home = fs.readFileSync('src/components/HomePage.tsx', 'utf8');

// Replace the imports
home = home.replace(/import \{[\s\S]*?\} from "@\/lib\/data";/, `import {
  SPACES,
  STYLES,
  COLOR_THEMES,
  BUDGETS,
  BEFORE_AFTER,
  TESTIMONIALS,
  whatsappLink,
} from "@/lib/data";\nimport { VibeHausInspirationGallery } from "@/components/InspirationGallery";`);

// Replace HomePage Root
home = home.replace(/export function HomePage\(\) \{[\s\S]*?return \([\s\S]*?<div className="bg-background text-foreground overflow-x-hidden">[\s\S]*?<Header \/>[\s\S]*?<\/div>[\s\S]*?\);[\s\S]*?\}/, `export function HomePage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <VibeHausInspirationGallery />
      <BeforeAfter />
      <Footer />
    </div>
  );
}`);

// Trim everything after the Hero or so. Wait, let's just find "function BestSellers" and remove to the end
let idx = home.indexOf('/* ---------------- BEST SELLERS ---------------- */');
if(idx !== -1) {
    home = home.substring(0, idx);
}
idx = home.indexOf('/* ---------------- MARQUEE ---------------- */');
if(idx !== -1) {
    home = home.substring(0, idx); // Wait, if I do this I might lose Hero. Let's just find VibeSelector and cut from there.
}

// Actually let's just rewrite the rest of the file cleanly by appending the components we need.
// We'll chop it right after function Hero()
let heroEndIdx = home.indexOf('/* ---------------- MARQUEE ---------------- */');
if (heroEndIdx !== -1) {
  home = home.substring(0, heroEndIdx);
}

// Append BeforeAfter
home += `
/* ---------------- BEFORE / AFTER ---------------- */
export function BeforeAfter() {
  return (
    <section id="transformations" className="py-28 md:py-40 bg-secondary/20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">04 — Transformations</p>
        <h2 className="font-display text-5xl md:text-7xl leading-[0.9] mb-16">
          See the <span className="italic font-serif text-accent">difference.</span>
        </h2>
        
        {BEFORE_AFTER.map((item) => (
          <div key={item.id} className="relative aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden group rounded-2xl">
            <div className="absolute inset-0 w-1/2 overflow-hidden border-r-2 border-white/50 z-10">
              <img src={item.before} alt="Before" className="absolute top-0 left-0 w-[200vw] md:w-[1200px] max-w-none h-full object-cover" />
              <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 text-[9px] tracking-widest uppercase font-semibold text-foreground rounded-full">Before</div>
            </div>
            <img src={item.after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute top-4 right-4 bg-foreground/80 backdrop-blur-md px-3 py-1 text-[9px] tracking-widest uppercase font-semibold text-background rounded-full z-10">After</div>
          </div>
        ))}
        <p className="mt-8 text-sm text-foreground/60">{BEFORE_AFTER[0]?.label}</p>
      </div>
    </section>
  );
}
`;

fs.writeFileSync('src/components/HomePage.tsx', home);
