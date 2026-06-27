// Napoleon Signature — Storefront

let _products   = [];
let _categories = [];
let _activecat  = 'all';
let _search     = '';
let _modal_prod = null;

function initStore() {
  NS.init();
  _products   = NS.products();
  _categories = NS.categories();

  buildSidebar();
  renderGrid();
  Cart.badge();

  document.getElementById('search-input')?.addEventListener('input', e => {
    _search = e.target.value.toLowerCase().trim();
    renderGrid();
  });

  document.getElementById('product-modal')?.addEventListener('click', e => {
    if (e.target.id === 'product-modal') closeModal();
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function buildSidebar() {
  const sb = document.getElementById('cat-sidebar-list');
  if (!sb) return;

  const allCount = _products.length;

  let html = `<div class="cat-item active" data-cat="all" onclick="filterCat(this)">
    <span class="cat-icon">✦</span>
    <span>All Products</span>
    <span class="cat-count">${allCount}</span>
  </div>
  <div class="divider" style="margin:8px 0"></div>`;

  _categories.forEach(cat => {
    const cnt = _products.filter(p => p.category === cat.name).length;
    html += `<div class="cat-item" data-cat="${cat.name}" onclick="filterCat(this)">
      <span class="cat-icon">${cat.icon}</span>
      <span>${cat.name}</span>
      <span class="cat-count">${cnt}</span>
    </div>`;
  });

  sb.innerHTML = html;
}

function filterCat(el) {
  document.querySelectorAll('.cat-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  _activecat = el.dataset.cat;

  // Update heading
  const heading = document.getElementById('grid-heading');
  if (heading) heading.textContent = _activecat === 'all' ? 'All Products' : _activecat;

  renderGrid();

  // Close mobile sidebar
  document.getElementById('cat-sidebar')?.classList.remove('open');
}

// ── Product Grid ──────────────────────────────────────────────────────────────
function getFiltered() {
  return _products.filter(p => {
    const catOk = _activecat === 'all' || p.category === _activecat;
    const srchOk = !_search ||
      p.title.toLowerCase().includes(_search) ||
      p.category.toLowerCase().includes(_search) ||
      (p.description||'').toLowerCase().includes(_search);
    return catOk && srchOk;
  });
}

function renderGrid() {
  const grid = document.getElementById('product-grid');
  const info = document.getElementById('product-count');
  if (!grid) return;

  const list = getFiltered();
  if (info) info.textContent = `${list.length} item${list.length!==1?'s':''}`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">🔍</div>
      <p style="font-size:1.05rem;font-weight:600;margin-bottom:6px">Nothing found</p>
      <p style="font-size:0.85rem">Try a different search or category</p>
    </div>`;
    return;
  }

  grid.innerHTML = '';
  list.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card fade-up';
    card.style.animationDelay = `${Math.min(i, 12) * 45}ms`;

    const badgeCls = {Bestseller:'badge-gold',New:'badge-green',Trending:'badge-blue',Premium:'badge-gold',Limited:'badge-red'}[p.badge] || 'badge-gold';

    card.innerHTML = `
      <div class="product-img-wrap" onclick="openModal('${p.id}')">
        <img src="${p.image}"
             alt="${p.title}"
             loading="lazy"
             onerror="this.src='https://picsum.photos/seed/${p.id}/480/620'">
        ${p.badge ? `<span class="product-badge ${badgeCls}">${p.badge}</span>` : ''}
        <button class="quick-view-btn" onclick="event.stopPropagation();openModal('${p.id}')">Quick View</button>
      </div>
      <div class="product-body">
        <p class="product-cat">${p.category}</p>
        <h3 class="product-name">${p.title}</h3>
        <div class="product-sizes">
          ${(p.sizes||[]).slice(0,4).map(s=>`<span class="size-chip">${s}</span>`).join('')}
          ${(p.sizes||[]).length>4?`<span class="size-chip">+${p.sizes.length-4}</span>`:''}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <span class="product-price">${fmt(p.price)}</span>
          <button onclick="quickAdd('${p.id}')"
            style="background:var(--gold-btn);color:#fff;border:none;padding:8px 14px;border-radius:8px;font-size:0.78rem;font-weight:700;cursor:pointer;transition:all 0.2s;font-family:Inter,sans-serif"
            onmouseover="this.style.filter='brightness(1.1)'"
            onmouseout="this.style.filter=''">
            + Add
          </button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

// ── Sort ──────────────────────────────────────────────────────────────────────
function sortProducts(val) {
  NS.init();
  _products = NS.products();
  if (val==='price-asc')  _products = [..._products].sort((a,b)=>a.price-b.price);
  if (val==='price-desc') _products = [..._products].sort((a,b)=>b.price-a.price);
  if (val==='name-asc')   _products = [..._products].sort((a,b)=>a.title.localeCompare(b.title));
  renderGrid();
}

// ── Quick Add ─────────────────────────────────────────────────────────────────
function quickAdd(id) {
  const p = _products.find(x=>x.id===id);
  if (!p) return;
  if (!p.sizes || p.sizes.length <= 1) {
    Cart.add(p, p.sizes?.[0] || 'One Size');
    toast(`${p.title} added to cart!`);
  } else {
    openModal(id);
  }
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function openModal(id) {
  const p = _products.find(x=>x.id===id);
  if (!p) return;
  _modal_prod = p;

  const overlay = document.getElementById('product-modal');
  const body    = document.getElementById('modal-body');
  if (!overlay||!body) return;

  const mobile  = window.innerWidth < 680;
  const badgeCls = {Bestseller:'badge-gold',New:'badge-green',Trending:'badge-blue',Premium:'badge-gold',Limited:'badge-red'}[p.badge]||'badge-gold';

  if (mobile) {
    // ── MOBILE: single column, scrollable sheet ──────────────────
    body.innerHTML = `
      <div style="background:var(--bg-card);border-radius:20px 20px 0 0;overflow:hidden">

        <!-- Close bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--bg-card);z-index:10">
          <div>
            <p style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted)">${p.category}</p>
            <p style="font-size:0.95rem;font-weight:700;color:var(--text);line-height:1.2">${p.title}</p>
          </div>
          <button onclick="closeModal()"
            style="width:32px;height:32px;border-radius:50%;background:var(--bg);border:1.5px solid var(--border);
                   cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--text-muted)">✕</button>
        </div>

        <!-- Image — compact on mobile -->
        <div style="position:relative;height:240px;overflow:hidden">
          <img src="${p.image}" alt="${p.title}"
               style="width:100%;height:100%;object-fit:cover;display:block"
               onerror="this.src='https://picsum.photos/seed/${p.id}/480/300'">
          ${p.badge?`<span class="product-badge ${badgeCls}" style="top:12px;left:12px">${p.badge}</span>`:''}
        </div>

        <!-- Details -->
        <div style="padding:20px 18px 28px;display:flex;flex-direction:column;gap:16px">

          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">
            <h2 style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;color:var(--text);line-height:1.2">${p.title}</h2>
            <span style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;font-weight:700;color:var(--gold);white-space:nowrap">${fmt(p.price)}</span>
          </div>

          <p style="font-size:0.875rem;color:var(--text-muted);line-height:1.8">${p.description||''}</p>

          <div>
            <p style="font-size:0.68rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:10px">Select Size</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px" id="modal-sizes">
              ${(p.sizes||[]).map((s,i)=>`<button class="size-chip ${i===0?'selected':''}" onclick="selectSize('${s}',this)">${s}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:10px">
            <div class="qty-control">
              <button class="qty-btn" onclick="modalQty(-1)">−</button>
              <span class="qty-val" id="modal-qty">1</span>
              <button class="qty-btn" onclick="modalQty(1)">+</button>
            </div>
            <button class="btn-gold" style="flex:1;justify-content:center;padding:12px" onclick="addModalToCart('${p.id}')">
              Add to Cart
            </button>
          </div>

          <a href="cart.html" class="btn-outline" style="text-align:center;padding:12px">View Cart →</a>
        </div>
      </div>`;

  } else {
    // ── DESKTOP: side by side, details scroll independently ───────
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:380px 1fr;max-height:88vh;border-radius:20px;overflow:hidden">

        <!-- Image side — fixed width, full height -->
        <div style="position:relative;overflow:hidden;background:#111">
          <img src="${p.image}" alt="${p.title}"
               style="width:100%;height:100%;object-fit:cover;display:block;min-height:460px"
               onerror="this.src='https://picsum.photos/seed/${p.id}/380/500'">
          ${p.badge?`<span class="product-badge ${badgeCls}" style="top:16px;left:16px">${p.badge}</span>`:''}
        </div>

        <!-- Details side — independently scrollable -->
        <div style="overflow-y:auto;background:var(--bg-card);display:flex;flex-direction:column">

          <!-- Sticky header inside panel -->
          <div style="position:sticky;top:0;background:var(--bg-card);padding:20px 28px 16px;border-bottom:1px solid var(--border);z-index:5;display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
            <div>
              <p style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--text-muted);margin-bottom:4px">${p.category}</p>
              <h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;font-weight:600;color:var(--text);line-height:1.2">${p.title}</h2>
            </div>
            <button onclick="closeModal()"
              style="width:34px;height:34px;border-radius:50%;background:var(--bg);border:1.5px solid var(--border);
                     cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--text-muted)">✕</button>
          </div>

          <!-- Scrollable body -->
          <div style="padding:24px 28px 32px;display:flex;flex-direction:column;gap:20px;flex:1">

            <!-- Price -->
            <p style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:var(--gold)">${fmt(p.price)}</p>

            <!-- Description -->
            <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.85">${p.description||''}</p>

            <!-- Sizes -->
            <div>
              <p style="font-size:0.68rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:12px">Select Size</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px" id="modal-sizes">
                ${(p.sizes||[]).map((s,i)=>`<button class="size-chip ${i===0?'selected':''}" onclick="selectSize('${s}',this)">${s}</button>`).join('')}
              </div>
            </div>

            <!-- Quantity -->
            <div>
              <p style="font-size:0.68rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:12px">Quantity</p>
              <div class="qty-control">
                <button class="qty-btn" onclick="modalQty(-1)">−</button>
                <span class="qty-val" id="modal-qty">1</span>
                <button class="qty-btn" onclick="modalQty(1)">+</button>
              </div>
            </div>

            <!-- CTAs -->
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:auto;padding-top:8px">
              <button class="btn-gold" style="width:100%;padding:14px;font-size:0.95rem;justify-content:center" onclick="addModalToCart('${p.id}')">
                Add to Cart
              </button>
              <a href="cart.html" class="btn-outline" style="text-align:center;padding:12px;width:100%">View Cart →</a>
            </div>

            <!-- Trust badges -->
            <div style="display:flex;gap:16px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
              <span style="font-size:0.75rem;color:var(--text-muted);display:flex;align-items:center;gap:5px">🚚 Nationwide Delivery</span>
              <span style="font-size:0.75rem;color:var(--text-muted);display:flex;align-items:center;gap:5px">↩️ 14-day Returns</span>
              <span style="font-size:0.75rem;color:var(--text-muted);display:flex;align-items:center;gap:5px">✓ Authentic Product</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selectSize(s, btn) {
  document.querySelectorAll('#modal-sizes .size-chip').forEach(c=>c.classList.remove('selected'));
  btn.classList.add('selected');
}

function modalQty(d) {
  const el  = document.getElementById('modal-qty');
  el.textContent = Math.max(1, parseInt(el.textContent||'1') + d);
}

function addModalToCart(id) {
  const p   = _products.find(x=>x.id===id);
  const sel = document.querySelector('#modal-sizes .size-chip.selected');
  const sz  = sel ? sel.textContent : (_modal_prod?.sizes?.[0] || 'One Size');
  const qty = parseInt(document.getElementById('modal-qty')?.textContent) || 1;
  Cart.add(p, sz, qty);
  toast(`${p.title} (${sz}) ×${qty} added!`);
  closeModal();
}

function closeModal() {
  document.getElementById('product-modal')?.classList.remove('open');
  document.body.style.overflow = '';
  _modal_prod = null;
}
