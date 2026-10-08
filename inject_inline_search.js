const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const inlineSearchHTML = `
      <!-- Inline Header Search Bar -->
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
      </div>
`;

files.forEach(file => {
  const fp = path.join(dir, file);
  let content = fs.readFileSync(fp, 'utf8');
  
  // 1. Remove old search modal
  const modalStart = '<!-- ==================== SEARCH MODAL ==================== -->';
  const modalEnd = '</div>\n  </div>';
  if (content.includes(modalStart)) {
    const startIndex = content.indexOf(modalStart);
    let endIndex = content.indexOf(modalEnd, startIndex);
    if (endIndex !== -1) {
      endIndex += modalEnd.length;
      content = content.substring(0, startIndex) + content.substring(endIndex);
    }
  }

  // Clean up any extra empty lines left by removal
  content = content.replace(/\n\s*\n\s*<!-- ==================== SHARED & PAGE SCRIPTS ==================== -->/g, '\n  <!-- ==================== SHARED & PAGE SCRIPTS ==================== -->');

  // 2. Inject new inline search bar right after <header> start
  if (!content.includes('id="header-search-bar"')) {
    const headerStart = '<header id="site-header" class="site-header">';
    if (content.includes(headerStart)) {
      content = content.replace(headerStart, headerStart + '\n' + inlineSearchHTML);
    }
  }

  fs.writeFileSync(fp, content, 'utf8');
});

// Update app.js
const appJsPath = path.join(dir, 'assets', 'app.js');
let appJs = fs.readFileSync(appJsPath, 'utf8');

// Replace openSearchModal logic
const newJsLogic = `
function openSearchModal() {
  const bar = document.getElementById('header-search-bar');
  const input = bar?.querySelector('input[name="q"]');
  
  if (bar) {
    bar.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-full');
    bar.classList.add('opacity-100', 'translate-y-0');
    if (input) {
      setTimeout(() => input.focus(), 300);
    }
  }
}

function closeSearchModal() {
  const bar = document.getElementById('header-search-bar');
  
  if (bar) {
    bar.classList.add('opacity-0', 'pointer-events-none', '-translate-y-full');
    bar.classList.remove('opacity-100', 'translate-y-0');
  }
}
`;

if (appJs.includes('// Search Modal Logic')) {
  // Strip out the old Search Modal Logic entirely
  const searchStart = '// Search Modal Logic';
  const searchIndex = appJs.indexOf(searchStart);
  if (searchIndex !== -1) {
    appJs = appJs.substring(0, searchIndex) + newJsLogic;
    fs.writeFileSync(appJsPath, appJs, 'utf8');
  }
}

