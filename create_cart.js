const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const templateFile = path.join(dir, 'about.html');
const cartFile = path.join(dir, 'cart.html');

let content = fs.readFileSync(templateFile, 'utf8');

// Replace the main content
const mainRegex = /<main[\s\S]*?<\/main>/;
const cartMain = `
  <main class="flex-grow pt-24 pb-20">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
      
      <!-- Breadcrumb -->
      <nav class="mb-6">
        <ol class="flex items-center space-x-2 text-xs sm:text-sm font-sans text-nymph-olive">
          <li><a href="index.html" class="hover:text-nymph-darkGreen transition-colors">首頁</a></li>
          <li><span class="mx-1">/</span></li>
          <li class="text-nymph-darkGreen" aria-current="page">購物車</li>
        </ol>
      </nav>

      <!-- Page Heading -->
      <div class="mb-10 sm:mb-14">
        <h1 class="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] text-nymph-darkGreen leading-tight">
          購物車
        </h1>
        <p class="font-sans text-sm sm:text-base text-nymph-olive mt-3">
          檢視您的選購商品
        </p>
      </div>

      <!-- Checkout Progress -->
      <div class="mb-10 sm:mb-16">
        <div class="flex items-center max-w-2xl">
          <!-- Step 1 -->
          <div class="flex items-center">
            <div class="w-6 h-6 rounded-full bg-nymph-forest text-nymph-cream flex items-center justify-center text-xs font-sans font-bold">
              1
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-darkGreen font-medium">購物車</span>
          </div>
          <div class="flex-1 h-px bg-nymph-olive/30 mx-4"></div>
          <!-- Step 2 -->
          <div class="flex items-center">
            <div class="w-6 h-6 rounded-full border border-nymph-olive text-nymph-olive flex items-center justify-center text-xs font-sans font-bold">
              2
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-olive">配送資料</span>
          </div>
          <div class="flex-1 h-px bg-nymph-olive/30 mx-4 hidden sm:block"></div>
          <!-- Step 3 -->
          <div class="flex items-center hidden sm:flex">
            <div class="w-6 h-6 rounded-full border border-nymph-olive text-nymph-olive flex items-center justify-center text-xs font-sans font-bold">
              3
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-olive">付款與確認</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-10 lg:gap-20">
        
        <!-- Cart Items (Left) -->
        <div class="flex-1">
          <div class="flex items-end justify-between border-b border-nymph-sage/60 pb-4 mb-6">
            <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">訂單內容</h2>
            <span class="font-sans text-sm text-nymph-olive" id="cart-page-count">0 件商品</span>
          </div>
          
          <div id="cart-page-items" class="min-h-[200px]">
            <!-- Items rendered via JS -->
            <div class="flex items-center justify-center h-48 text-nymph-olive font-sans text-sm">
              載入中...
            </div>
          </div>
        </div>
        
        <!-- Order Summary (Right) -->
        <div class="w-full lg:w-[400px]">
          <div class="bg-[#FCFAF8] p-6 sm:p-8 border border-nymph-sage/30 sticky top-32">
            <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen mb-6 pb-4 border-b border-nymph-sage/60">訂單摘要</h2>
            
            <div class="space-y-4 font-sans text-sm sm:text-base text-nymph-darkGreen mb-6">
              <div class="flex justify-between">
                <span>小計</span>
                <span id="cart-page-subtotal">NT$ 0</span>
              </div>
              <div class="flex justify-between">
                <span>運費</span>
                <span class="text-nymph-olive">預計於下一步計算</span>
              </div>
            </div>
            
            <div class="border-t border-nymph-sage/60 pt-4 mb-8">
              <div class="flex justify-between items-end">
                <span class="font-sans font-medium text-nymph-darkGreen">總計</span>
                <span id="cart-page-total" class="font-serif text-2xl font-bold text-nymph-darkGreen">NT$ 0</span>
              </div>
              <p class="font-sans text-xs text-nymph-olive mt-2 text-right">包含所有相關稅費</p>
            </div>
            
            <a href="checkout.html" class="block w-full py-3.5 bg-nymph-forest text-nymph-cream text-center font-sans tracking-wider text-sm hover:bg-nymph-darkGreen transition-colors mb-4 uppercase">
              前往結帳
            </a>
            <a href="shop.html" class="block w-full py-3.5 border border-nymph-olive text-nymph-olive text-center font-sans tracking-wider text-sm hover:bg-nymph-olive hover:text-white transition-colors uppercase">
              繼續選購
            </a>
          </div>
        </div>
        
      </div>
    </div>
  </main>
`;

let cartHTML = content.replace(mainRegex, cartMain);

// Add custom script before </body>
const scriptStr = `
  <script>
    // Cart Page Rendering Logic
    document.addEventListener('DOMContentLoaded', () => {
      renderCartPage();
      
      // Hook into global cart changes if they happen on this page
      const originalSaveCart = window.saveCart;
      if (typeof window.saveCart !== 'undefined') {
        window.saveCart = function(cart) {
          originalSaveCart(cart);
          renderCartPage();
        };
      }
    });

    function renderCartPage() {
      const container = document.getElementById('cart-page-items');
      const countEl = document.getElementById('cart-page-count');
      const subtotalEl = document.getElementById('cart-page-subtotal');
      const totalEl = document.getElementById('cart-page-total');
      
      if (!container || typeof window.getCart === 'undefined') return;
      
      const cart = window.getCart();
      const count = cart.reduce((sum, item) => sum + item.qty, 0);
      const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      
      if (countEl) countEl.textContent = \`\${count} 件商品\`;
      if (subtotalEl) subtotalEl.textContent = \`NT$ \${total.toLocaleString()}\`;
      if (totalEl) totalEl.textContent = \`NT$ \${total.toLocaleString()}\`;
      
      if (cart.length === 0) {
        container.innerHTML = \`
          <div class="flex flex-col items-center justify-center py-16 text-center">
            <span class="text-4xl font-serif text-nymph-olive mb-4">?</span>
            <p class="font-serif text-xl text-nymph-darkGreen mb-2">您的購物車目前是空的</p>
            <p class="font-sans text-sm text-nymph-olive mb-6">探索我們的香氛與礦石，尋找屬於您的日常儀式。</p>
            <a href="shop.html" class="px-8 py-3 bg-nymph-forest text-nymph-cream font-sans text-sm hover:bg-nymph-darkGreen transition-colors uppercase tracking-wider">
              前往探索
            </a>
          </div>
        \`;
        return;
      }
      
      let html = '';
      cart.forEach(item => {
        html += \`
          <div class="flex py-6 border-b border-nymph-sage/30 group">
            <div class="w-24 h-24 sm:w-32 sm:h-32 bg-[#F5F2ED] flex-shrink-0 relative overflow-hidden">
              <img src="\${item.image || './assets/placeholder.jpg'}" alt="\${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            </div>
            <div class="flex-1 ml-4 sm:ml-6 flex flex-col">
              <div class="flex justify-between items-start">
                <div>
                  <h3 class="font-serif text-base sm:text-lg text-nymph-darkGreen leading-tight">\${item.name}</h3>
                  \${item.variant ? \`<p class="font-sans text-xs sm:text-sm text-nymph-olive mt-1">\${item.variant}</p>\` : ''}
                </div>
                <button onclick="updateCartQty('\${item.id}', -100); renderCartPage();" class="text-nymph-olive hover:text-red-700 transition-colors p-1" aria-label="移除商品">
                  <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
              </div>
              
              <div class="mt-auto flex justify-between items-end">
                <!-- Quantity Control -->
                <div class="flex items-center border border-nymph-olive/50 bg-[#FCFAF8]">
                  <button onclick="updateCartQty('\${item.id}', -1); renderCartPage();" class="w-8 h-8 flex items-center justify-center text-nymph-darkGreen hover:bg-nymph-sand transition-colors">-</button>
                  <span class="w-8 text-center font-sans text-sm text-nymph-darkGreen">\${item.qty}</span>
                  <button onclick="updateCartQty('\${item.id}', 1); renderCartPage();" class="w-8 h-8 flex items-center justify-center text-nymph-darkGreen hover:bg-nymph-sand transition-colors">+</button>
                </div>
                <span class="font-sans font-medium text-nymph-darkGreen sm:text-lg">NT$ \${(item.price * item.qty).toLocaleString()}</span>
              </div>
            </div>
          </div>
        \`;
      });
      container.innerHTML = html;
    }
  </script>
</body>`;

cartHTML = cartHTML.replace('</body>', scriptStr);

fs.writeFileSync(cartFile, cartHTML, 'utf8');
console.log('Created cart.html');
