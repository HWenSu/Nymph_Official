const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const templateFile = path.join(dir, 'cart.html');
const checkoutFile = path.join(dir, 'checkout.html');

let content = fs.readFileSync(templateFile, 'utf8');

const mainRegex = /<main[\s\S]*?<\/main>/;

const checkoutMain = `
  <main class="flex-grow pt-24 pb-20">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
      
      <!-- Breadcrumb -->
      <nav class="mb-6">
        <ol class="flex items-center space-x-2 text-xs sm:text-sm font-sans text-nymph-olive">
          <li><a href="index.html" class="hover:text-nymph-darkGreen transition-colors">首頁</a></li>
          <li><span class="mx-1">/</span></li>
          <li><a href="cart.html" class="hover:text-nymph-darkGreen transition-colors">購物車</a></li>
          <li><span class="mx-1">/</span></li>
          <li class="text-nymph-darkGreen" aria-current="page">結帳</li>
        </ol>
      </nav>

      <!-- Page Heading -->
      <div class="mb-10 sm:mb-14">
        <h1 class="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] text-nymph-darkGreen leading-tight">
          結帳
        </h1>
        <p class="font-sans text-sm sm:text-base text-nymph-olive mt-3">
          填寫您的配送資料
        </p>
      </div>

      <!-- Checkout Progress -->
      <div class="mb-10 sm:mb-16">
        <div class="flex items-center max-w-2xl">
          <!-- Step 1 -->
          <div class="flex items-center">
            <div class="w-6 h-6 rounded-full bg-nymph-forest text-nymph-cream flex items-center justify-center text-xs font-sans font-bold">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-darkGreen">購物車</span>
          </div>
          <div class="flex-1 h-px bg-nymph-olive/30 mx-4"></div>
          <!-- Step 2 -->
          <div class="flex items-center">
            <div class="w-6 h-6 rounded-full bg-nymph-forest text-nymph-cream flex items-center justify-center text-xs font-sans font-bold">
              2
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-darkGreen font-medium">配送資料</span>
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
        
        <!-- Forms (Left) -->
        <div class="flex-1 space-y-12">
          
          <!-- Contact Details -->
          <section>
            <div class="flex items-end justify-between border-b border-nymph-sage/60 pb-4 mb-6">
              <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">聯絡資料</h2>
              <span class="font-sans text-sm text-nymph-olive">已經有帳號？ <a href="login.html" class="text-nymph-darkGreen underline hover:text-nymph-forest">登入</a></span>
            </div>
            
            <div class="space-y-4">
              <div>
                <label for="email" class="block font-sans text-sm text-nymph-darkGreen mb-2">電子郵件</label>
                <input type="email" id="email" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="請輸入電子郵件">
              </div>
              <div class="flex items-start gap-3 pt-2">
                <input type="checkbox" id="newsletter" class="mt-1 border-nymph-olive text-nymph-forest focus:ring-nymph-forest rounded-sm" checked>
                <label for="newsletter" class="font-sans text-sm text-nymph-darkGreen cursor-pointer">
                  接收南芙最新消息、專屬優惠與新品資訊
                </label>
              </div>
            </div>
          </section>

          <!-- Shipping Methods -->
          <section>
            <div class="border-b border-nymph-sage/60 pb-4 mb-6">
              <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">配送方式</h2>
            </div>
            
            <div class="space-y-3">
              <!-- Home Delivery -->
              <label class="flex items-center justify-between p-4 border border-nymph-forest bg-nymph-cream/40 rounded cursor-pointer group hover:bg-nymph-cream transition-colors">
                <div class="flex items-center gap-4">
                  <div class="relative flex items-center justify-center w-5 h-5 rounded-full border border-nymph-forest">
                    <div class="w-3 h-3 rounded-full bg-nymph-forest"></div>
                  </div>
                  <div class="text-nymph-darkGreen">
                    <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8n-8 14l-4-4m5-4h-2a2 2 0 00-2 2v2m4 6h-4"></path></svg>
                    <span class="font-sans font-medium block">宅配到府</span>
                    <span class="font-sans text-xs text-nymph-olive">2-3個工作天內送達</span>
                  </div>
                </div>
                <span class="font-sans font-medium text-nymph-darkGreen">NT$ 100</span>
              </label>

              <!-- Store Pickup -->
              <label class="flex items-center justify-between p-4 border border-nymph-olive/50 bg-[#FCFAF8] rounded cursor-pointer group hover:bg-nymph-cream/50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="relative flex items-center justify-center w-5 h-5 rounded-full border border-nymph-olive/50">
                  </div>
                  <div class="text-nymph-darkGreen">
                    <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    <span class="font-sans font-medium block">超商取貨</span>
                    <span class="font-sans text-xs text-nymph-olive">3-5個工作天內送達</span>
                  </div>
                </div>
                <span class="font-sans font-medium text-nymph-darkGreen">NT$ 65</span>
              </label>
            </div>
          </section>

          <!-- Recipient Details -->
          <section>
            <div class="border-b border-nymph-sage/60 pb-4 mb-6">
              <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">收件人資料</h2>
            </div>
            
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label for="lastName" class="block font-sans text-sm text-nymph-darkGreen mb-2">姓氏</label>
                  <input type="text" id="lastName" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="姓氏">
                </div>
                <div>
                  <label for="firstName" class="block font-sans text-sm text-nymph-darkGreen mb-2">名字</label>
                  <input type="text" id="firstName" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="名字">
                </div>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label for="city" class="block font-sans text-sm text-nymph-darkGreen mb-2">縣市</label>
                  <select id="city" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors appearance-none">
                    <option value="">請選擇</option>
                    <option value="TPE">台北市</option>
                    <option value="NWT">新北市</option>
                    <!-- More options -->
                  </select>
                </div>
                <div>
                  <label for="district" class="block font-sans text-sm text-nymph-darkGreen mb-2">地區</label>
                  <select id="district" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors appearance-none">
                    <option value="">請選擇</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="address" class="block font-sans text-sm text-nymph-darkGreen mb-2">詳細地址</label>
                <input type="text" id="address" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="請輸入路名、巷弄、門牌號碼">
              </div>

              <div>
                <label for="phone" class="block font-sans text-sm text-nymph-darkGreen mb-2">聯絡電話</label>
                <input type="tel" id="phone" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="09XX-XXX-XXX">
              </div>

              <div class="flex items-start gap-3 pt-2">
                <input type="checkbox" id="saveInfo" class="mt-1 border-nymph-olive text-nymph-forest focus:ring-nymph-forest rounded-sm" checked>
                <label for="saveInfo" class="font-sans text-sm text-nymph-darkGreen cursor-pointer">
                  儲存此資料以供下次結帳使用
                </label>
              </div>
            </div>
          </section>

        </div>
        
        <!-- Order Summary (Right) -->
        <div class="w-full lg:w-[400px]">
          <div class="bg-[#FCFAF8] p-6 sm:p-8 border border-nymph-sage/30 sticky top-32">
            
            <div class="flex items-center justify-between border-b border-nymph-sage/60 pb-4 mb-6">
              <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">訂單內容</h2>
              <span id="checkout-count" class="font-sans text-sm text-nymph-olive">0 件</span>
            </div>

            <div id="checkout-items" class="max-h-[300px] overflow-y-auto mb-6 pr-2 space-y-4">
              <!-- Rendered via JS -->
            </div>
            
            <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen mb-4 pb-4 border-b border-nymph-sage/60">訂單摘要</h2>
            
            <div class="space-y-4 font-sans text-sm sm:text-base text-nymph-darkGreen mb-6">
              <div class="flex justify-between">
                <span>小計</span>
                <span id="checkout-subtotal">NT$ 0</span>
              </div>
              <div class="flex justify-between">
                <span>運費</span>
                <span>NT$ 100</span>
              </div>
            </div>
            
            <div class="border-t border-nymph-sage/60 pt-4 mb-8">
              <div class="flex justify-between items-end">
                <span class="font-sans font-medium text-nymph-darkGreen">總計</span>
                <span id="checkout-total" class="font-serif text-2xl font-bold text-nymph-darkGreen">NT$ 0</span>
              </div>
              <p class="font-sans text-xs text-nymph-olive mt-2 text-right">包含所有相關稅費</p>
            </div>
            
            <a href="checkout-payment.html" class="flex items-center justify-center gap-2 w-full py-3.5 bg-nymph-forest text-nymph-cream text-center font-sans tracking-wider text-sm hover:bg-nymph-darkGreen transition-colors mb-4 uppercase">
              前往付款與確認
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </a>
            <a href="cart.html" class="flex items-center justify-center gap-2 w-full py-3.5 border border-nymph-olive text-nymph-olive text-center font-sans tracking-wider text-sm hover:bg-nymph-olive hover:text-white transition-colors uppercase">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              返回購物車
            </a>
          </div>
        </div>
        
      </div>
    </div>
  </main>
`;

content = content.replace(mainRegex, checkoutMain);
content = content.replace(/<title>.*?<\/title>/, '<title>結帳 | 配送資料 | Nymph 南芙 Atelier</title>');
// Replace the script with a simplified one for checkout
const scriptRegex = /<script>[\s\S]*?renderCartPage[\s\S]*?<\/script>/;
const checkoutScript = `
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      renderCheckoutSidebar();
    });

    function renderCheckoutSidebar() {
      const container = document.getElementById('checkout-items');
      const countEl = document.getElementById('checkout-count');
      const subtotalEl = document.getElementById('checkout-subtotal');
      const totalEl = document.getElementById('checkout-total');
      
      if (!container || typeof window.getCart === 'undefined') return;
      
      const cart = window.getCart();
      const count = cart.reduce((sum, item) => sum + item.qty, 0);
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const shipping = 100;
      const total = subtotal + shipping;
      
      if (countEl) countEl.textContent = \`\${count} 件\`;
      if (subtotalEl) subtotalEl.textContent = \`NT$ \${subtotal.toLocaleString()}\`;
      if (totalEl) totalEl.textContent = \`NT$ \${total.toLocaleString()}\`;
      
      if (cart.length === 0) {
        container.innerHTML = '<p class="text-sm text-nymph-olive py-4">您的購物車目前是空的</p>';
        return;
      }
      
      let html = '';
      cart.forEach(item => {
        html += \`
          <div class="flex gap-4 items-center">
            <div class="w-16 h-16 bg-[#F5F2ED] relative overflow-hidden flex-shrink-0">
              <img src="\${item.image || './assets/placeholder.jpg'}" alt="\${item.name}" class="w-full h-full object-cover">
              <div class="absolute -top-2 -right-2 bg-nymph-forest text-nymph-cream text-[10px] w-5 h-5 flex items-center justify-center rounded-full z-10">\${item.qty}</div>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-serif text-sm text-nymph-darkGreen truncate">\${item.name}</h4>
              \${item.variant ? \`<p class="font-sans text-xs text-nymph-olive truncate">\${item.variant}</p>\` : ''}
            </div>
            <div class="font-sans text-sm font-medium text-nymph-darkGreen whitespace-nowrap">
              NT$ \${(item.price * item.qty).toLocaleString()}
            </div>
          </div>
        \`;
      });
      container.innerHTML = html;
    }
  </script>
`;
content = content.replace(scriptRegex, checkoutScript);

fs.writeFileSync(checkoutFile, content, 'utf8');
console.log('Created checkout.html');
