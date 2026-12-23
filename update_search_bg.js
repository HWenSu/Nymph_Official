const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const oldSearchHTML = `      <!-- Inline Header Search Bar -->
      <div id="header-search-bar" class="absolute inset-0 bg-[#ece9e3] z-50 flex items-center justify-center transition-all duration-300 opacity-0 pointer-events-none px-5 sm:px-10 lg:px-20 -translate-y-full shadow-sm">
        <form action="shop.html" method="GET" class="w-full max-w-2xl mx-auto flex items-center gap-4">
          <input type="text" name="q" placeholder="尋找南芙靈感..." class="w-full bg-transparent border-b border-nymph-olive text-nymph-darkGreen placeholder-nymph-olive/60 focus:outline-none focus:border-nymph-darkGreen py-2 text-lg sm:text-xl font-serif" autocomplete="off">
          <button type="submit" class="text-nymph-olive hover:text-nymph-darkGreen transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
        </form>
        <button id="close-header-search" class="absolute right-2 sm:right-5 lg:right-16 top-1/2 -translate-y-1/2 p-2 text-nymph-olive hover:text-nymph-darkGreen transition-colors" aria-label="關閉搜尋">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>`;

const newSearchHTML = `      <!-- Inline Header Search Bar -->
      <div id="header-search-bar" class="absolute inset-0 bg-nymph-forest z-50 flex items-center justify-center transition-all duration-300 opacity-0 pointer-events-none px-5 sm:px-10 lg:px-20 -translate-y-full shadow-md">
        <form action="shop.html" method="GET" class="w-full max-w-2xl mx-auto flex items-center gap-4">
          <input type="text" name="q" placeholder="尋找南芙靈感..." class="w-full bg-transparent border-b border-nymph-tan/50 text-nymph-cream placeholder-nymph-tan/70 focus:outline-none focus:border-nymph-tan py-2 text-lg sm:text-xl font-serif" autocomplete="off">
          <button type="submit" class="text-nymph-tan hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
        </form>
        <button id="close-header-search" class="absolute right-2 sm:right-5 lg:right-16 top-1/2 -translate-y-1/2 p-2 text-nymph-tan hover:text-white transition-colors" aria-label="關閉搜尋">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>`;

files.forEach(file => {
  const fp = path.join(dir, file);
  let content = fs.readFileSync(fp, 'utf8');
  
  if (content.includes(oldSearchHTML)) {
    content = content.replace(oldSearchHTML, newSearchHTML);
    fs.writeFileSync(fp, content, 'utf8');
    console.log('Updated ' + file);
  } else {
    // If exact match fails, let's try regex replace on the wrapper div
    if (content.includes('id="header-search-bar"')) {
      content = content.replace(/<!-- Inline Header Search Bar -->[\s\S]*?<\/form>\s*<button id="close-header-search"[\s\S]*?<\/svg>\s*<\/button>\s*<\/div>/, newSearchHTML);
      fs.writeFileSync(fp, content, 'utf8');
      console.log('Regex updated ' + file);
    }
  }
});
