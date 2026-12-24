/* 會員頁：面板切換由 CSS :target 處理，這裡只同步會員選單的「目前頁面」標記。 */
if (!customElements.get('nymph-member')) {
  customElements.define(
    'nymph-member',
    class NymphMember extends HTMLElement {
      connectedCallback() {
        this.sync = this.sync.bind(this);
        window.addEventListener('hashchange', this.sync);
        this.sync();
      }

      disconnectedCallback() {
        window.removeEventListener('hashchange', this.sync);
      }

      sync() {
        const current = window.location.hash === '#profile' ? 'profile' : 'orders';
        this.querySelectorAll('[data-member-link]').forEach((link) => {
          if (link.dataset.memberLink === current) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      }
    }
  );
}
