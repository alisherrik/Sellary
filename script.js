'use strict';
// =====================================================================================
// DEMO CONTACT: the one place that decides where «Получить демо» requests go.
// The landing page had no contact details, so these are empty. Fill in at least one
// before publishing; an empty value hides that channel. build.py warns while all are empty.
const DEMO_CONTACT = {
  telegram: '', // Telegram username without @
  whatsapp: '', // international number, digits only, e.g. 992 + the number
  email: ''     // e-mail address
};
// =====================================================================================

const RELEASES_PAGE = 'https://github.com/alisherrik/Sellary/releases/latest';
const RELEASE_API = 'https://api.github.com/repos/alisherrik/Sellary/releases/latest';
const WEB_APP_URL = 'https://sellary-frontend-production.up.railway.app/login';

const isRussian = document.documentElement.lang === 'ru';
const t = text => (window.SELLARY_TRANSLATIONS || {})[text]
  || (isRussian && /^[\d,.]+ TJS$/.test(text) ? text.replace(/,/g, ' ').replace('.', ',') : text);
const format = (text, values) => t(text).replace(/\{(\w+)\}/g, (_, key) => values[key]);
const itemCount = count => isRussian
  ? count + ' ' + ({ one: 'товар', few: 'товара', many: 'товаров', other: 'товара' }[new Intl.PluralRules('ru').select(count)])
  : count + ' ' + (count === 1 ? 'item' : 'items');
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const money = cents => (cents / 100).toFixed(2).replace('.', isRussian ? ',' : '.');
const fmtInt = num => String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// --- 1. Theme Engine (Obsidian Dark default / Architectural Light) -------------------
const themeMeta = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  if (themeMeta) themeMeta.setAttribute('content', next === 'light' ? '#fafbfd' : '#05060b');
  try { localStorage.setItem('sellary-theme', next); } catch (e) { /* ignore */ }
}
try {
  const savedTheme = localStorage.getItem('sellary-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);
  else applyTheme('dark');
} catch (e) {
  applyTheme('dark');
}
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  });
}

// --- 2. WebGL Fluid Aurora & Topographic Shader Stage (Lusion / Active Theory) -------
(function initWebGLStage() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return;

  const vsSource = 'attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }';
  const fsSource = [
    'precision mediump float;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }',
    'float noise(vec2 p){',
    '  vec2 i = floor(p); vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),',
    '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);',
    '}',
    'float fbm(vec2 p){',
    '  float v = 0.0; float a = 0.5;',
    '  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);',
    '  for(int i = 0; i < 4; i++){ v += a * noise(p); p = rot * p * 2.02; a *= 0.5; }',
    '  return v;',
    '}',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / u_res.xy;',
    '  vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);',
    '  vec2 m = (u_mouse - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y));',
    '  float dist = length(p - m);',
    '  vec2 warp = p + 0.14 * exp(-dist * 2.2) * normalize(p - m + 0.0001);',
    '  float t = u_time * 0.11;',
    '  float n1 = fbm(warp * 2.1 + vec2(t, -t * 0.7));',
    '  float n2 = fbm(warp * 3.4 - vec2(t * 0.6, t * 0.9) + n1 * 1.35);',
    '  float field = fbm(warp * 1.8 + vec2(n2, n1));',
    '  float contour = smoothstep(0.018, 0.0, abs(fract(field * 9.0) - 0.5) - 0.47);',
    '  vec3 colVoid = vec3(0.02, 0.024, 0.043);',
    '  vec3 colCobalt = vec3(0.145, 0.388, 0.922);',
    '  vec3 colIndigo = vec3(0.388, 0.40, 0.945);',
    '  vec3 colCyan = vec3(0.18, 0.72, 0.96);',
    '  float beam = smoothstep(0.95, 0.05, length((p - vec2(0.15, 0.22)) * vec2(0.75, 1.25)));',
    '  vec3 col = colVoid;',
    '  col += colCobalt * pow(field, 2.1) * 0.62 * beam;',
    '  col += colIndigo * pow(n2, 2.6) * 0.45;',
    '  col += colCyan * exp(-dist * 3.6) * 0.16;',
    '  col += vec3(0.28, 0.52, 0.98) * contour * 0.075 * beam;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }
  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  let width = 0, height = 0;
  let targetX = 0.62, targetY = 0.62, curX = 0.62, curY = 0.62;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    width = Math.max(1, Math.floor(window.innerWidth * dpr));
    height = Math.max(1, Math.floor(window.innerHeight * dpr));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', e => {
    targetX = e.clientX / Math.max(1, window.innerWidth);
    targetY = 1.0 - (e.clientY / Math.max(1, window.innerHeight));
  }, { passive: true });

  const start = performance.now();
  function frame(now) {
    if (!document.hidden) {
      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, curX, curY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

// --- 3. Pointer Spotlight & 3D Perspective Hero Tilt (Linear / Lusion) ---------------
document.addEventListener('pointermove', e => {
  const card = e.target.closest('.bento-card');
  if (card) {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
}, { passive: true });

const heroVisual = document.querySelector('.hero-visual');
const checkoutPreview = document.querySelector('.checkout-preview');
if (heroVisual && checkoutPreview && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroVisual.addEventListener('pointermove', e => {
    if (window.innerWidth <= 1150) return;
    const r = heroVisual.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    checkoutPreview.style.setProperty('--ry', (nx * 7 - 2).toFixed(2) + 'deg');
    checkoutPreview.style.setProperty('--rx', (-ny * 6 + 1.5).toFixed(2) + 'deg');
  }, { passive: true });
  heroVisual.addEventListener('pointerleave', () => {
    checkoutPreview.style.setProperty('--ry', '-4deg');
    checkoutPreview.style.setProperty('--rx', '2deg');
  });
}

// --- 4. Interactive Hero POS Register Playground (42.uz / Linear) --------------------
const productArt = [
  '<path d="m22 13 8-8h20l8 8v59H22Z" fill="#f5f8ff" stroke="#abbcd4" stroke-width="1.5"/><path d="M22 13h36M30 5v8" stroke="#abbcd4" stroke-width="1.5"/><path d="M22 32h36v24H22Z" fill="#2563eb"/><path d="M30 40h20m-17 5h14m-11 5h8" stroke="white" stroke-width="2"/><circle cx="48" cy="21" r="4" fill="#e0e9f7"/>',
  '<path d="M20 11h40l-3 13 5 46H18l5-46Z" fill="#f0e5ce" stroke="#b9ab8e" stroke-width="1.5"/><path d="M21 13h38M20 64h40" stroke="#b9ab8e"/><rect x="26" y="30" width="28" height="22" rx="3" fill="#657b57"/><path d="M34 40h12m-9 5h6" stroke="white" stroke-width="2"/><path d="m35 21 2 3m7-3-2 3" stroke="#b7a680" stroke-width="2"/>',
  '<path d="M33 5h14v12l7 10v45H26V27l7-10Z" fill="#eddda6" stroke="#b2a073" stroke-width="1.5"/><path d="M32 5h16v7H32Z" fill="#526243"/><rect x="27" y="37" width="26" height="19" fill="#f8f6ee"/><path d="M34 43h12m-10 5h8" stroke="#526243" stroke-width="2"/>',
  '<path d="M13 44c0-15 12-25 27-25s27 10 27 25v15H13Z" fill="#d9b586" stroke="#af8c5d" stroke-width="1.5"/><path d="m26 27-5 12m21-15-5 14m20-8-5 12" stroke="#f2d2a5" stroke-width="4" stroke-linecap="round"/><path d="M15 52h50" stroke="#ba965f"/>',
  '<path d="m13 32 6-10h42l6 10-4 29H17Z" fill="#d4c5ab" stroke="#b2a28b" stroke-width="1.5"/><ellipse cx="28" cy="33" rx="9" ry="12" fill="#f5e8d3"/><ellipse cx="51" cy="33" rx="9" ry="12" fill="#efe1cb"/><path d="M14 40h52l-3 21H17Z" fill="#cbb99a" stroke="#b2a28b"/><path d="M27 47h26v8H27Z" fill="#f3eddf"/>',
  '<rect x="20" y="12" width="40" height="58" rx="2" fill="#3d6757" stroke="#2e5244" stroke-width="1.5"/><rect x="26" y="25" width="28" height="29" rx="2" fill="#f1e9d9"/><path d="M34 35h12m-10 5h8m-6 5h4" stroke="#3d6757" stroke-width="2"/><path d="M23 17h34m-34 47h34" stroke="#658774"/>'
];

const products = [
  { id: 0, name: 'Fresh milk', price: 1200, unit: '1 L', cat: 'drinks' },
  { id: 1, name: 'Basmati rice', price: 2800, unit: '1 kg', cat: 'groceries' },
  { id: 2, name: 'Sunflower oil', price: 3800, unit: '1 L', cat: 'groceries' },
  { id: 3, name: 'Fresh bread', price: 1000, unit: '1 loaf', cat: 'groceries' },
  { id: 4, name: 'Farm eggs', price: 1800, unit: '6 pcs', cat: 'groceries' },
  { id: 5, name: 'Green tea', price: 2400, unit: '100 g', cat: 'drinks' }
];
const art = index => '<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">' + productArt[index] + '</svg>';

const cart = new Map([[0, 1], [1, 1], [3, 1]]);
let posCategory = 'all';
let posSearch = '';
let posOffline = false;
let offlineQueueCount = 0;
let receiptCounter = 1042;

const productsNode = document.getElementById('hero-products');
const receiptLinesNode = document.getElementById('receipt-lines');
const toastNode = document.getElementById('receipt-toast');
const netToggleBtn = document.getElementById('net-toggle');
const posSearchInput = document.getElementById('mini-search-input');

function setToast(title, sub, queued) {
  if (!toastNode) return;
  toastNode.classList.toggle('is-queued', Boolean(queued));
  const strong = toastNode.querySelector('strong');
  const span = toastNode.querySelector('div > span');
  if (strong) strong.textContent = title;
  if (span) span.textContent = sub;
}

function renderProducts() {
  if (!productsNode) return;
  const q = posSearch.trim().toLowerCase();
  const filtered = products.filter(p => {
    const matchCat = posCategory === 'all' || p.cat === posCategory;
    const matchQuery = !q || t(p.name).toLowerCase().includes(q) || String(460010 + p.id).includes(q);
    return matchCat && matchQuery;
  });
  productsNode.innerHTML = filtered.map(p => {
    const qty = cart.get(p.id) || 0;
    return '<button type="button" class="product-tile" data-product="' + p.id + '" aria-label="' + format('Add {name} to demo sale, {price} TJS', { name: t(p.name), price: money(p.price) }) + '">'
      + (qty ? '<span class="product-qty-badge" aria-hidden="true">' + qty + '</span>' : '')
      + '<span class="product-picture">' + art(p.id) + '</span>'
      + '<span class="product-name">' + t(p.name) + '</span>'
      + '<span class="product-price">' + money(p.price) + ' <span class="product-add" aria-hidden="true">+</span></span>'
      + '</button>';
  }).join('');
}

function renderCart() {
  let total = 0, count = 0;
  const entries = Array.from(cart.entries());
  if (receiptLinesNode) {
    if (!entries.length) {
      receiptLinesNode.innerHTML = '<div class="receipt-empty">' + t('Add products to begin') + '</div>';
    } else {
      receiptLinesNode.innerHTML = entries.map(([id, qty]) => {
        const p = products[id];
        total += p.price * qty;
        count += qty;
        return '<div class="receipt-line">'
          + '<div class="receipt-line-info"><span class="receipt-line-title">' + t(p.name) + '</span><small>' + qty + ' × ' + money(p.price) + '</small></div>'
          + '<div class="receipt-line-right"><strong>' + money(p.price * qty) + '</strong><button type="button" class="qty-minus" data-minus="' + id + '" aria-label="−">−</button></div>'
          + '</div>';
      }).join('');
    }
  }
  const countEl = document.getElementById('item-count');
  const totalEl = document.getElementById('cart-total');
  const subEl = document.getElementById('subtotal');
  if (countEl) countEl.textContent = itemCount(count);
  if (totalEl) totalEl.textContent = money(total);
  if (subEl) subEl.textContent = money(total);
  const pay = document.getElementById('demo-pay');
  if (pay) {
    pay.disabled = count === 0;
    pay.innerHTML = count ? t('Complete sale') + ' ' + icon('arrow') : t('Add products to begin');
  }
  renderProducts();
  return total;
}

if (productsNode) {
  productsNode.addEventListener('click', e => {
    const btn = e.target.closest('[data-product]');
    if (!btn) return;
    const id = Number(btn.dataset.product);
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    setToast(
      format('{name} added.', { name: t(products[id].name) }),
      posOffline ? t('Offline mode · saved locally on device.') : t('Demo only · no real sale is recorded.'),
      posOffline
    );
  });
}

if (receiptLinesNode) {
  receiptLinesNode.addEventListener('click', e => {
    const minus = e.target.closest('[data-minus]');
    if (!minus) return;
    const id = Number(minus.dataset.minus);
    const cur = cart.get(id) || 0;
    if (cur <= 1) cart.delete(id);
    else cart.set(id, cur - 1);
    renderCart();
  });
}

document.querySelectorAll('[data-pos-cat]').forEach(chip => {
  chip.addEventListener('click', () => {
    posCategory = chip.dataset.posCat;
    document.querySelectorAll('[data-pos-cat]').forEach(c => c.classList.toggle('active', c === chip));
    renderProducts();
  });
});

if (posSearchInput) {
  posSearchInput.addEventListener('input', () => {
    posSearch = posSearchInput.value;
    renderProducts();
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'F2' && posSearchInput) {
    e.preventDefault();
    posSearchInput.focus();
  }
});

document.querySelectorAll('.pay-method-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.toggle('active', b === btn));
  });
});

if (netToggleBtn) {
  netToggleBtn.addEventListener('click', () => {
    posOffline = !posOffline;
    netToggleBtn.classList.toggle('is-offline', posOffline);
    const label = netToggleBtn.querySelector('.net-text');
    if (posOffline) {
      if (label) label.textContent = t('Offline');
      setToast(t('Connection lost. Business continues.'), t('Sales now save to the local device queue.'), true);
    } else {
      if (label) label.textContent = t('Online');
      if (offlineQueueCount > 0) {
        const flushed = offlineQueueCount;
        offlineQueueCount = 0;
        setToast(t('Back in sync'), format('Synced {count} queued receipt(s) with original timestamps.', { count: flushed }), false);
      } else {
        setToast(t('Everything adds up.'), t('Sales, stock, and money. Connected.'), false);
      }
    }
  });
}

const demoPayBtn = document.getElementById('demo-pay');
if (demoPayBtn) {
  demoPayBtn.addEventListener('click', () => {
    const total = renderCart();
    if (!cart.size) return;
    cart.clear();
    receiptCounter += 1;
    renderCart();
    if (posOffline) {
      offlineQueueCount += 1;
      setToast(
        format('Queued offline · #{num} ({total} TJS)', { num: receiptCounter, total: money(total) }),
        t('Toggle Online above to watch automatic sync.'),
        true
      );
    } else {
      setToast(
        format('Demo sale completed · {total} TJS', { total: money(total) }),
        t('Try another sale by adding products.'),
        false
      );
    }
  });
}

renderCart();
const receiptTotalEl = document.querySelector('.receipt-total');
if (receiptTotalEl) receiptTotalEl.setAttribute('aria-live', 'polite');

// --- 5. Interactive Telegram Storefront Phone Preview --------------------------------
let phoneBasketCount = 3;
const phoneProductsNode = document.getElementById('phone-products');
const phoneCartCountNode = document.getElementById('phone-cart-count');
if (phoneProductsNode) {
  phoneProductsNode.innerHTML = [0, 1, 3, 5].map(id => {
    const p = products[id];
    return '<div class="phone-product" data-phone-add="' + p.id + '" role="button" tabindex="0" aria-label="' + t(p.name) + '">'
      + '<div class="product-picture">' + art(p.id) + '</div>'
      + '<strong>' + t(p.name) + '</strong>'
      + '<span>' + money(p.price) + ' TJS <span class="plus" aria-hidden="true">+</span></span>'
      + '</div>';
  }).join('');
  const addPhoneItem = e => {
    const card = e.target.closest('[data-phone-add]');
    if (!card) return;
    phoneBasketCount += 1;
    if (phoneCartCountNode) phoneCartCountNode.textContent = itemCount(phoneBasketCount);
  };
  phoneProductsNode.addEventListener('click', addPhoneItem);
  phoneProductsNode.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addPhoneItem(e); }
  });
}

// --- 6. Connected Workspace 5-Tab Engine (Attio Relational Trace) --------------------
const views = {
  pos: {
    title: 'A smooth sale. A clear record.',
    description: 'Find products by name or barcode, build a basket, and take payment. Keep every receipt connected to your stock and money.',
    checks: ['Multiple tenders on one sale', 'Customer credit and repayment tracking', 'Receipt history, returns, and cancellations'],
    trace: ['Receipt #1042', 'FIFO Stock −3', 'Till +26 TJS', 'Debt +4 TJS'],
    table: 'One sale. Three ways to pay.',
    head: ['Payment method', 'Amount', 'Status'],
    rows: [['Cash', '26.00 TJS', 'Recorded'], ['Non-cash payment', '20.00 TJS', 'Recorded'], ['Customer credit', '4.00 TJS', 'On account']],
    footer: 'Illustrative split payment',
    total: '50.00 TJS'
  },
  inventory: {
    title: 'Know what’s on your shelves.',
    description: 'Manage products, categories, barcodes, prices, and stock. Trace inventory through purchase layers, sales, counts, and write-off documents.',
    checks: ['FIFO inventory and recorded costs', 'Physical counts with conflict checks', 'Separate write-offs and supplier returns'],
    trace: ['PO #0081', 'FIFO Batch Layer', 'Stock Count', 'Write-off Doc'],
    table: 'Your catalog, with context.',
    head: ['Product', 'On hand', 'Status'],
    rows: [['Fresh milk', '36 units', 'In stock'], ['Basmati rice', '48 kg', 'In stock'], ['Green tea', '4 packs', 'Low stock']],
    footer: 'Illustrative inventory · last recorded stock',
    total: 'Traceable movements'
  },
  purchasing: {
    title: 'From supplier to stockroom.',
    description: 'Keep suppliers and purchase orders organized. Receive incoming goods into stock and follow purchase prices over time.',
    checks: ['Supplier and purchase order records', 'Receive goods into inventory layers', 'Purchase reports and cost comparisons'],
    trace: ['Supplier Card', 'Purchase Order', 'Goods Receipt', 'Real Unit Cost'],
    table: 'A place for every delivery.',
    head: ['Purchase order', 'Supplier', 'Status'],
    rows: [['PO #0081', 'Local dairy', 'Received'], ['PO #0082', 'Grocery supplier', 'Received'], ['PO #0083', 'Tea distributor', 'Ordered']],
    footer: 'Illustrative purchasing workflow',
    total: 'Connected to inventory'
  },
  money: {
    title: 'Know where every somoni is.',
    description: 'See the till and every bank, card or mobile account. Record deposits, withdrawals and transfers; a shift is counted when it opens and when it closes.',
    checks: ['Till and non-cash account balances', 'Debt repayments kept apart from sales', 'Shift counts: expected against counted cash'],
    trace: ['Shift #43 Open', 'Sales & Repayments', 'Bank Transfer', 'Counted Drawer'],
    table: 'Where the money is today.',
    head: ['Account', 'Balance', 'Status'],
    rows: [['Till', '1,240.00 TJS', 'Shift open'], ['Card · bank', '860.00 TJS', 'Matches'], ['Mobile payments', '310.00 TJS', 'Matches']],
    footer: 'Illustrative balances',
    total: 'Every movement has a document'
  },
  reports: {
    title: 'Understand the numbers behind the day.',
    description: 'Review turnover, returns, cost of goods, profit, purchase costs, and stock. Follow money separately from the value of goods sold.',
    checks: ['Sales trends and top-selling products', 'Write-off costs shown separately', 'Period reports and reconciliation history'],
    trace: ['Gross Sales', '− Returns', '− FIFO COGS', '= Gross Profit'],
    table: 'The story behind a trading day.',
    head: ['Measure', 'Calculation', 'Amount'],
    rows: [['Net revenue', 'Sales less returns', '1,200.00 TJS'], ['Cost of goods', 'Recorded FIFO costs', '860.00 TJS'], ['Gross profit', 'Revenue less costs', '340.00 TJS']],
    footer: 'Illustrative figures · before write-off costs',
    total: 'Source-based reporting'
  }
};

const panel = document.getElementById('workspace-panel');
function selectView(name) {
  if (!panel || !views[name]) return;
  const raw = views[name];
  const translateValue = value => Array.isArray(value) ? value.map(translateValue) : t(value);
  const v = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, translateValue(value)]));
  document.querySelectorAll('[role=tab]').forEach(tab => {
    const selected = tab.dataset.view === name;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', 'tab-' + name);
  const traceHtml = '<div class="trace-chain" aria-hidden="true">'
    + v.trace.map((step, i) => (i ? '<span class="trace-arrow">→</span>' : '') + '<span class="trace-chip">' + step + '</span>').join('')
    + '</div>';
  panel.innerHTML = '<div class="workspace-description"><h3>' + v.title + '</h3><p>' + v.description + '</p><ul class="check-list">'
    + v.checks.map(c => '<li>' + c + '</li>').join('') + '</ul>' + traceHtml + '</div>'
    + '<div class="workspace-demo"><div class="table-top"><strong>' + v.table + '</strong><span>' + t('Example') + '</span></div>'
    + '<table class="demo-table"><caption class="sr-only">' + v.table + ' ' + t('Illustrative data.') + '</caption><thead><tr>'
    + v.head.map(h => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>'
    + v.rows.map((r, rowIndex) => '<tr>' + r.map((c, i) => '<td' + (i === 1 ? ' class="cell-blue"' : '') + '>'
      + (i === 2 && name !== 'reports'
        ? '<span class="status-label' + (['On account', 'Low stock', 'Ordered', 'Shift open'].includes(raw.rows[rowIndex][i]) ? ' pending' : '') + '">' + c + '</span>'
        : c)
      + '</td>').join('') + '</tr>').join('')
    + '</tbody></table><div class="demo-footer"><span>' + v.footer + '</span><strong>' + v.total + '</strong></div></div>';
}

document.querySelectorAll('[role=tab]').forEach((tab, index, all) => {
  tab.addEventListener('click', () => selectView(tab.dataset.view));
  tab.addEventListener('keydown', e => {
    let next;
    if (e.key === 'ArrowRight') next = (index + 1) % all.length;
    else if (e.key === 'ArrowLeft') next = (index + all.length - 1) % all.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = all.length - 1;
    else return;
    e.preventDefault();
    selectView(all[next].dataset.view);
    all[next].focus();
  });
});
selectView('pos');

// --- 7. Offline Section Interactive Reconnect Toggle ---------------------------------
const syncVisual = document.querySelector('.sync-visual');
const syncBadge = document.getElementById('sync-toggle-btn');
const syncSavedLabel = document.getElementById('sync-saved-label');
if (syncVisual && syncBadge) {
  syncBadge.addEventListener('click', () => {
    const online = syncVisual.classList.toggle('is-online');
    syncBadge.classList.toggle('is-synced', online);
    syncBadge.textContent = online ? t('Back in sync') : t('Offline');
    if (syncSavedLabel) {
      syncSavedLabel.textContent = online ? t('Receipts are sent with their original timestamps') : t('Saved on this device');
    }
  });
}

// --- 8. 12-Module Feature Directory Filter -------------------------------------------
const featureButtons = document.querySelectorAll('[data-feature-filter]');
const featureCards = document.querySelectorAll('.feature-group[data-cat]');
function filterFeatures(cat) {
  featureButtons.forEach(b => b.classList.toggle('active', b.dataset.featureFilter === cat));
  featureCards.forEach(card => {
    card.hidden = cat !== 'all' && card.dataset.cat !== cat;
  });
}
featureButtons.forEach(btn => {
  btn.addEventListener('click', () => filterFeatures(btn.dataset.featureFilter));
});
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#feature-')) {
    filterFeatures('all');
    const target = document.querySelector(location.hash);
    if (target) {
      const det = target.querySelector('details');
      if (det) det.open = true;
    }
  }
});

// --- 9. Interactive Pricing Mode & Register Calculator (Hawk Style) ------------------
const PLANS = {
  start: { name: 'Start', inc: 1, licUpfront: 1500, licMonth: 100, once: 5000 },
  business: { name: 'Business', inc: 3, licUpfront: 3000, licMonth: 200, once: 10000 },
  pro: { name: 'Pro', inc: 5, licUpfront: 6000, licMonth: 400, once: 20000 }
};
let payMode = 'all'; // 'all' | 'monthly' | 'once'
const regSlider = document.getElementById('calc-registers');
const regCountOut = document.getElementById('calc-registers-val');

function updatePricingCalculator() {
  const regs = regSlider ? Number(regSlider.value) : 1;
  if (regCountOut) regCountOut.textContent = String(regs);

  Object.entries(PLANS).forEach(([key, cfg]) => {
    const extra = Math.max(0, regs - cfg.inc);
    const monthFee = cfg.licMonth + extra * 75;
    const onceTotal = cfg.once + extra * 1000;

    const upEl = document.querySelector('[data-price-upfront="' + key + '"]');
    const moEl = document.querySelector('[data-price-month="' + key + '"]');
    const onEl = document.querySelector('[data-price-once="' + key + '"]');
    const exTags = document.querySelectorAll('[data-price-extra="' + key + '"]');

    if (upEl) upEl.textContent = fmtInt(cfg.licUpfront);
    if (moEl) moEl.textContent = fmtInt(monthFee);
    if (onEl) onEl.textContent = fmtInt(onceTotal);
    exTags.forEach(tag => {
      tag.textContent = extra > 0 ? format('+{n} extra reg.', { n: extra }) : '';
    });
  });

  document.querySelectorAll('[data-pay-box]').forEach(box => {
    const kind = box.dataset.payBox;
    if (payMode === 'all') {
      box.classList.remove('is-highlighted', 'is-dimmed');
    } else {
      box.classList.toggle('is-highlighted', kind === payMode);
      box.classList.toggle('is-dimmed', kind !== payMode);
    }
  });
}

document.querySelectorAll('[data-mode-select]').forEach(btn => {
  btn.addEventListener('click', () => {
    payMode = btn.dataset.modeSelect;
    document.querySelectorAll('[data-mode-select]').forEach(b => b.classList.toggle('active', b === btn));
    updatePricingCalculator();
  });
});

if (regSlider) {
  regSlider.addEventListener('input', updatePricingCalculator);
}
updatePricingCalculator();

document.querySelectorAll('[data-select-plan]').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.selectPlan;
    const cfg = PLANS[key];
    const noteEl = document.getElementById('demo-note');
    if (cfg && noteEl) {
      const regs = regSlider ? Number(regSlider.value) : cfg.inc;
      const modeLabel = payMode === 'once' ? t('One-time purchase') : t('License + monthly');
      noteEl.value = format('Plan: {plan} · Registers: {regs} · {mode}', {
        plan: t(cfg.name),
        regs,
        mode: modeLabel
      });
    }
  });
});

// --- 10. Mobile Navigation & Active Section Spy --------------------------------------
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
function closeMenu() {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', t('Open navigation'));
  nav.classList.remove('open');
}
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', t(open ? 'Close navigation' : 'Open navigation'));
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) closeMenu(); });
  matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scroll Reveal & Active Nav Observer
if ('IntersectionObserver' in window) {
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  const navLinks = Array.from(document.querySelectorAll('#navigation > a[href^="#"]'));
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  ['workspace', 'platforms', 'pricing', 'faq', 'download', 'demo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) secObs.observe(el);
  });
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
}

// --- 11. Command Palette (⌘K / Ctrl+K — Linear & Attio signature) --------------------
const cmdBackdrop = document.getElementById('cmd-backdrop');
const cmdInput = document.getElementById('cmd-input');
const cmdList = document.getElementById('cmd-list');
const cmdOpenBtn = document.getElementById('cmd-trigger');

const COMMANDS = [
  { label: 'Get a demo', meta: '#demo', icon: 'spark', run: () => { location.hash = '#demo'; document.getElementById('demo-name')?.focus(); } },
  { label: 'Download Cashier for Windows', meta: '.exe · x64', icon: 'monitor', run: () => { location.hash = '#download-windows'; } },
  { label: 'Download Cashier for Android', meta: '.apk · arm64', icon: 'phone', run: () => { location.hash = '#download-android'; } },
  { label: 'Open Web version', meta: 'Browser', icon: 'globe', run: () => { window.open(WEB_APP_URL, '_blank', 'noopener'); } },
  { label: 'Explore Connected Workspace', meta: '5 modules', icon: 'box', run: () => { location.hash = '#workspace'; } },
  { label: 'Pricing & Register Calculator', meta: 'TJS', icon: 'wallet', run: () => { location.hash = '#pricing'; } },
  { label: 'Read the user guide', meta: 'Docs', icon: 'search', run: () => { location.href = isRussian ? '../guide/' : './guide/'; } },
  { label: 'AI connector', meta: 'MCP', icon: 'spark', run: () => { window.open(isRussian ? '../guide/ai-connector/' : './guide/ai-connector/', '_blank', 'noopener'); } },
  { label: 'Switch theme (Dark / Light)', meta: 'UI', icon: 'refresh', run: () => { applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'); } },
  { label: isRussian ? 'Switch to English' : 'Переключить на русский', meta: isRussian ? 'EN' : 'RU', icon: 'globe', run: () => { location.href = isRussian ? '../' : './ru/'; } }
];

let cmdFiltered = COMMANDS;
let cmdIndex = 0;

function renderCommands() {
  if (!cmdList) return;
  const q = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
  cmdFiltered = COMMANDS.filter(c => t(c.label).toLowerCase().includes(q) || c.meta.toLowerCase().includes(q));
  if (cmdIndex >= cmdFiltered.length) cmdIndex = 0;
  cmdList.innerHTML = cmdFiltered.map((c, i) => (
    '<li><button type="button" class="cmd-item' + (i === cmdIndex ? ' is-selected' : '') + '" data-cmd-idx="' + i + '">'
    + '<span class="cmd-item-left">' + icon(c.icon) + '<span>' + t(c.label) + '</span></span>'
    + '<small>' + c.meta + '</small>'
    + '</button></li>'
  )).join('');
}

function openCmd() {
  if (!cmdBackdrop) return;
  cmdBackdrop.hidden = false;
  if (cmdInput) {
    cmdInput.value = '';
    cmdIndex = 0;
    renderCommands();
    cmdInput.focus();
  }
}

function closeCmd() {
  if (cmdBackdrop) cmdBackdrop.hidden = true;
}

if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmd);
if (cmdBackdrop) {
  cmdBackdrop.addEventListener('click', e => { if (e.target === cmdBackdrop) closeCmd(); });
}
if (cmdInput) {
  cmdInput.addEventListener('input', () => { cmdIndex = 0; renderCommands(); });
  cmdInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); cmdIndex = (cmdIndex + 1) % Math.max(1, cmdFiltered.length); renderCommands(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cmdIndex = (cmdIndex + cmdFiltered.length - 1) % Math.max(1, cmdFiltered.length); renderCommands(); }
    else if (e.key === 'Enter' && cmdFiltered[cmdIndex]) { e.preventDefault(); const fn = cmdFiltered[cmdIndex].run; closeCmd(); fn(); }
  });
}
if (cmdList) {
  cmdList.addEventListener('click', e => {
    const btn = e.target.closest('[data-cmd-idx]');
    if (!btn) return;
    const item = cmdFiltered[Number(btn.dataset.cmdIdx)];
    closeCmd();
    if (item) item.run();
  });
}
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdBackdrop && !cmdBackdrop.hidden) closeCmd();
    else openCmd();
  } else if (e.key === 'Escape' && cmdBackdrop && !cmdBackdrop.hidden) {
    closeCmd();
  }
});

// --- 12. Downloads: resolve newest installer & APK through GitHub API ----------------
const ASSET_PATTERNS = { windows: /_x64-setup\.exe$/i, android: /-arm64\.apk$/i };
function applyRelease(release) {
  const version = String(release.tag_name || '').replace(/^v/i, '');
  Object.entries(ASSET_PATTERNS).forEach(([key, pattern]) => {
    const asset = (release.assets || []).find(a => pattern.test(a.name || ''));
    const meta = document.querySelector('[data-meta="' + key + '"]');
    document.querySelectorAll('[data-asset="' + key + '"]').forEach(link => {
      if (asset && /^https:\/\/github\.com\/alisherrik\/Sellary\/releases\/download\//.test(asset.browser_download_url)) {
        link.href = asset.browser_download_url;
      }
    });
    if (!meta) return;
    if (asset) {
      const size = (asset.size / 1048576).toFixed(1).replace('.', isRussian ? ',' : '.');
      meta.textContent = format('Version {version} · {size} MB', { version, size });
    } else {
      meta.textContent = t('The file is not in the latest release yet. The button opens the releases page.');
    }
  });
}

async function loadRelease() {
  const key = 'sellary-release';
  try {
    const cached = JSON.parse(localStorage.getItem(key) || 'null');
    if (cached && Date.now() - cached.at < 3 * 60 * 60 * 1000) return applyRelease(cached.release);
  } catch (e) { /* storage unavailable */ }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(RELEASE_API, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal });
    if (!response.ok) return;
    const data = await response.json();
    const release = {
      tag_name: data.tag_name,
      assets: (data.assets || []).map(a => ({ name: a.name, size: a.size, browser_download_url: a.browser_download_url }))
    };
    try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), release })); } catch (e) { /* ignore */ }
    applyRelease(release);
  } catch (e) {
    // Offline, blocked or rate-limited: links keep pointing at the releases page.
  } finally {
    clearTimeout(timer);
  }
}
if (document.querySelector('[data-release]')) loadRelease();
if (/Android/i.test(navigator.userAgent)) document.documentElement.classList.add('is-android');

// --- 13. Demo request: compose message for configured contact ------------------------
const enc = encodeURIComponent;
function contactLinks(message) {
  const links = [];
  const tg = String(DEMO_CONTACT.telegram || '').replace(/^@/, '').trim();
  const wa = String(DEMO_CONTACT.whatsapp || '').replace(/\D/g, '');
  const mail = String(DEMO_CONTACT.email || '').trim();
  if (tg) links.push({ label: 'Telegram', href: 'https://t.me/' + enc(tg) + (message ? '?text=' + enc(message) : '') });
  if (wa) links.push({ label: 'WhatsApp', href: 'https://wa.me/' + wa + (message ? '?text=' + enc(message) : '') });
  if (mail) links.push({ label: t('E-mail'), href: 'mailto:' + mail + (message ? '?subject=' + enc(t('Sellary demo request')) + '&body=' + enc(message) : '') });
  return links;
}
const linkHtml = (link, cls) => '<a class="' + cls + '" href="' + link.href.replace(/"/g, '&quot;') + '" target="_blank" rel="noopener noreferrer">' + link.label + '</a>';
const escapeHtml = text => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const directLinks = contactLinks('');
if (directLinks.length) {
  const directLinksEl = document.getElementById('demo-direct-links');
  const directWrapEl = document.getElementById('demo-direct');
  if (directLinksEl) directLinksEl.innerHTML = directLinks.map(l => linkHtml(l, 'text-link')).join(' · ');
  if (directWrapEl) directWrapEl.hidden = false;
}

const demoForm = document.getElementById('demo-form');
function fieldError(input, message) {
  const error = document.getElementById(input.id + '-error');
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (message && error) input.setAttribute('aria-describedby', error.id);
  else input.removeAttribute('aria-describedby');
  if (error) error.textContent = message || '';
  return !message;
}

if (demoForm) {
  demoForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = demoForm.elements.name;
    const phone = demoForm.elements.phone;
    const digits = phone.value.replace(/\D/g, '').length;
    const okName = fieldError(name, name.value.trim() ? '' : t('Please enter your name.'));
    const okPhone = fieldError(phone, /^[\d\s()+-]+$/.test(phone.value.trim()) && digits >= 7 ? '' : t('Please enter a phone number with at least 7 digits.'));
    if (!okName || !okPhone) { (okName ? phone : name).focus(); return; }
    const note = demoForm.elements.note.value.trim();
    const message = [
      t('Hello! I would like a Sellary demo.'),
      t('Name') + ': ' + name.value.trim(),
      t('Type of business') + ': ' + demoForm.elements.shop.value,
      t('Phone') + ': ' + phone.value.trim()
    ].concat(note ? [t('Comment') + ': ' + note] : []).join('\n');
    const links = contactLinks(message);
    const result = document.getElementById('demo-result');
    if (!result) return;
    result.innerHTML = '<strong>' + t('Your message is ready.') + '</strong>'
      + (links.length
        ? '<p>' + t('Send it in one tap:') + '</p><div class="demo-channels">' + links.map(l => linkHtml(l, 'button primary')).join('') + '</div>'
        : '<p>' + t('Copy the text and send it to us.') + '</p>')
      + '<pre class="demo-message">' + escapeHtml(message) + '</pre>'
      + '<button type="button" class="button secondary demo-copy-btn">' + icon('copy') + '<span>' + t('Copy the text') + '</span></button>';
    result.hidden = false;
    result.focus();
    result.querySelector('.demo-copy-btn').addEventListener('click', async e => {
      const label = e.currentTarget.querySelector('span');
      try {
        await navigator.clipboard.writeText(message);
        label.textContent = t('Copied');
      } catch (err) {
        const range = document.createRange();
        range.selectNodeContents(result.querySelector('pre'));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        label.textContent = t('Select and copy');
      }
    });
  });
}
