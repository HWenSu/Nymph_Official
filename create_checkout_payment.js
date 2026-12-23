const fs = require('fs');
const path = require('path');

const dir = 'c:/repos/nymph_official';
const templateFile = path.join(dir, 'checkout.html');
const paymentFile = path.join(dir, 'checkout-payment.html');

let content = fs.readFileSync(templateFile, 'utf8');

const mainRegex = /<main[\s\S]*?<\/main>/;

const paymentMain = `
  <main class="flex-grow pt-24 pb-20">
    <div class="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20">
      
      <!-- Breadcrumb -->
      <nav class="mb-6">
        <ol class="flex items-center space-x-2 text-xs sm:text-sm font-sans text-nymph-olive">
          <li><a href="index.html" class="hover:text-nymph-darkGreen transition-colors">首頁</a></li>
          <li><span class="mx-1">/</span></li>
          <li><a href="cart.html" class="hover:text-nymph-darkGreen transition-colors">購物車</a></li>
          <li><span class="mx-1">/</span></li>
          <li class="text-nymph-darkGreen" aria-current="page">付款與確認</li>
        </ol>
      </nav>

      <!-- Page Heading -->
      <div class="mb-10 sm:mb-14">
        <h1 class="font-serif font-normal text-3xl sm:text-4xl lg:text-[40px] text-nymph-darkGreen leading-tight">
          付款與確認
        </h1>
        <p class="font-sans text-sm sm:text-base text-nymph-olive mt-3">
          選擇您的付款方式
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
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-darkGreen">配送資料</span>
          </div>
          <div class="flex-1 h-px bg-nymph-olive/30 mx-4 hidden sm:block"></div>
          <!-- Step 3 -->
          <div class="flex items-center hidden sm:flex">
            <div class="w-6 h-6 rounded-full bg-nymph-forest text-nymph-cream flex items-center justify-center text-xs font-sans font-bold">
              3
            </div>
            <span class="ml-2 font-sans text-sm sm:text-base text-nymph-darkGreen font-medium">付款與確認</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-10 lg:gap-20">
        
        <!-- Forms (Left) -->
        <div class="flex-1 space-y-12">
          
          <!-- Payment Methods -->
          <section>
            <div class="flex items-end justify-between border-b border-nymph-sage/60 pb-4 mb-6">
              <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">付款方式</h2>
              <span class="font-sans text-sm text-nymph-olive flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z"></path></svg>
                安全連線
              </span>
            </div>
            
            <div class="space-y-4">
              <!-- Credit Card (Active) -->
              <div class="border border-nymph-forest rounded overflow-hidden">
                <label class="flex items-center justify-between p-4 bg-nymph-cream/40 cursor-pointer group">
                  <div class="flex items-center gap-4">
                    <div class="relative flex items-center justify-center w-5 h-5 rounded-full border border-nymph-forest">
                      <div class="w-3 h-3 rounded-full bg-nymph-forest"></div>
                    </div>
                    <div class="text-nymph-darkGreen">
                      <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                      <span class="font-sans font-medium block">信用卡 / 金融卡</span>
                      <span class="font-sans text-xs text-nymph-olive">支援 Visa, MasterCard, JCB</span>
                    </div>
                  </div>
                </label>
                <!-- Card Details Form -->
                <div class="p-4 sm:p-6 bg-white border-t border-nymph-sage/30 space-y-4">
                  <div>
                    <label for="cardNumber" class="block font-sans text-sm text-nymph-darkGreen mb-2">信用卡卡號</label>
                    <input type="text" id="cardNumber" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="0000 0000 0000 0000">
                  </div>
                  <div>
                    <label for="cardName" class="block font-sans text-sm text-nymph-darkGreen mb-2">持卡人姓名</label>
                    <input type="text" id="cardName" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="同卡片上顯示之姓名">
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label for="cardExpiry" class="block font-sans text-sm text-nymph-darkGreen mb-2">有效期限 (MM/YY)</label>
                      <input type="text" id="cardExpiry" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="MM/YY">
                    </div>
                    <div>
                      <label for="cardCVC" class="block font-sans text-sm text-nymph-darkGreen mb-2 flex justify-between items-center">
                        <span>安全碼 (CVC)</span>
                        <svg class="w-4 h-4 text-nymph-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      </label>
                      <input type="text" id="cardCVC" class="w-full bg-[#FCFAF8] border border-nymph-olive/50 focus:border-nymph-forest focus:ring-1 focus:ring-nymph-forest rounded px-4 py-3 font-sans text-nymph-darkGreen outline-none transition-colors" placeholder="3碼或4碼">
                    </div>
                  </div>
                </div>
              </div>

              <!-- Mobile Payment -->
              <label class="flex items-center justify-between p-4 border border-nymph-olive/50 bg-[#FCFAF8] rounded cursor-pointer group hover:bg-nymph-cream/50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="relative flex items-center justify-center w-5 h-5 rounded-full border border-nymph-olive/50">
                  </div>
                  <div class="text-nymph-darkGreen">
                    <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                    <span class="font-sans font-medium block">行動支付</span>
                    <span class="font-sans text-xs text-nymph-olive">Apple Pay / Google Pay / LINE Pay</span>
                  </div>
                </div>
              </label>

              <!-- Bank Transfer -->
              <label class="flex items-center justify-between p-4 border border-nymph-olive/50 bg-[#FCFAF8] rounded cursor-pointer group hover:bg-nymph-cream/50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="relative flex items-center justify-center w-5 h-5 rounded-full border border-nymph-olive/50">
                  </div>
                  <div class="text-nymph-darkGreen">
                    <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    <span class="font-sans font-medium block">銀行轉帳 / ATM</span>
                    <span class="font-sans text-xs text-nymph-olive">付款完成後自動對帳，快速出貨</span>
                  </div>
                </div>
              </label>
            </div>
          </section>

          <!-- Delivery Confirmation -->
          <section>
            <div class="flex items-end justify-between border-b border-nymph-sage/60 pb-4 mb-6">
              <h2 class="font-serif text-xl sm:text-2xl text-nymph-darkGreen">收件資訊確認</h2>
              <a href="checkout.html" class="font-sans text-sm text-nymph-olive underline hover:text-nymph-forest">修改</a>
            </div>
            
            <div class="bg-[#FCFAF8] border border-nymph-sage/30 p-4 sm:p-6 rounded">
              <div class="flex gap-4">
                <svg class="w-5 h-5 text-nymph-olive mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <div class="text-nymph-darkGreen font-sans space-y-1">
                  <p class="font-medium text-base">陳 妍希</p>
                  <p class="text-sm">台北市大安區新生南路二段100號5樓</p>
                  <p class="text-sm text-nymph-olive">0912-345-678</p>
                  <div class="mt-2 inline-block px-2 py-1 bg-nymph-sage/20 border border-nymph-sage/50 rounded text-xs text-nymph-forest">
                    宅配到府
                  </div>
                </div>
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
            
            <div class="border-t border-nymph-sage/60 pt-4 mb-6">
              <div class="flex justify-between items-end">
                <span class="font-sans font-medium text-nymph-darkGreen">總計</span>
                <span id="checkout-total" class="font-serif text-2xl font-bold text-nymph-darkGreen">NT$ 0</span>
              </div>
              <p class="font-sans text-xs text-nymph-olive mt-2 text-right">包含所有相關稅費</p>
            </div>
            
            <!-- Agreement -->
            <div class="flex items-start gap-3 mb-6 bg-nymph-sage/10 p-4 border border-nymph-sage/40 rounded">
              <input type="checkbox" id="agreement" class="mt-1 border-nymph-olive text-nymph-forest focus:ring-nymph-forest rounded-sm" checked>
              <label for="agreement" class="font-sans text-xs sm:text-sm text-nymph-darkGreen cursor-pointer leading-relaxed">
                我同意 Nymph 的 <a href="#" class="underline hover:text-nymph-forest">服務條款</a> 與 <a href="#" class="underline hover:text-nymph-forest">退換貨政策</a>，並確認訂單內容無誤。
              </label>
            </div>

            <a href="checkout-success.html" class="flex items-center justify-center gap-2 w-full py-3.5 bg-nymph-forest text-nymph-cream text-center font-sans tracking-wider text-sm hover:bg-nymph-darkGreen transition-colors mb-4 uppercase">
              <svg class="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z"></path></svg>
              確認付款
            </a>
            <a href="checkout.html" class="flex items-center justify-center gap-2 w-full py-3.5 border border-nymph-olive text-nymph-olive text-center font-sans tracking-wider text-sm hover:bg-nymph-olive hover:text-white transition-colors uppercase">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              返回上一步
            </a>
          </div>
        </div>
        
      </div>
    </div>
  </main>
`;

content = content.replace(mainRegex, paymentMain);
content = content.replace(/<title>.*?<\/title>/, '<title>結帳 | 付款與確認 | Nymph 南芙 Atelier</title>');

fs.writeFileSync(paymentFile, content, 'utf8');
console.log('Created checkout-payment.html');
