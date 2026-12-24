/* Nymph Atelier：頁首、手機選單、按鈕水波、捲動進場。
   頁首使用 Web Component：Shopify 後台編輯器重畫區塊時會自動重新啟動，移除時清掉監聽。 */
class NymphHeader extends HTMLElement {
  connectedCallback() {
    this.abort = new AbortController();
    const { signal } = this.abort;
    this.header = this.querySelector('.n-header');
    this.drawer = this.querySelector('.n-drawer');
    this.search = this.querySelector('[data-search]');
    this.menuButton = this.querySelector('[data-menu-open-btn]');
    this.searchButton = this.querySelector('[data-search-open]');
    this.lastScroll = window.scrollY;

    this.addEventListener('click', (event) => this.onClick(event), { signal });
    this.addEventListener('keydown', (event) => this.onKeydown(event), { signal });
    window.addEventListener('scroll', () => this.onScroll(), { signal, passive: true });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', () => this.toggleMenu(false), { signal });

    // Dawn 其他元件會讀取這個高度
    this.resizeObserver = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header-height', `${this.offsetHeight}px`);
    });
    this.resizeObserver.observe(this);
  }

  disconnectedCallback() {
    this.toggleMenu(false);
    this.abort.abort();
    this.resizeObserver.disconnect();
  }

  onClick(event) {
    const toggle = event.target.closest('[data-menu-toggle]');
    if (toggle) {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.nextElementSibling.hidden = !open;
    } else if (event.target.closest('[data-menu-open-btn]')) {
      this.toggleMenu(true);
    } else if (event.target.closest('[data-menu-close], .n-drawer a')) {
      this.toggleMenu(false);
    } else if (event.target.closest('[data-search-open]')) {
      this.toggleSearch(true);
    } else if (event.target.closest('[data-search-close]')) {
      this.toggleSearch(false);
    }
  }

  onKeydown(event) {
    if (event.key === 'Escape') {
      if (this.menuOpen) this.toggleMenu(false);
      if (this.searchOpen) this.toggleSearch(false);
    }
    if (event.key === 'Tab' && this.menuOpen) this.trapFocus(event);
  }

  trapFocus(event) {
    const items = [
      this.querySelector('.n-drawer-close'),
      ...[...this.drawer.querySelectorAll('a[href], button')].filter((el) => el.offsetParent),
    ];
    const index = items.indexOf(document.activeElement);
    event.preventDefault();
    items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
  }

  get menuOpen() {
    return this.hasAttribute('data-menu-open');
  }

  get searchOpen() {
    return this.search.classList.contains('is-open');
  }

  toggleMenu(open) {
    if (open === this.menuOpen) return;
    this.toggleAttribute('data-menu-open', open);
    this.menuButton.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('overflow-hidden', open);
    if (open) {
      this.header.classList.remove('is-hidden');
      this.drawer.focus({ preventScroll: true });
    } else {
      this.menuButton.focus({ preventScroll: true });
    }
  }

  toggleSearch(open) {
    this.search.classList.toggle('is-open', open);
    this.searchButton.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => this.search.querySelector('input').focus(), 300);
    else this.searchButton.focus({ preventScroll: true });
  }

  // 往下捲收起、往上捲出現
  onScroll() {
    const current = window.scrollY;
    if (Math.abs(current - this.lastScroll) < 4) return;
    const hide = current > this.lastScroll && current > this.offsetHeight;
    this.lastScroll = current;
    if (this.menuOpen || this.searchOpen || this.hasAttribute('data-always-visible')) return;
    this.header.classList.toggle('is-hidden', hide);
  }
}
if (!customElements.get('nymph-header')) customElements.define('nymph-header', NymphHeader);

// 按鈕水波：監聽整份文件，後來才加入的按鈕也有效
document.addEventListener('pointerover', (event) => {
  const button = event.target.closest?.('.n-ripple');
  if (!button || button.contains(event.relatedTarget)) return;
  const rect = button.getBoundingClientRect();
  button.style.setProperty('--n-x', `${event.clientX - rect.left}px`);
  button.style.setProperty('--n-y', `${event.clientY - rect.top}px`);
  button.style.setProperty('--n-dia', `${Math.ceil(Math.hypot(rect.width, rect.height) * 2.25)}px`);
});

// 捲動進場：在元素加上 data-nymph-reveal
function initNymphReveals(root) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || window.Shopify?.designMode || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
        observer.unobserve(entry.target);
        entry.target.style.opacity = '';
        // line：從遮罩下方升起；預設：淡入並上移
        const from = entry.target.dataset.nymphReveal === 'line' ? '0 100%' : '0 22px';
        entry.target.animate(
          [{ opacity: 0, translate: from }, { opacity: 1, translate: '0 0' }],
          { duration: 750, delay: Math.min(index, 6) * 70, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
        );
      });
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  root.querySelectorAll('[data-nymph-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) el.style.opacity = '0';
    observer.observe(el);
  });
}
initNymphReveals(document);
