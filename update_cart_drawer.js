const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const fp = path.join(dir, file);
  let content = fs.readFileSync(fp, 'utf8');
  
  if (content.includes('結帳 CHECKOUT')) {
    const oldBtn = `<button type="button" onclick="showToast('導向結帳中...');" class="w-full bg-nymph-darkGreen hover:bg-nymph-forest text-nymph-cream py-3.5 rounded-[1px] font-sans font-semibold text-xs tracking-wider uppercase transition-colors">
          結帳 CHECKOUT
        </button>`;
        
    const newBtns = `<div class="grid grid-cols-2 gap-3">
          <a href="cart.html" class="flex items-center justify-center w-full border border-nymph-olive text-nymph-olive hover:bg-nymph-olive hover:text-white py-3.5 rounded-[1px] font-sans font-semibold text-xs tracking-wider uppercase transition-colors">
            檢視購物車
          </a>
          <a href="#" onclick="showToast('導向結帳中...'); return false;" class="flex items-center justify-center w-full bg-nymph-darkGreen hover:bg-nymph-forest text-nymph-cream py-3.5 rounded-[1px] font-sans font-semibold text-xs tracking-wider uppercase transition-colors">
            前往結帳
          </a>
        </div>`;
    
    content = content.replace(oldBtn, newBtns);
    fs.writeFileSync(fp, content, 'utf8');
  }
});
