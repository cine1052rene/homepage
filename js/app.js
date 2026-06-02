// ── 공통 네비게이션 렌더링 ────────────────────────────────
function renderNav() {
  const user = Auth.getCurrentUser();
  const cartCount = Store.getCartCount();
  const cartBadge = cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : '';

  let rightLinks = '';
  if (!user) {
    rightLinks = `
      <a href="auth.html" data-i18n="nav.login"></a>
      <a href="auth.html?tab=register" class="nav-btn" data-i18n="nav.register"></a>`;
  } else {
    if (user.role === 'admin') {
      rightLinks += `<a href="admin.html" data-i18n="nav.admin"></a>`;
    } else if (user.role === 'seller') {
      rightLinks += `<a href="seller.html" data-i18n="nav.dashboard"></a>`;
    }
    rightLinks += `
      <span class="nav-user">👤 ${user.name}</span>
      <a href="#" onclick="Auth.logout()" data-i18n="nav.logout"></a>`;
  }

  document.getElementById('navbar').innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">🌿 Handly</a>
      <div class="nav-links">
        <a href="index.html" data-i18n="nav.home"></a>
        <a href="products.html" data-i18n="nav.shop"></a>
        <a href="calendar.html" style="display:flex;align-items:center;gap:4px">🌙 Moon</a>
        <a href="cart.html" class="nav-cart">
          <span data-i18n="nav.cart"></span>${cartBadge}
        </a>
        ${rightLinks}
        <button id="langBtn" onclick="toggleLang()" class="lang-btn">${t('lang.toggle')}</button>
      </div>
      <button class="nav-toggle" onclick="toggleMobileNav()">☰</button>
    </div>
    <div class="nav-mobile" id="navMobile" style="display:none">
      <a href="index.html" data-i18n="nav.home"></a>
      <a href="products.html" data-i18n="nav.shop"></a>
      <a href="cart.html" data-i18n="nav.cart"></a>
      ${user ? `<a href="#" onclick="Auth.logout()" data-i18n="nav.logout"></a>` : `<a href="auth.html" data-i18n="nav.login"></a>`}
    </div>`;
  applyI18n();
}

function toggleMobileNav() {
  const m = document.getElementById('navMobile');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
}

// ── 공통 푸터 렌더링 ─────────────────────────────────────
function renderFooter() {
  const el = document.getElementById('footer');
  if (!el) return;
  el.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="footer-logo">🌿 Handly</div>
        <p data-i18n="footer.copy"></p>
      </div>
      <div class="footer-links">
        <a href="products.html" data-i18n="nav.shop"></a>
        <a href="auth.html?tab=register&role=seller" data-i18n="hero.cta_sell"></a>
        <a href="cart.html" data-i18n="nav.cart"></a>
      </div>
    </div>`;
  applyI18n();
}

// ── 상품 카드 HTML 생성 ──────────────────────────────────
function productCard(p, opts = {}) {
  const seller = Store.getUserById(p.sellerId);
  const sellerName = seller ? seller.name : '';
  return `
    <div class="product-card" onclick="location.href='product-detail.html?id=${p.id}'">
      <div class="card-img-wrap">
        <img src="${p.image}" alt="${productTitle(p)}" loading="lazy" onerror="this.src='https://picsum.photos/seed/fallback/500/500'">
        ${opts.deletable ? `<button class="card-del-btn" onclick="event.stopPropagation();deleteProduct('${p.id}')">✕</button>` : ''}
      </div>
      <div class="card-body">
        <p class="card-seller">${sellerName}</p>
        <h3 class="card-title">${productTitle(p)}</h3>
        <div class="card-footer">
          <span class="card-price">${Store.formatPrice(p.price)}</span>
          <button class="card-cart-btn" onclick="event.stopPropagation();addToCartAction('${p.id}')" data-i18n="products.add_cart"></button>
        </div>
      </div>
    </div>`;
}

function addToCartAction(id) {
  Store.addToCart(id);
  showToast(t('msg.added_cart'));
  renderNav();
}

// ── 토스트 메시지 ─────────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'toast show';
  setTimeout(() => toast.className = 'toast', 2200);
}

// ── 페이지 공통 초기화 ────────────────────────────────────
function initPage() {
  renderNav();
  renderFooter();
  applyI18n();
}

// i18n 변경 시 nav·footer 재렌더
function onLangChange() { initPage(); }
