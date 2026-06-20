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

// Also remove them from file (crude regexes, but better to just let TypeScript complain if they exist and delete them later)

fs.writeFileSync('src/components/HomePage.tsx', home);

let collections = fs.readFileSync('src/routes/collections.tsx', 'utf8');
collections = collections.replace(/to="\/#gallery"/g, 'to="/"'); // fix the Link
fs.writeFileSync('src/routes/collections.tsx', collections);
