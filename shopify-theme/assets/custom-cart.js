/* 購物車頁：沿用 Dawn 的 CartItems（數量、庫存錯誤、結帳前等待存檔都由它處理），
   只改「要更新哪些區塊」，讓超商取貨 App 的區塊不會被重畫。 */
(() => {
  const CartItems = customElements.get('cart-items');
  if (!CartItems || customElements.get('nymph-cart-items')) return;

  class NymphCartItems extends CartItems {
    constructor() {
      super();
      this.addEventListener('click', (event) => {
        const button = event.target.closest('[data-cart-remove]');
        if (button) this.updateQuantity(button.dataset.cartRemove, 0, event);
      });
    }

    getSectionsToRender() {
      const section = this.dataset.sectionId;
      return [
        { id: 'main-cart-items', section, selector: '.js-contents' },
        { id: 'main-cart-items', section, selector: '[data-cart-totals]' },
        { id: 'cart-icon-bubble', section: 'cart-icon-bubble', selector: '.shopify-section' },
        { id: 'cart-live-region-text', section: 'cart-live-region-text', selector: '.shopify-section' },
      ];
    }

    // 其他功能（例如 App）改動購物車時，重新讀取這一頁的內容
    async onCartUpdate() {
      try {
        const response = await fetch(`${window.routes.cart_url}?section_id=${this.dataset.sectionId}`);
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        ['.js-contents', '[data-cart-totals]'].forEach((selector) => {
          this.querySelector(selector).innerHTML = page.querySelector(selector).innerHTML;
        });
        this.classList.toggle('is-empty', page.querySelector('nymph-cart-items').classList.contains('is-empty'));
      } catch (error) {
        console.error(error);
      }
    }
  }
  customElements.define('nymph-cart-items', NymphCartItems);
})();
