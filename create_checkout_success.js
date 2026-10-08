const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const templateFile = path.join(dir, 'checkout.html');
const successFile = path.join(dir, 'checkout-success.html');

let content = fs.readFileSync(templateFile, 'utf8');

const mainRegex = /<main[\s\S]*?<\/main>/;

const successMain = `
  <main class="flex-grow pt-16 pb-24">
    <div class="max-w-3xl mx-auto px-5 sm:px-10">
      
      <!-- Success Header -->
      <div class="text-center mb-12 sm:mb-16">
        <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-nymph-forest text-nymph-cream rounded-full mb-6 shadow-lg shadow-nymph-forest/20">
          <svg class="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <p class="font-sans text-sm text-nymph-olive tracking-widest uppercase mb-2">Thank You</p>
        <h1 class="font-serif font-normal text-3xl sm:text-4xl text-nymph-darkGreen leading-tight mb-4">
          感謝您的訂購！
        </h1>
        <p class="font-sans text-sm sm:text-base text-nymph-olive">
          您的訂單已成立，我們將盡快為您處理。訂單確認信已發送至您的電子信箱。
        </p>
      </div>

      <!-- Order Status -->
      <div class="bg-white border border-nymph-sage/50 p-6 sm:p-8 rounded shadow-sm mb-8">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-nymph-sage/40">
          <div class="pt-4 sm:pt-0">
            <p class="font-sans text-xs text-nymph-olive mb-1">訂單編號</p>
            <p class="font-sans font-medium text-nymph-darkGreen">#NYM-261008-01</p>
          </div>
          <div class="pt-4 sm:pt-0 sm:pl-6">
            <p class="font-sans text-xs text-nymph-olive mb-1">訂單日期</p>
            <p class="font-sans font-medium text-nymph-darkGreen">2026/10/08</p>
          </div>
          <div class="pt-4 sm:pt-0 sm:pl-6">
            <p class="font-sans text-xs text-nymph-olive mb-1">付款狀態</p>
            <p class="font-sans font-medium text-nymph-forest inline-flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-nymph-forest"></span> 已付款
            </p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <!-- Delivery Details -->
        <section class="bg-[#FCFAF8] p-6 sm:p-8 border border-nymph-sage/30">
          <h2 class="font-serif text-lg text-nymph-darkGreen mb-4 pb-3 border-b border-nymph-sage/60">配送資訊</h2>
          <div class="flex gap-4">
            <svg class="w-5 h-5 text-nymph-olive mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            <div class="text-nymph-darkGreen font-sans space-y-1">
              <p class="font-medium text-base">陳 妍希</p>
              <p class="text-sm">台北市大安區新生南路二段100號5樓</p>
              <p class="text-sm text-nymph-olive">0912-345-678</p>
              <p class="text-sm text-nymph-olive mt-1">預計 10/10 - 10/12 送達</p>
            </div>
          </div>
        </section>

        <!-- Order Summary -->
        <section class="bg-[#FCFAF8] p-6 sm:p-8 border border-nymph-sage/30">
          <h2 class="font-serif text-lg text-nymph-darkGreen mb-4 pb-3 border-b border-nymph-sage/60">訂單摘要</h2>
          <div class="space-y-3 font-sans text-sm text-nymph-darkGreen mb-4">
            <div class="flex justify-between">
              <span>小計</span>
              <span id="checkout-subtotal">NT$ 0</span>
            </div>
            <div class="flex justify-between">
              <span>運費</span>
              <span>NT$ 100</span>
            </div>
          </div>
          <div class="border-t border-nymph-sage/60 pt-3">
            <div class="flex justify-between items-end">
              <span class="font-sans font-medium text-nymph-darkGreen">總計</span>
              <span id="checkout-total" class="font-serif text-xl font-bold text-nymph-darkGreen">NT$ 0</span>
            </div>
          </div>
        </section>
      </div>

      <!-- Ordered Items -->
      <section class="mb-12">
        <h2 class="font-serif text-xl text-nymph-darkGreen mb-4 pb-4 border-b border-nymph-sage/60">訂購明細</h2>
        <div id="checkout-items" class="space-y-4">
          <!-- Rendered via JS -->
        </div>
      </section>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <button class="w-full sm:w-auto px-8 py-3.5 border border-nymph-olive text-nymph-olive text-center font-sans tracking-wider text-sm hover:bg-nymph-olive hover:text-white transition-colors uppercase flex items-center justify-center gap-2" onclick="window.print()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
          檢視收據
        </button>
        <a href="index.html" class="w-full sm:w-auto px-8 py-3.5 bg-nymph-forest text-nymph-cream text-center font-sans tracking-wider text-sm hover:bg-nymph-darkGreen transition-colors uppercase flex items-center justify-center gap-2">
          <svg class="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          返回首頁
        </a>
      </div>
      
      <div class="text-center mt-12">
        <a href="contact.html" class="font-sans text-sm text-nymph-olive underline hover:text-nymph-forest">有任何問題？聯繫客服</a>
      </div>

    </div>
  </main>
`;

content = content.replace(mainRegex, successMain);
content = content.replace(/<title>.*?<\/title>/, '<title>訂單完成 | Nymph 南芙 Atelier</title>');
// In success page, after we read the cart and render it, we should ideally clear it, 
// but for demo purposes we can leave it or clear it.
const scriptRegex = /<script>[\s\S]*?renderCheckoutSidebar[\s\S]*?<\/script>/;
const successScript = `
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      renderCheckoutSidebar();
      // Optionally clear cart after rendering
      // if (typeof window.saveCart !== 'undefined') {
      //   window.saveCart([]);
      //   if (typeof window.updateCartBadges === 'function') window.updateCartBadges();
      // }
    });

    function renderCheckoutSidebar() {
      const container = document.getElementById('checkout-items');
      const subtotalEl = document.getElementById('checkout-subtotal');
      const totalEl = document.getElementById('checkout-total');
      
      if (!container || typeof window.getCart === 'undefined') return;
      
      const cart = window.getCart();
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const shipping = 100;
      const total = subtotal + shipping;
      
      if (subtotalEl) subtotalEl.textContent = \`NT$ \${subtotal.toLocaleString()}\`;
      if (totalEl) totalEl.textContent = \`NT$ \${total.toLocaleString()}\`;
      
      if (cart.length === 0) {
        container.innerHTML = '<p class="text-sm text-nymph-olive py-4">您的訂單沒有商品</p>';
        return;
      }
      
      let html = '';
      cart.forEach(item => {
        html += \`
          <div class="flex gap-6 items-center p-4 bg-white border border-nymph-sage/30 rounded">
            <div class="w-20 h-20 bg-[#F5F2ED] relative overflow-hidden flex-shrink-0">
              <img src="\${item.image || './assets/placeholder.jpg'}" alt="\${item.name}" class="w-full h-full object-cover">
              <div class="absolute -top-2 -right-2 bg-nymph-forest text-nymph-cream text-[10px] w-6 h-6 flex items-center justify-center rounded-full z-10">\${item.qty}</div>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-serif text-base text-nymph-darkGreen truncate">\${item.name}</h4>
              \${item.variant ? \`<p class="font-sans text-sm text-nymph-olive truncate">\${item.variant}</p>\` : ''}
              <p class="font-sans text-xs text-nymph-olive mt-1">單價: NT$ \${item.price.toLocaleString()}</p>
            </div>
            <div class="font-sans text-base font-medium text-nymph-darkGreen whitespace-nowrap">
              NT$ \${(item.price * item.qty).toLocaleString()}
            </div>
          </div>
        \`;
      });
      container.innerHTML = html;
    }
  </script>
`;
content = content.replace(scriptRegex, successScript);

fs.writeFileSync(successFile, content, 'utf8');
console.log('Created checkout-success.html');
