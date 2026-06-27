// Napoleon Signature — Core

const CONFIG = {
  storeName:    'Napoleon Signature',
  tagline:      'Elegance Redefined',
  whatsappNumber: '+2347076913208',
  currency:     '₦',
  adminPasscode:'1234',
  deliveryFee:  5000,
  freeThreshold:100000
};

const NIGERIAN_STATES = [
  'Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno',
  'Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT (Abuja)','Gombe',
  'Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos',
  'Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto',
  'Taraba','Yobe','Zamfara'
];

// ── Storage ───────────────────────────────────────────────────────────────────
const NS = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k,v) => localStorage.setItem(k, JSON.stringify(v)),

  products:   () => NS.get('ns_p') || [],
  setProducts:(p) => NS.set('ns_p', p),

  categories: () => NS.get('ns_c') || [],
  setCategories:(c) => NS.set('ns_c', c),

  cart:       () => NS.get('ns_cart') || [],
  setCart:    (c) => NS.set('ns_cart', c),

  settings:   () => ({ ...CONFIG, ...NS.get('ns_cfg') }),
  setSettings:(s) => NS.set('ns_cfg', s),

  init() {
    // Always seed if no products stored
    if (!NS.get('ns_c')) NS.setCategories(DEFAULT_CATEGORIES);
    if (!NS.get('ns_p')) NS.setProducts(DEFAULT_PRODUCTS);
  }
};

// ── Cart ──────────────────────────────────────────────────────────────────────
const Cart = {
  get:   () => NS.cart(),
  count: () => NS.cart().reduce((n,i) => n + i.qty, 0),
  total: () => NS.cart().reduce((n,i) => n + i.price * i.qty, 0),

  add(prod, size, qty = 1) {
    const cart = Cart.get();
    const hit  = cart.find(i => i.id === prod.id && i.size === size);
    if (hit) hit.qty += qty;
    else cart.push({ id:prod.id, title:prod.title, price:prod.price,
                     image:prod.image, category:prod.category, size, qty });
    NS.setCart(cart);
    Cart.badge();
  },

  remove(id, size) {
    NS.setCart(Cart.get().filter(i => !(i.id===id && i.size===size)));
    Cart.badge();
  },

  update(id, size, qty) {
    if (qty <= 0) { Cart.remove(id, size); return; }
    const cart = Cart.get();
    const hit  = cart.find(i => i.id===id && i.size===size);
    if (hit) hit.qty = qty;
    NS.setCart(cart);
    Cart.badge();
  },

  clear() { NS.setCart([]); Cart.badge(); },

  badge() {
    const n = Cart.count();
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = n;
      el.style.display = n > 0 ? 'flex' : 'none';
    });
  }
};

// ── WhatsApp ──────────────────────────────────────────────────────────────────
function buildWhatsApp(customer, items) {
  const s   = NS.settings();
  const cur = CONFIG.currency;
  const sub = items.reduce((n,i) => n + i.price*i.qty, 0);
  const del = sub >= CONFIG.freeThreshold ? 0 : CONFIG.deliveryFee;
  let m  = `*${s.storeName} — New Order* 👔\n`;
  m += `━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  m += `*Name:* ${customer.name}\n`;
  m += `*Call:* ${customer.phone}\n`;
  m += `*State:* ${customer.state}\n`;
  m += `*City:* ${customer.city}\n`;
  m += `*Bus Stop:* ${customer.busStop}\n`;
  m += `*Address:* ${customer.address}\n`;
  if (customer.notes) m += `*Notes:* ${customer.notes}\n`;
  m += `━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  m += `*Order:*\n`;
  items.forEach((i,n) => {
    m += `${n+1}. ${i.title} (${i.size}) ×${i.qty} — ${cur}${i.price.toLocaleString()}\n`;
  });
  m += `━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  m += `*Subtotal:* ${cur}${sub.toLocaleString()}\n`;
  m += `*Delivery:* ${del===0 ? 'FREE 🎉' : cur+del.toLocaleString()}\n`;
  m += `*TOTAL:* ${cur}${(sub+del).toLocaleString()}\n`;
  m += `━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  m += `Please confirm & share payment details. Thank you! 🙏`;
  return m;
}

function sendToWhatsApp(customer, items) {
  const num = (NS.settings().whatsappNumber || CONFIG.whatsappNumber).replace(/\D/g,'');
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(buildWhatsApp(customer,items))}`, '_blank');
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n) { return CONFIG.currency + Number(n).toLocaleString(); }
function uid()  { return 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2,6); }

function toast(msg, type='success') {
  document.getElementById('ns-toast')?.remove();
  const el = document.createElement('div');
  el.id = 'ns-toast';
  el.style.cssText = `position:fixed;bottom:24px;right:24px;z-index:9999;padding:12px 20px;
    border-radius:12px;font-size:0.875rem;font-weight:600;box-shadow:0 8px 30px rgba(0,0,0,0.2);
    animation:fadeUp 0.3s ease;font-family:Inter,sans-serif;
    background:${type==='success'?'var(--gold-btn)':'#dc2626'};color:#fff;`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// ── Theme ─────────────────────────────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem('ns_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeBtn(saved);
}

function toggleTheme() {
  const cur  = document.documentElement.getAttribute('data-theme') || 'light';
  const next = cur === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('ns_theme', next);
  updateThemeBtn(next);
}

function updateThemeBtn(theme) {
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.title       = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}

// ── Auth helpers ──────────────────────────────────────────────────────────────
function adminAuthed()  { return !!sessionStorage.getItem('ns_admin'); }
function adminLogout()  { sessionStorage.removeItem('ns_admin'); location.href='login.html'; }
function requireAdmin() { if (!adminAuthed()) { location.href='login.html'; } }
