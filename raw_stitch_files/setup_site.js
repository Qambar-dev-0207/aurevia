const fs = require('fs');
const path = require('path');

// 1. Move showcase index.html to gallery.html if it exists and hasn't been moved yet
if (fs.existsSync('index.html') && !fs.existsSync('gallery.html')) {
  fs.renameSync('index.html', 'gallery.html');
  console.log('Renamed showcase dashboard to gallery.html');
}

// Helper to replace text in a file
function updateFile(srcPath, destPath, replacements) {
  try {
    let content = fs.readFileSync(srcPath, 'utf8');
    for (const [target, replacement] of replacements) {
      content = content.split(target).join(replacement);
    }
    fs.writeFileSync(destPath, content, 'utf8');
    console.log(`Successfully created and linked ${destPath}`);
  } catch (e) {
    console.error(`Error updating ${srcPath} -> ${destPath}: ${e.message}`);
  }
}

// 2. Prepare replacements for index.html (Luxury Home)
const homeReplacements = [
  // Logo
  ['href="#"', 'href="index.html"'],
  
  // Navbar
  [
    `<nav class="hidden md:flex gap-10 items-center font-label-md text-[13px] tracking-widest">
<a class="text-primary font-semibold border-b border-primary pb-1 active-nav" href="#">Collections</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Bespoke</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Heritage</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Studio</a>
</nav>`,
    `<nav class="hidden md:flex gap-10 items-center font-label-md text-[13px] tracking-widest">
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="collections.html">Collections</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="detail.html">Bespoke</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="heritage.html">Heritage</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="gallery.html">Showcase</a>
</nav>`
  ],
  
  // Explore Collection button
  [
    `EXPLORE COLLECTION`,
    `EXPLORE COLLECTION" onclick="window.location.href='collections.html'`
  ],
  
  // Masterpiece 1 (Eternity Band card button)
  [
    `<button class="w-16 h-16 rounded-full bg-surface-container-lowest shadow-[inset_2px_2px_5px_rgba(255,255,255,1),inset_-2px_-2px_5px_rgba(183,201,184,0.2),5px_5px_15px_rgba(183,201,184,0.4),-5px_-5px_15px_rgba(255,255,255,0.9)] flex items-center justify-center text-primary hover:text-secondary hover:scale-110 transition-all duration-300">`,
    `<button onclick="window.location.href='detail.html'" class="w-16 h-16 rounded-full bg-surface-container-lowest shadow-[inset_2px_2px_5px_rgba(255,255,255,1),inset_-2px_-2px_5px_rgba(183,201,184,0.2),5px_5px_15px_rgba(183,201,184,0.4),-5px_-5px_15px_rgba(255,255,255,0.9)] flex items-center justify-center text-primary hover:text-secondary hover:scale-110 transition-all duration-300">`
  ],
  
  // Masterpiece 2 (Lumina Drops card)
  [
    `<div class="md:col-span-5 neomorphic-card group relative h-[600px] md:mt-24">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-5 neomorphic-card group relative h-[600px] md:mt-24 cursor-pointer">`
  ],
  
  // Masterpiece 3 (Serene Chain card)
  [
    `<div class="md:col-span-5 neomorphic-card group relative h-[550px] md:-mt-16">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-5 neomorphic-card group relative h-[550px] md:-mt-16 cursor-pointer">`
  ],
  
  // Masterpiece 4 (Soft Tactility card)
  [
    `<div class="md:col-span-7 neomorphic-card group relative h-[550px] overflow-hidden bg-primary-container/5 flex flex-col md:flex-row items-stretch">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-7 neomorphic-card group relative h-[550px] overflow-hidden bg-primary-container/5 flex flex-col md:flex-row items-stretch cursor-pointer">`
  ]
];

// 3. Prepare replacements for collections.html (Bespoke Collections)
const collectionsReplacements = [
  // Logo
  ['href="#"', 'href="index.html"'],
  
  // Navbar
  [
    `<div class="hidden md:flex items-center gap-stack-lg">
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:opacity-80" href="#">Collections</a>
<a class="text-primary dark:text-primary-fixed-dim font-semibold border-b border-primary dark:border-primary-fixed-dim pb-1 font-label-md text-label-md hover:opacity-80 scale-95 transition-transform duration-200 cursor-pointer" href="#">Bespoke</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:opacity-80" href="#">Heritage</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:opacity-80" href="#">Studio</a>
</div>`,
    `<div class="hidden md:flex items-center gap-stack-lg">
<a class="text-primary dark:text-primary-fixed-dim font-semibold border-b border-primary dark:border-primary-fixed-dim pb-1 font-label-md text-label-md hover:opacity-80 cursor-pointer" href="collections.html">Collections</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:opacity-80" href="detail.html">Bespoke</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:opacity-80" href="heritage.html">Heritage</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:opacity-80" href="gallery.html">Showcase</a>
</div>`
  ],
  
  // Product 1 (Verdant Teardrop card)
  [
    `<div class="md:col-span-8 row-span-1 md:row-span-2 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col cursor-pointer">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-8 row-span-1 md:row-span-2 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col cursor-pointer">`
  ],
  
  // Product 2 (Blush Cluster Ring)
  [
    `<div class="md:col-span-4 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col cursor-pointer">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-4 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col cursor-pointer">`
  ],
  
  // Product 3 (Sculpted Hoops)
  [
    `<div class="md:col-span-4 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col cursor-pointer">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-4 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col cursor-pointer">`
  ],
  
  // Product 4 (Pearl Interlace)
  [
    `<div class="md:col-span-8 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col md:flex-row cursor-pointer">`,
    `<div onclick="window.location.href='detail.html'" class="md:col-span-8 relative group neomorphic-card bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col md:flex-row cursor-pointer">`
  ]
];

// 4. Prepare replacements for heritage.html (Exquisite Heritage)
const heritageReplacements = [
  // Logo
  ['href="#"', 'href="index.html"'],
  
  // Navbar
  [
    `<nav class="hidden md:flex gap-10 items-center font-label-md text-[13px] tracking-widest">
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Collections</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Bespoke</a>
<a class="text-primary font-semibold border-b border-primary pb-1 active-nav" href="#">Heritage</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">Contact</a>
</nav>`,
    `<nav class="hidden md:flex gap-10 items-center font-label-md text-[13px] tracking-widest">
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="collections.html">Collections</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="detail.html">Bespoke</a>
<a class="text-primary font-semibold border-b border-primary pb-1 active-nav" href="heritage.html">Heritage</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-300" href="gallery.html">Showcase</a>
</nav>`
  ]
];

// 5. Prepare replacements for detail.html (Signature Detail)
const detailReplacements = [
  // Logo
  ['href="#"', 'href="index.html"'],
  
  // Navbar
  [
    `<div class="hidden md:flex items-center gap-8">
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:scale-95" href="#">Collections</a>
<a class="text-primary dark:text-primary-fixed-dim font-semibold border-b border-primary dark:border-primary-fixed-dim pb-1 font-label-md text-label-md cursor-pointer" href="#">Bespoke</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:scale-95" href="#">Heritage</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:scale-95" href="#">Studio</a>
</div>`,
    `<div class="hidden md:flex items-center gap-8">
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:scale-95" href="collections.html">Collections</a>
<a class="text-primary dark:text-primary-fixed-dim font-semibold border-b border-primary dark:border-primary-fixed-dim pb-1 font-label-md text-label-md cursor-pointer" href="detail.html">Bespoke</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:scale-95" href="heritage.html">Heritage</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-all duration-300 font-label-md text-label-md hover:scale-95" href="gallery.html">Showcase</a>
</div>`
  ]
];

// Perform updates
updateFile('screens/bespoke_luxury_home/code.html', 'index.html', homeReplacements);
updateFile('screens/bespoke_collections/code.html', 'collections.html', collectionsReplacements);
updateFile('screens/exquisite_heritage/code.html', 'heritage.html', heritageReplacements);
updateFile('screens/signature_detail/code.html', 'detail.html', detailReplacements);

console.log('All pages successfully copied and cross-linked.');
