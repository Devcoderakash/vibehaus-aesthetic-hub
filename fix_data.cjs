const fs = require('fs');

let data = fs.readFileSync('src/lib/data.ts', 'utf8');

// replace the images with local assets
const replacement = `export const BEFORE_AFTER = [
  {
    id: "ba1",
    before: "/src/assets/Desk Setups6.jpeg",
    after: "/src/assets/hero.jpg",
    label: "Normal Desk ➔ Aesthetic Setup",
  },
];`;

data = data.replace(/export const BEFORE_AFTER = \[[\s\S]*?\];/, replacement);

fs.writeFileSync('src/lib/data.ts', data);
