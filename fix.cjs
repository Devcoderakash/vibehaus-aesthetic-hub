const fs = require('fs');

let home = fs.readFileSync('src/components/HomePage.tsx', 'utf8');

home = home.replace(/import \{[\s\S]*?\} from "@\/lib\/data";/, `import {
  SPACES,
  STYLES,
  COLOR_THEMES,
  BUDGETS,
  BEFORE_AFTER,
  TESTIMONIALS,
  whatsappLink,
} from "@/lib/data";`);

// Remove unused sections from HomePage Root component
home = home.replace(/<BestSellers \/>/g, '');
home = home.replace(/<Quiz \/>/g, '');
home = home.replace(/<Stories \/>/g, '');
home = home.replace(/<InstagramFeed \/>/g, '');
home = home.replace(/<Newsletter \/>/g, '');

// The old InspirationGallery might still be called. Let's replace the whole Root return block
home = home.replace(/export function HomePage\(\) \{[\s\S]*?return \([\s\S]*?<div className="bg-background text-foreground overflow-x-hidden">[\s\S]*?<Header \/>[\s\S]*?<\/div>[\s\S]*?\);[\s\S]*?\}/, `import { VibeHausInspirationGallery } from "@/components/InspirationGallery";

export function HomePage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <ChooseYourSpace />
      <VibeHausInspirationGallery />
      <CustomizationStudio />
      <BeforeAfter />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}`);

// Also delete all those old functions from HomePage.tsx so tsc doesn't complain
// Just trim from function BestSellers to EOF since they were at the end!
// Wait, actually I can just run tsc and manually delete what is failing using grep
fs.writeFileSync('src/components/HomePage.tsx', home);

let collections = fs.readFileSync('src/routes/collections.tsx', 'utf8');
collections = collections.replace(/to="\/#gallery"/g, 'to="/"'); // fix the Link
fs.writeFileSync('src/routes/collections.tsx', collections);
