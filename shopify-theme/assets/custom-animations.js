/* Nymph Atelier 首頁動畫（需要 GSAP + ScrollTrigger）。
   主視覺、輪播、商品列都是 Web Component：後台編輯器重畫區塊時會自動重新啟動，移除時清乾淨。 */
gsap.registerPlugin(ScrollTrigger);

const nymphDesignMode = Boolean(window.Shopify?.designMode);
const NYMPH_MOTION = '(prefers-reduced-motion: no-preference)';
const NYMPH_DESKTOP = `(min-width: 1024px) and ${NYMPH_MOTION}`;
const NYMPH_MOBILE = `(max-width: 1023.98px) and ${NYMPH_MOTION}`;
const NYMPH_HERO_HOLD = 2.2; // 主視覺停留的捲動距離（幾個畫面高），對應 custom.css 的 --n-hold: 220vh

/* ---------- 主視覺：桌機先出現 Logo，往下捲再換成文字 ---------- */
class NymphHero extends HTMLElement {
  connectedCallback() {
    if (nymphDesignMode || !this.classList.contains('n-hero--animate')) return;
    const items = this.querySelectorAll('.n-hero__item');
    this.media = gsap.matchMedia();

    this.media.add(NYMPH_MOBILE, () => {
      gsap.fromTo(items, { opacity: 0, y: 48 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: 'power2.out', delay: 0.15 });
    });

    this.media.add(NYMPH_DESKTOP, () => {
      const logo = this.querySelector('.n-hero__logo');
      // 開場動畫作用在圖片、捲動動畫作用在外層，兩者不會互相干擾
      gsap.fromTo(logo.firstElementChild, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: 'back.out(1.5)', delay: 0.2 });
      gsap.set(logo, { visibility: 'visible' });
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: this.parentElement, start: 'top top', end: () => `+=${window.innerHeight * NYMPH_HERO_HOLD}`, scrub: 0.2, invalidateOnRefresh: true },
        })
        .to(logo, { scale: 1.35, autoAlpha: 0, duration: 0.18, ease: 'power2.inOut' }, 0)
        .to(this, { '--n-dark': 0.85, duration: 0.52 }, 0)
        .fromTo(items, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.27, ease: 'power2.out' }, 0.25)
        .to({}, { duration: 0.01 }, 0.99); // 後段留給閱讀
    });
  }

  disconnectedCallback() {
    this.media?.revert();
  }
}
customElements.define('nymph-hero', NymphHero);

/* ---------- 分類輪播：無限循環，可拖曳、滾輪、箭頭、鍵盤 ---------- */
const CARD_GAP = 0.1; // 相鄰兩張卡在時間軸上的距離

class NymphCarousel extends HTMLElement {
  connectedCallback() {
    this.cards = [...this.querySelectorAll('.n-cat')];
    if (!this.cards.length) return;
    this.abort = new AbortController();
    this.reduced = !window.matchMedia(NYMPH_MOTION).matches;
    this.offset = Number(this.dataset.start) * CARD_GAP;

    this.context = gsap.context(() => {
      this.loop = this.buildLoop();
      this.wrap = gsap.utils.wrap(0, this.loop.duration());
      this.playhead = { offset: this.offset };
      this.scrub = gsap.to(this.playhead, {
        offset: this.offset,
        duration: this.reduced ? 0.01 : 0.55,
        ease: 'power3',
        paused: true,
        onUpdate: () => this.render(),
      });
    }, this);
    this.classList.add('is-ready');
    this.render();
    this.bind();
    this.play();
  }

  disconnectedCallback() {
    if (!this.abort) return;
    this.abort.abort();
    this.pause();
    clearTimeout(this.wheelTimer);
    this.context.revert();
    this.classList.remove('is-ready');
  }

  // 一張卡從右到左經過中央的完整動作
  cardTimeline(card) {
    const steps = [
      [460, 0.46, 0.25, 20], [345, 0.58, 0.6, 40], [230, 0.7, 0.75, 60], [115, 0.82, 0.88, 80],
      [0, 1.08, 1, 100],
      [-115, 0.82, 0.88, 80], [-230, 0.7, 0.75, 60], [-345, 0.58, 0.6, 40], [-460, 0.46, 0.25, 20], [-575, 0.35, 0, 10],
    ];
    const timeline = gsap.timeline({ defaults: { duration: 0.1, ease: 'none' } });
    steps.forEach(([xPercent, scale, opacity, zIndex], index) => {
      const to = { xPercent, scale, opacity, zIndex };
      if (index === 0) timeline.fromTo(card, { xPercent: 575, scale: 0.35, opacity: 0, zIndex: 10 }, { ...to, immediateRender: false });
      else timeline.to(card, to);
    });
    return timeline;
  }

  // 無縫循環（GreenSock 官方範例 RwKwLWK 的做法）
  buildLoop() {
    const { cards } = this;
    gsap.set(cards, { xPercent: 575, opacity: 0, scale: 0 });
    const overlap = Math.ceil(1 / CARD_GAP);
    const startTime = cards.length * CARD_GAP + 0.5;
    const loopTime = (cards.length + overlap) * CARD_GAP + 1;
    const raw = gsap.timeline({ paused: true });
    for (let i = 0; i < cards.length + overlap * 2; i += 1) raw.add(this.cardTimeline(cards[i % cards.length]), i * CARD_GAP);
    raw.time(startTime);
    return gsap
      .timeline({ paused: true })
      .to(raw, { time: loopTime, duration: loopTime - startTime, ease: 'none' })
      .fromTo(raw, { time: overlap * CARD_GAP + 1 }, { time: startTime, duration: startTime - (overlap * CARD_GAP + 1), immediateRender: false, ease: 'none' });
  }

  get activeIndex() {
    return Math.round(this.wrap(this.playhead.offset) / CARD_GAP) % this.cards.length;
  }

  render() {
    this.loop.time(this.wrap(this.playhead.offset));
    const active = this.activeIndex;
    if (active === this.lastActive) return;
    this.lastActive = active;
    this.cards.forEach((card, index) => {
      card.classList.toggle('is-active', index === active);
      // 只有中間那張能用鍵盤選到，複製出來的卡片不會被重複朗讀
      card.tabIndex = index === active ? 0 : -1;
      card.setAttribute('aria-hidden', String(index !== active));
    });
  }

  moveTo(offset, snap = true) {
    this.offset = snap ? gsap.utils.snap(CARD_GAP, offset) : offset;
    this.scrub.vars.offset = this.offset;
    this.scrub.invalidate().restart();
  }

  moveToCard(index) {
    const total = this.cards.length;
    let diff = index - this.activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    this.moveTo(this.offset + diff * CARD_GAP);
  }

  play() {
    this.pause();
    const seconds = Number(this.dataset.autoplay);
    if (!seconds || this.reduced || nymphDesignMode) return;
    this.timer = setInterval(() => {
      if (!document.hidden && !this.matches(':hover, :focus-within')) this.moveTo(this.offset + CARD_GAP);
    }, seconds * 1000);
  }

  pause() {
    clearInterval(this.timer);
  }

  bind() {
    const { signal } = this.abort;
    let start = null;
    let dragged = false;

    this.addEventListener('click', (event) => {
      const card = event.target.closest('.n-cat');
      if (event.target.closest('[data-prev]')) this.moveTo(this.offset - CARD_GAP);
      else if (event.target.closest('[data-next]')) this.moveTo(this.offset + CARD_GAP);
      else if (card) {
        const index = this.cards.indexOf(card);
        if (!dragged && index === this.activeIndex) return; // 中間的卡片：前往分類
        event.preventDefault();
        if (!dragged) this.moveToCard(index); // 旁邊的卡片：轉到中間
      }
      this.play();
    }, { signal });

    this.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || event.target.closest('button')) return;
      dragged = false;
      start = { x: event.clientX, y: event.clientY, offset: this.offset };
    }, { signal });

    this.addEventListener('pointermove', (event) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      if (!dragged) {
        if (event.pointerType === 'touch' && Math.abs(event.clientY - start.y) > Math.max(Math.abs(dx), 7)) {
          start = null; // 垂直滑動：讓頁面正常捲動
          return;
        }
        if (Math.abs(dx) <= (event.pointerType === 'touch' ? 7 : 4)) return;
        dragged = true;
        this.setPointerCapture(event.pointerId);
        this.classList.add('is-dragging');
      }
      this.scrub.pause();
      this.offset = start.offset - dx * (window.innerWidth < 640 ? 0.0006 : 0.00038);
      this.playhead.offset = this.offset;
      this.render();
    }, { signal });

    const end = () => {
      if (!start) return;
      start = null;
      this.classList.remove('is-dragging');
      if (dragged) this.moveTo(this.offset);
      this.play();
    };
    this.addEventListener('pointerup', end, { signal });
    this.addEventListener('pointercancel', end, { signal });

    // 滑鼠在卡片上時，滾輪會轉動輪播；下方的 Scroll 區域才捲動頁面
    this.addEventListener('wheel', (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      this.moveTo(this.offset + delta * 0.00028, false);
      clearTimeout(this.wheelTimer);
      this.wheelTimer = setTimeout(() => this.moveTo(this.offset), 180);
    }, { signal, passive: false });

    this.addEventListener('keydown', (event) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      this.moveTo(this.offset + step * CARD_GAP);
    }, { signal });

    // 後台編輯器：點選某個分類時轉到它
    this.addEventListener('shopify:block:select', (event) => {
      const index = this.cards.indexOf(event.target.closest('.n-cat'));
      if (index >= 0) this.moveToCard(index);
    }, { signal });
  }
}
customElements.define('nymph-carousel', NymphCarousel);

/* ---------- 商品列：捲到時依序滑入，離開時滑出 ---------- */
class NymphProductGrid extends HTMLElement {
  connectedCallback() {
    if (nymphDesignMode) return;
    this.media = gsap.matchMedia();
    // 欄數改變時重新分列
    ['(max-width: 767.98px)', '(min-width: 768px) and (max-width: 1023.98px)', '(min-width: 1024px)'].forEach((query) => {
      this.media.add(`${query} and ${NYMPH_MOTION}`, () => this.setup());
    });
  }

  disconnectedCallback() {
    this.media?.revert();
  }

  setup() {
    const rows = new Map();
    [...this.children].filter((item) => item.offsetParent).forEach((item) => {
      if (!rows.has(item.offsetTop)) rows.set(item.offsetTop, []);
      rows.get(item.offsetTop).push(item);
    });

    rows.forEach((items) => {
      const cards = items.map((item) => item.firstElementChild);
      const shift = items.map((item) => Math.round(60 + items.length * 15 * ((item.offsetLeft / this.offsetWidth) + (item.offsetTop / this.offsetHeight))));
      gsap.set(cards, { x: (i) => shift[i], opacity: 0 });
      const enter = () => gsap.to(cards, { x: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'expo.out', overwrite: true });
      const leave = () => gsap.to(cards, { x: (i) => shift[i], opacity: 0, duration: 0.5, stagger: { each: 0.05, from: 'end' }, ease: 'power2.in', overwrite: true });
      ScrollTrigger.create({ trigger: items[0], start: 'top 85%', end: 'bottom 15%', onEnter: enter, onEnterBack: enter, onLeave: leave, onLeaveBack: leave });
      // 用鍵盤移到還沒出現的商品時，立刻顯示
      items.forEach((item) => { item.onfocusin = enter; });
    });
    return () => [...this.children].forEach((item) => { item.onfocusin = null; });
  }
}
customElements.define('nymph-product-grid', NymphProductGrid);

/* ---------- 桌機堆疊捲動：促銷橫幅淡入，並在各畫面之間自動對齊 ---------- */
if (!nymphDesignMode) {
  gsap.matchMedia().add(NYMPH_DESKTOP, () => {
    document.querySelectorAll('.n-stack--promo.is-stacked').forEach((stack) => {
      gsap.fromTo(stack.firstElementChild, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: stack, start: 'top bottom', end: 'top top', scrub: true } });
    });

    const pageTop = (element) => element.getBoundingClientRect().top + window.scrollY;
    const snapPoints = () => {
      const points = [0];
      document.querySelectorAll('.n-stack.is-stacked, .n-cats').forEach((element) => {
        const top = pageTop(element);
        points.push(top);
        if (element.matches('.n-stack--hero')) points[points.length - 1] = top + window.innerHeight * NYMPH_HERO_HOLD * 0.7; // 文字完整出現的位置
        if (element.matches('.n-cats') && element.offsetHeight > window.innerHeight + 10) points.push(top + element.offsetHeight - window.innerHeight);
      });
      return points.sort((a, b) => a - b);
    };
    if (snapPoints().length < 2) return;

    ScrollTrigger.create({
      start: 0,
      end: () => snapPoints().pop(),
      invalidateOnRefresh: true,
      snap: {
        snapTo: (progress, self) => ScrollTrigger.snapDirectional(snapPoints().map((point) => gsap.utils.clamp(0, 1, point / self.end)))(progress, self.direction),
        duration: { min: 0.15, max: 0.6 },
        delay: 0.05,
        ease: 'power2.inOut',
      },
    });
  });
}

// 圖片與字型載入後高度可能改變，重新計算觸發位置
window.addEventListener('load', () => ScrollTrigger.refresh());
document.addEventListener('shopify:section:load', () => ScrollTrigger.refresh());
