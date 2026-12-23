const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const modalHTML = `
  <!-- ==================== SEARCH MODAL ==================== -->
  <div id="search-modal" class="fixed inset-0 z-[60] bg-nymph-cream/95 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 flex flex-col items-center justify-start pt-32 px-6">
    <div class="w-full max-w-3xl relative transform -translate-y-8 transition-transform duration-300" id="search-modal-content">
      <button id="search-modal-close" class="absolute -top-12 right-0 p-2 text-nymph-darkGreen hover:bg-nymph-sand/30 rounded-full transition-colors" aria-label="關閉搜尋">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
      
      <form action="shop.html" method="GET" class="relative w-full border-b-2 border-nymph-olive pb-2">
        <input type="text" name="q" placeholder="尋找南芙靈感..." class="w-full bg-transparent border-none text-2xl md:text-4xl font-serif text-nymph-darkGreen placeholder-nymph-olive/50 focus:outline-none focus:ring-0 px-2 py-4" autocomplete="off">
        <button type="submit" class="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-nymph-olive hover:text-nymph-darkGreen transition-colors">
          <svg class="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </button>
      </form>
      
      <div class="mt-10 text-center opacity-0 transition-opacity duration-500 delay-100" id="search-modal-suggestions">
        <p class="font-sans text-sm text-nymph-olive mb-4">熱門搜尋</p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="shop.html?q=蠟燭" class="px-4 py-1.5 border border-nymph-sage rounded-full text-sm text-nymph-darkGreen hover:bg-nymph-sage/30 transition-colors">香氛蠟燭</a>
          <a href="shop.html?q=礦石" class="px-4 py-1.5 border border-nymph-sage rounded-full text-sm text-nymph-darkGreen hover:bg-nymph-sage/30 transition-colors">療癒礦石</a>
          <a href="shop.html?q=禮盒" class="px-4 py-1.5 border border-nymph-sage rounded-full text-sm text-nymph-darkGreen hover:bg-nymph-sage/30 transition-colors">節慶禮盒</a>
          <a href="shop.html?q=精油" class="px-4 py-1.5 border border-nymph-sage rounded-full text-sm text-nymph-darkGreen hover:bg-nymph-sage/30 transition-colors">精油</a>
        </div>
      </div>
    </div>
  </div>
`;

files.forEach(file => {
  const fp = path.join(dir, file);
  let content = fs.readFileSync(fp, 'utf8');
  
  if (!content.includes('id="search-modal"')) {
    // Inject modal before </body> or shared scripts
    content = content.replace('<!-- ==================== SHARED & PAGE SCRIPTS', modalHTML + '\n  <!-- ==================== SHARED & PAGE SCRIPTS');
  }

  // Replace a tags for search button with button
  content = content.replace(/<a href="shop\.html"[^>]*aria-label="[^"]*搜尋[^"]*"[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, 
    '<button type="button" aria-label="搜尋商品" class="search-trigger-btn $1">$2</button>'
  );

  fs.writeFileSync(fp, content, 'utf8');
});

// Update app.js
const appJsPath = path.join(dir, 'assets', 'app.js');
let appJs = fs.readFileSync(appJsPath, 'utf8');

if (!appJs.includes('openSearchModal')) {
  const searchJs = `
// Search Modal Logic
function openSearchModal() {
  const modal = document.getElementById('search-modal');
  const content = document.getElementById('search-modal-content');
  const suggestions = document.getElementById('search-modal-suggestions');
  const input = modal?.querySelector('input[name="q"]');
  
  if (modal && content) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100');
    content.classList.remove('-translate-y-8');
    content.classList.add('translate-y-0');
    if (suggestions) {
      suggestions.classList.remove('opacity-0');
      suggestions.classList.add('opacity-100');
    }
    document.body.classList.add('overflow-hidden');
    if (input) {
      setTimeout(() => input.focus(), 300);
    }
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  const content = document.getElementById('search-modal-content');
  const suggestions = document.getElementById('search-modal-suggestions');
  
  if (modal && content) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100');
    content.classList.add('-translate-y-8');
    content.classList.remove('translate-y-0');
    if (suggestions) {
      suggestions.classList.add('opacity-0');
      suggestions.classList.remove('opacity-100');
    }
    document.body.classList.remove('overflow-hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.search-trigger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSearchModal();
    });
  });
  document.getElementById('search-modal-close')?.addEventListener('click', closeSearchModal);
  document.getElementById('search-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'search-modal') closeSearchModal();
  });
});
`;
  appJs += searchJs;
  fs.writeFileSync(appJsPath, appJs, 'utf8');
}

// Add filter logic to shop.html
const shopJsPath = path.join(dir, 'shop.html');
let shopContent = fs.readFileSync(shopJsPath, 'utf8');
if (!shopContent.includes('URLSearchParams(window.location.search)')) {
  const filterScript = `
      // Search query filter
      const params = new URLSearchParams(window.location.search);
      const query = params.get('q');
      if (query) {
        const qLower = query.toLowerCase();
        document.querySelectorAll('.product-card').forEach(card => {
          const text = card.textContent.toLowerCase();
          if (!text.includes(qLower)) {
            card.style.display = 'none';
          }
        });
        
        // Update Title
        const titleContainer = document.getElementById('shop-title-container');
        if (titleContainer) {
          titleContainer.innerHTML = \`<h1 class="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] text-nymph-darkGreen leading-tight text-center">搜尋結果: "\${query}"</h1>\`;
        }
      }
`;
  shopContent = shopContent.replace('// GSAP ScrollTrigger for shop grid rows', filterScript + '\n      // GSAP ScrollTrigger for shop grid rows');
  fs.writeFileSync(shopJsPath, shopContent, 'utf8');
}
