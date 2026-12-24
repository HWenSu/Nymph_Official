/* Nymph Atelier 商店與商品頁：篩選、價格滑桿、規格選擇、推薦商品。
   都是 Web Component，後台編輯器重畫區塊時會自動重新啟動。 */
(() => {
  if (customElements.get('nymph-collection')) return; // 同一頁可能載入兩次

  const formatMoney = (cents, currency) =>
    currency === 'TWD'
      ? `NT$ ${Math.floor(cents / 100).toLocaleString('en-US')}`
      : new Intl.NumberFormat(document.documentElement.lang, { style: 'currency', currency }).format(cents / 100);

  // 商品依序由右滑入
  const slideIn = (tiles) => {
    if (window.Shopify?.designMode || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
        observer.unobserve(entry.target);
        entry.target.style.opacity = '';
        entry.target.animate(
          [{ opacity: 0, transform: `translateX(${60 + index * 12}px)` }, { opacity: 1, transform: 'none' }],
          { duration: 750, delay: (index % 4) * 80, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
        );
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    tiles.forEach((tile) => {
      if (tile.getBoundingClientRect().top > window.innerHeight * 0.9) tile.style.opacity = '0';
      observer.observe(tile);
    });
  };

  /* ---------- 商品列表 ---------- */
  class NymphCollection extends HTMLElement {
    connectedCallback() {
      this.abort = new AbortController();
      const { signal } = this.abort;
      this.form = this.querySelector('form.n-sheet__form');
      this.openButton = this.querySelector('[data-filter-open]');
      this.sheet = this.querySelector('.n-sheet');
      this.addEventListener('click', (event) => this.onClick(event), { signal });
      this.addEventListener('change', (event) => {
        if (event.target.form === this.form) this.applyFilters();
      }, { signal });
      this.form.addEventListener('submit', (event) => {
        event.preventDefault();
        this.toggleSheet(false);
        this.applyFilters();
      }, { signal });
      this.addEventListener('keydown', (event) => {
        if (!this.sheetOpen) return;
        if (event.key === 'Escape') this.toggleSheet(false);
        if (event.key === 'Tab') this.trapFocus(event);
      }, { signal });
      window.matchMedia('(min-width: 768px)').addEventListener('change', () => this.toggleSheet(false), { signal });
      // 上一頁／下一頁：重新載入，讓左側選項和結果一致
      window.addEventListener('popstate', () => window.location.reload(), { signal });
      this.url = window.location.pathname + window.location.search;
      slideIn(this.querySelectorAll('.n-tile'));
    }

    disconnectedCallback() {
      this.toggleSheet(false);
      this.abort.abort();
      this.request?.abort();
    }

    get sheetOpen() {
      return this.hasAttribute('data-sheet-open');
    }

    onClick(event) {
      const page = event.target.closest('[data-pager] a');
      if (event.target.closest('[data-filter-open]')) this.toggleSheet(true);
      else if (event.target.closest('[data-filter-close]')) this.toggleSheet(false);
      else if (page && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
        event.preventDefault();
        this.load(page.getAttribute('href'), true);
      }
    }

    toggleSheet(open) {
      if (open === this.sheetOpen) return;
      this.toggleAttribute('data-sheet-open', open);
      this.openButton.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('overflow-hidden', open);
      if (open && !this.prepared) {
        this.prepared = true; // 設計稿：面板第一次開啟時，前四個分類展開
        [...this.querySelectorAll('.n-side__group')].slice(0, 4).forEach((group) => { group.open = true; });
      }
      (open ? this.sheet.querySelector('.n-sheet__handle') : this.openButton).focus({ preventScroll: true });
    }

    trapFocus(event) {
      const items = [...this.sheet.querySelectorAll('a[href], button, input:not(:disabled), summary')].filter((el) => el.getClientRects().length);
      const edge = event.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge) return;
      event.preventDefault();
      (event.shiftKey ? items[items.length - 1] : items[0]).focus();
    }

    applyFilters() {
      const query = new URLSearchParams(new FormData(this.form)).toString();
      this.load(window.location.pathname + (query ? `?${query}` : ''));
    }

    async load(url, scroll = false) {
      if (url === this.url) return;
      this.url = url;
      this.request?.abort();
      const request = new AbortController();
      this.request = request;
      const results = this.querySelector('[data-results]');
      results.classList.add('is-loading');
      try {
        const target = new URL(url, window.location.origin);
        target.searchParams.set('section_id', this.dataset.sectionId);
        const response = await fetch(target, { signal: request.signal });
        if (!response.ok) throw new Error(response.status);
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        results.innerHTML = page.querySelector('[data-results]').innerHTML;
        this.updateFacets(page);
        results.classList.remove('is-loading');
        window.history.pushState(null, '', url);
        const top = this.getBoundingClientRect().top + window.scrollY;
        if (scroll || window.scrollY > top) window.scrollTo({ top, behavior: 'instant' });
        slideIn(results.querySelectorAll('.n-tile'));
      } catch (error) {
        if (error.name !== 'AbortError') window.location.href = url; // 讀取失敗時改用一般換頁
      }
    }

    // 更新各選項是否還有商品，不重畫選項，保留鍵盤位置
    updateFacets(page) {
      this.querySelectorAll('.n-pills input').forEach((input) => {
        const next = [...page.querySelectorAll('.n-pills input')].find((el) => el.name === input.name && el.value === input.value);
        input.disabled = !next || next.disabled;
      });
    }
  }
  customElements.define('nymph-collection', NymphCollection);

  /* ---------- 價格滑桿：只有真的調整過才送出 ---------- */
  class NymphPriceRange extends HTMLElement {
    connectedCallback() {
      this.inputs = [...this.querySelectorAll('input')];
      this.oninput = (event) => this.update(event.target);
      this.update();
    }

    update(active) {
      const [low, high] = this.inputs;
      if (Number(low.value) > Number(high.value)) {
        if (active === low) low.value = high.value;
        else high.value = low.value;
      }
      const max = Number(low.max);
      const values = this.inputs.map((input) => Number(input.value));
      const percents = values.map((value) => (value / max) * 100);
      this.inputs.forEach((input, index) => {
        const changed = index === 0 ? values[0] > 0 : values[1] < max;
        if (changed) input.name = input.dataset.name;
        else input.removeAttribute('name');
        input.setAttribute('aria-valuetext', formatMoney(values[index] * 100, this.dataset.currency));
      });
      // 兩個把手都在最右邊時，讓最低價在上層，才拉得回來
      low.style.zIndex = values[0] >= max ? '2' : '';
      this.style.setProperty('--n-from', `${percents[0]}%`);
      this.style.setProperty('--n-to', `${percents[1]}%`);
      this.querySelectorAll('.n-price__labels span').forEach((label, index) => {
        label.textContent = formatMoney(values[index] * 100, this.dataset.currency);
      });
    }
  }
  customElements.define('nymph-price-range', NymphPriceRange);

  /* ---------- 商品頁 ---------- */
  const WISH_KEY = 'nymph-wishlist';
  const readWishes = () => {
    try {
      return JSON.parse(localStorage.getItem(WISH_KEY)) || [];
    } catch {
      return [];
    }
  };

  class NymphProduct extends HTMLElement {
    connectedCallback() {
      this.abort = new AbortController();
      const { signal } = this.abort;
      this.variants = JSON.parse(this.querySelector('[data-variants]').textContent);
      this.idInput = this.querySelector('.n-buybar [name="id"]');
      this.quantity = this.querySelector('[name="quantity"]');
      this.addButton = this.querySelector('.n-cta__add');
      this.wish = this.querySelector('[data-wish]');
      this.wish?.setAttribute('aria-pressed', String(readWishes().includes(this.dataset.productId)));

      this.addEventListener('change', (event) => {
        if (event.target.matches('[data-option]')) this.selectVariant();
        if (event.target === this.quantity) this.setQuantity(Number(this.quantity.value));
      }, { signal });
      this.addEventListener('click', (event) => {
        const step = event.target.closest('[data-qty]');
        const thumb = event.target.closest('[data-thumb]');
        if (step) this.setQuantity(Number(this.quantity.value) + Number(step.dataset.qty) * Number(this.quantity.step || 1));
        else if (thumb) this.showMedia(thumb.dataset.thumb);
        else if (event.target.closest('[data-wish]')) this.toggleWish();
      }, { signal });

      // 手機的購買列固定在底部，頁面要多留同樣的高度
      this.observer = new ResizeObserver(() => {
        document.documentElement.style.setProperty('--n-buybar', `${this.querySelector('.n-buybar').offsetHeight}px`);
      });
      this.observer.observe(this.querySelector('.n-buybar'));
      this.markOptions();
    }

    disconnectedCallback() {
      this.abort.abort();
      this.observer.disconnect();
      clearTimeout(this.toastTimer);
    }

    get variant() {
      return this.variants.find((variant) => String(variant.id) === this.idInput.value);
    }

    get chosen() {
      return [...this.querySelectorAll('[data-option]:checked')].map((input) => input.value);
    }

    selectVariant() {
      const { chosen } = this;
      const variant = this.variants.find((item) => chosen.every((value, index) => item.options[index] === value));
      this.querySelectorAll('.n-option').forEach((group, index) => {
        group.querySelector('[data-option-current]').textContent = chosen[index];
      });
      this.markOptions();
      const label = this.addButton.querySelector('[data-add-label]');
      this.addButton.disabled = !variant?.available;
      if (!variant) label.textContent = '無此組合';
      else label.textContent = variant.available ? label.dataset.addLabel : '已售完';
      if (!variant) return;

      this.idInput.value = variant.id;
      const { currency } = this.dataset;
      this.querySelector('[data-price]').textContent = formatMoney(variant.price, currency);
      const typeLabel = this.querySelector('[data-label]');
      if (typeLabel) typeLabel.textContent = [typeLabel.dataset.type, variant.sku].filter(Boolean).join(' / ');
      const compare = this.querySelector('[data-compare]');
      compare.hidden = !(variant.compare_at_price > variant.price);
      compare.textContent = formatMoney(variant.compare_at_price || 0, currency);
      const { min, max, increment } = variant.quantity_rule || {};
      this.quantity.min = min || 1;
      this.quantity.step = increment || 1;
      if (max) this.quantity.max = max;
      else this.quantity.removeAttribute('max');
      this.setQuantity(Number(this.quantity.value));
      if (variant.featured_media) this.showMedia(String(variant.featured_media.id), true);

      const url = new URL(window.location.href);
      url.searchParams.set('variant', variant.id);
      window.history.replaceState(null, '', url);
    }

    // 售完或不存在的組合顯示為淡色
    markOptions() {
      const { chosen } = this;
      this.querySelectorAll('[data-option]').forEach((input) => {
        const index = Number(input.dataset.option) - 1;
        const possible = this.variants.some((variant) => variant.available && variant.options.every((value, i) => value === (i === index ? input.value : chosen[i])));
        input.classList.toggle('is-unavailable', !possible);
      });
    }

    setQuantity(value) {
      const min = Number(this.quantity.min) || 1;
      const max = Number(this.quantity.max) || Infinity;
      this.quantity.value = Math.min(max, Math.max(min, Math.round(value) || min));
      const { variant } = this;
      const title = this.variants.length > 1 || this.querySelector('.n-option') ? variant.title : '數量';
      this.querySelector('[data-summary]').textContent = `${title} × ${this.quantity.value}`.trim();
      const total = this.querySelector('[data-total]');
      total.textContent = formatMoney(variant.price * Number(this.quantity.value), this.dataset.currency);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) total.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], 350);
    }

    showMedia(id, moveFirst = false) {
      const item = this.querySelector(`[data-media-id="${CSS.escape(id)}"]`);
      if (!item) return;
      this.querySelectorAll('.n-gallery__item').forEach((el) => {
        el.classList.toggle('is-active', el === item);
        if (el !== item) el.querySelectorAll('video').forEach((video) => video.pause());
      });
      this.querySelectorAll('[data-thumb]').forEach((thumb) => {
        if (thumb.dataset.thumb === id) thumb.setAttribute('aria-current', 'true');
        else thumb.removeAttribute('aria-current');
      });
      // 桌機圖片是直排，換規格時把對應圖片移到最上面
      if (moveFirst && item !== item.parentElement.firstElementChild) item.parentElement.prepend(item);
    }

    toggleWish() {
      const id = this.dataset.productId;
      const wishes = readWishes().filter((item) => item !== id);
      const added = this.wish.getAttribute('aria-pressed') !== 'true';
      if (added) wishes.push(id);
      try {
        localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
      } catch { /* 瀏覽器不允許儲存時，只在本頁顯示 */ }
      this.wish.setAttribute('aria-pressed', String(added));
      const toast = this.querySelector('.n-toast');
      toast.hidden = false;
      toast.textContent = added ? '已收藏這項商品' : '已取消收藏';
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
    }
  }
  customElements.define('nymph-product', NymphProduct);

  /* ---------- 為您推薦：由 Shopify 依商品自動挑選 ---------- */
  class NymphRecommendations extends HTMLElement {
    connectedCallback() {
      if (this.children.length) return;
      this.observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        this.observer.disconnect();
        this.load();
      }, { rootMargin: '0px 0px 600px 0px' });
      this.observer.observe(this);
    }

    disconnectedCallback() {
      this.observer?.disconnect();
    }

    async load() {
      try {
        const response = await fetch(this.dataset.url);
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        this.innerHTML = page.querySelector('nymph-recommendations')?.innerHTML.trim() || '';
        slideIn(this.querySelectorAll('.n-tile'));
      } catch (error) {
        console.error(error);
      }
    }
  }
  customElements.define('nymph-recommendations', NymphRecommendations);

  /* ---------- 庫存不足時 Shopify 會先加入剩餘數量並回傳錯誤，這裡補上購物車數字與抽屜的更新 ---------- */
  async function refreshCart() {
    const drawer = document.querySelector('cart-drawer');
    if (!drawer) return;
    try {
      const response = await fetch(`${window.routes.cart_url}?sections=cart-drawer,cart-icon-bubble`);
      const sections = await response.json();
      const parse = (html) => new DOMParser().parseFromString(html, 'text/html');
      const fresh = parse(sections['cart-drawer']).querySelector('cart-drawer');
      drawer.querySelector('#CartDrawer').innerHTML = fresh.querySelector('#CartDrawer').innerHTML;
      drawer.classList.toggle('is-empty', fresh.classList.contains('is-empty'));
      drawer.querySelector('#CartDrawer-Overlay').addEventListener('click', () => drawer.close());
      document.getElementById('cart-icon-bubble').innerHTML = parse(sections['cart-icon-bubble']).querySelector('.shopify-section').innerHTML;
    } catch (error) {
      console.error(error);
    }
  }
  if (typeof subscribe === 'function') {
    subscribe(PUB_SUB_EVENTS.cartError, (event) => {
      if (event.source === 'product-form') refreshCart();
    });
  }
})();
