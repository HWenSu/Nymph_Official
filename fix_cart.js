const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const cartFile = path.join(dir, 'cart.html');

let content = fs.readFileSync(cartFile, 'utf8');

const startTag = '</header>';
const endTag = '<!-- ==================== FOOTER ==================== -->';

const startIndex = content.indexOf(startTag);
const endIndex = content.indexOf(endTag);

if (startIndex !== -1 && endIndex !== -1) {
  const before = content.substring(0, startIndex + startTag.length);
  const after = content.substring(endIndex);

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

  content = before + '\n' + cartMain + '\n  ' + after;
  content = content.replace('<title>關於我們 | Nymph 南芙 Atelier</title>', '<title>購物車 | Nymph 南芙 Atelier</title>');
  
  fs.writeFileSync(cartFile, content, 'utf8');
  console.log("Fixed cart.html");
} else {
  console.log("Could not find start/end tags");
}
