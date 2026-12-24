const defaults = require('tailwindcss/defaultTheme');

// Dawn 把 1rem 設成 10px，所以 Tailwind 的 rem 一律換算成 px（以 16px 為基準），尺寸才會和原設計一致
const px = (value) => {
  if (typeof value === 'string') return value.replace(/(-?[\d.]+)rem/g, (_, n) => `${parseFloat(n) * 16}px`);
  if (Array.isArray(value)) return value.map(px);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, px(v)]));
  return value;
};

module.exports = {
  prefix: 'tw-', // 避免和 Dawn 的 .hidden、.grid 等同名
  corePlugins: { preflight: false, container: false }, // 重設樣式只套在 .nymph 內，見 src/custom.css
  content: ['../shopify-theme/{layout,sections,snippets,templates}/**/*.liquid', '../shopify-theme/assets/custom*.js'],
  theme: {
    spacing: px(defaults.spacing),
    fontSize: px(defaults.fontSize),
    lineHeight: px(defaults.lineHeight),
    borderRadius: px(defaults.borderRadius),
    extend: {
      maxWidth: px(Object.fromEntries(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl'].map((k) => [k, { xs: '20rem', sm: '24rem', md: '28rem', lg: '32rem', xl: '36rem', '2xl': '42rem', '3xl': '48rem', '4xl': '56rem', '5xl': '64rem', '6xl': '72rem', '7xl': '80rem' }[k]]))),
      colors: {
        nymph: {
          cream: '#ECE9E3', tan: '#D0CBB6', sand: '#D2C2A7', forest: '#435A44', darkOlive: '#44422B', sage: '#C2C4AC',
          olive: '#787E5E', warmBrown: '#78725C', darkGreen: '#3D4A2E', lightGray: '#DADCDB', cardBg: '#FFFDF8', cardSand: '#EAE7E0',
        },
      },
      fontFamily: {
        serif: ['"EB Garamond"', '"Noto Sans TC"', 'serif'],
        display: ['"Philosopher"', '"Noto Sans TC"', 'serif'],
        script: ['"Allura"', 'cursive'],
        sans: ['"Geist"', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { card: '0 4px 20px -2px rgba(67, 90, 68, 0.08)', 'card-hover': '0 12px 30px -4px rgba(67, 90, 68, 0.16)' },
    },
  },
};
