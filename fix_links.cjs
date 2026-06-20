const fs = require('fs');

let header = fs.readFileSync('src/components/layout/Header.tsx', 'utf8');
header = header.replace(/href: "#gallery"/g, 'href: "/#gallery"');
header = header.replace(/href: "#transformations"/g, 'href: "/#transformations"');
fs.writeFileSync('src/components/layout/Header.tsx', header);

let footer = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8');
footer = footer.replace(/href="#gallery"/g, 'href="/#gallery"');
footer = footer.replace(/href="#transformations"/g, 'href="/#transformations"');
fs.writeFileSync('src/components/layout/Footer.tsx', footer);
