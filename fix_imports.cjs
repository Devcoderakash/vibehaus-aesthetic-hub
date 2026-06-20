const fs = require('fs');
let data = fs.readFileSync('src/lib/data.ts', 'utf8');

// Insert imports at the top
data = `import beforeImg from "@/assets/Desk Setups6.jpeg";\nimport afterImg from "@/assets/Desk Setups2.jpg";\n` + data;

// Replace BEFORE_AFTER
const replacement = `export const BEFORE_AFTER = [
  {
    id: "ba1",
    before: beforeImg,
    after: afterImg,
    label: "Normal Desk ➔ Aesthetic Setup",
  },
];`;

data = data.replace(/export const BEFORE_AFTER = \[[\s\S]*?\];/, replacement);
fs.writeFileSync('src/lib/data.ts', data);
