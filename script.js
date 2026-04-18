// ===== SHOPSWIFT SPORTS — UNIFIED SCRIPT =====
// Covers: Product data, Cart (sessionStorage), Home page, Catalog page, Cart page, Checkout page

// ===== PRODUCTS DATABASE =====
const products = [
    { id: 1, name: "Pro Running Shoes X9", category: "Running", price: 4999, originalPrice: 6499, rating: 4.5, reviews: 234, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge: "sale", desc: "Lightweight mesh upper with responsive cushioning for long-distance runs." },
    { id: 2, name: "Carbon Fiber Cricket Bat", category: "Cricket", price: 3499, originalPrice: null, rating: 4.8, reviews: 189, image: "data:image/jpeg;base64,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", badge: "new", desc: "Premium English willow bat with carbon fiber spine for powerful shots." },
    { id: 3, name: "FIFA Match Football", category: "Football", price: 1999, originalPrice: 2999, rating: 4.3, reviews: 312, image: "https://images.unsplash.com/photo-1614632537190-23e4146777db?w=500&q=80", badge: "sale", desc: "Official size 5 thermally bonded match ball with textured surface." },
    { id: 4, name: "Adjustable Dumbbell Set 20kg", category: "Gym", price: 5999, originalPrice: 7999, rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?w=500&q=80", badge: "sale", desc: "Space-saving adjustable dumbbells with quick-lock weight change." },
    { id: 5, name: "Yoga Mat Premium 6mm", category: "Yoga", price: 1299, originalPrice: null, rating: 4.6, reviews: 445, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80", badge: null, desc: "Non-slip TPE material with alignment lines and carry strap." },
    { id: 6, name: "Badminton Racket Pro Lite", category: "Badminton", price: 2799, originalPrice: 3499, rating: 4.4, reviews: 178, image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500&q=80", badge: "sale", desc: "Ultra-light graphite frame racket for smash shots." },
    { id: 7, name: "Swimming Goggles UV Shield", category: "Swimming", price: 899, originalPrice: null, rating: 4.2, reviews: 267, image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=500&q=80", badge: null, desc: "Anti-fog UV protection lenses with adjustable silicone strap." },
    { id: 8, name: "Gym Training Gloves", category: "Gym", price: 699, originalPrice: 999, rating: 4.1, reviews: 198, image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&q=80", badge: null, desc: "Padded palm grip gloves with wrist support for lifting." },
    { id: 9, name: "Smart Fitness Watch Sport", category: "Running", price: 3999, originalPrice: 5499, rating: 4.8, reviews: 678, image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=500&q=80", badge: "sale", desc: "GPS tracking, heart rate, SpO2, and 14-day battery life." },
    { id: 10, name: "Cricket Batting Pads Pro", category: "Cricket", price: 2199, originalPrice: 2999, rating: 4.3, reviews: 134, image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&q=80", badge: "sale", desc: "Lightweight PU foam pads with traditional cane construction." },
    { id: 11, name: "Resistance Bands Set (5-Pack)", category: "Gym", price: 799, originalPrice: null, rating: 4.6, reviews: 523, image: "https://images.unsplash.com/photo-1598266663439-2056e6900339?w=500&q=80", badge: null, desc: "Five resistance levels with door anchor and handles." },
    { id: 12, name: "Football Shin Guards", category: "Football", price: 599, originalPrice: null, rating: 4.0, reviews: 245, image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80", badge: null, desc: "EVA foam shin guards with adjustable strap protection." },
    { id: 13, name: "Tennis Racket Carbon 300", category: "Badminton", price: 4499, originalPrice: 5999, rating: 4.7, reviews: 112, image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&q=80", badge: "sale", desc: "Full carbon construction with vibration dampener." },
    { id: 14, name: "Marathon Hydration Vest", category: "Running", price: 2499, originalPrice: null, rating: 4.5, reviews: 87, image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500&q=80", badge: "new", desc: "Lightweight 5L vest with dual soft flask holders." },
    { id: 15, name: "Boxing Punching Bag 4ft", category: "Gym", price: 3499, originalPrice: null, rating: 4.4, reviews: 89, image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=500&q=80", badge: "new", desc: "Heavy-duty synthetic leather with ceiling mount kit." },
    { id: 16, name: "Cycling Helmet Aero Pro", category: "Cycling", price: 2299, originalPrice: 2999, rating: 4.5, reviews: 167, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80", badge: "sale", desc: "Aerodynamic design with MIPS protection system." },
    { id: 17, name: "Sports Water Bottle 1L", category: "Running", price: 499, originalPrice: null, rating: 4.3, reviews: 890, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80", badge: null, desc: "BPA-free insulated bottle keeps water cold 24 hours." },
    { id: 18, name: "Yoga Block Set (2-Pack)", category: "Yoga", price: 599, originalPrice: 799, rating: 4.5, reviews: 334, image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=500&q=80", badge: null, desc: "High-density EVA foam blocks for support." }
];

// ===== SESSION STORAGE CART =====
function getCart() {
    const d = sessionStorage.getItem('shopswift_cart');
    return d ? JSON.parse(d) : [];
}
function saveCart(cart) {
    sessionStorage.setItem('shopswift_cart', JSON.stringify(cart));
    updateCartBadge();
}
function addToCart(id) {
    const cart = getCart();
    const existing = cart.find(i => i.id === id);
    if (existing) { existing.qty += 1; }
    else {
        const p = products.find(x => x.id === id);
        cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, qty: 1 });
    }
    saveCart(cart);
    showToast(products.find(x => x.id === id).name + ' added to cart!');
}
function removeFromCart(id) { saveCart(getCart().filter(i => i.id !== id)); }
function updateQty(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) { item.qty = Math.max(1, item.qty + delta); saveCart(cart); }
}
function getCartTotal() {
    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal > 2000 ? 0 : (subtotal === 0 ? 0 : 99);
    const tax = Math.round(subtotal * 0.18);
    return { subtotal, shipping, tax, total: subtotal + shipping + tax, count: cart.reduce((s, i) => s + i.qty, 0) };
}
function updateCartBadge() {
    const el = document.getElementById('cartCount');
    if (el) el.textContent = getCart().reduce((s, i) => s + i.qty, 0);
}

// ===== TOAST =====
function showToast(msg) {
    const t = document.getElementById('toast'), m = document.getElementById('toastMsg');
    if (t && m) { m.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2500); }
}

// ===== PRODUCT CARD HTML =====
function productCardHTML(p, showAddBtn = true) {
    const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    let badge = '';
    if (p.badge === 'sale') badge = `<span class="p-badge p-badge-sale">-${disc}%</span>`;
    else if (p.badge === 'new') badge = `<span class="p-badge p-badge-new">New</span>`;
    const stars = renderStars(p.rating);
    return `<div class="product-card">
        <div class="product-img">${badge}<img src="${p.image}" alt="${p.name}"></div>
        <div class="product-body">
            <span class="p-cat">${p.category}</span>
            <h3>${p.name}</h3>
            <p class="p-desc">${p.desc}</p>
            <div class="p-rating">${stars}<span>(${p.reviews})</span></div>
            <div class="p-price-row">
                <span class="p-price-now">&#8377;${p.price.toLocaleString('en-IN')}</span>
                ${p.originalPrice ? `<span class="p-price-old">&#8377;${p.originalPrice.toLocaleString('en-IN')}</span>` : ''}
            </div>
            ${showAddBtn ? `<button class="btn-add" onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button>` : ''}
        </div>
    </div>`;
}
function renderStars(r) {
    let h = '';
    for (let i = 1; i <= 5; i++) { if (r >= i) h += '<i class="fas fa-star"></i>'; else if (r >= i - 0.5) h += '<i class="fas fa-star-half-alt"></i>'; else h += '<i class="far fa-star"></i>'; }
    return h;
}

// ===== HOME PAGE: Featured Products =====
function renderHomeProducts() {
    const grid = document.getElementById('homeProducts');
    if (!grid) return;
    const featured = products.filter(p => p.badge || p.rating >= 4.5).slice(0, 8);
    grid.innerHTML = featured.map(p => productCardHTML(p)).join('');
}

// ===== CATALOG PAGE =====
let activeCategories = [];
function renderCatalogPage() {
    buildCategoryFilters();
    renderFilteredProducts();
    bindCatalogEvents();
}
function buildCategoryFilters() {
    const cats = [...new Set(products.map(p => p.category))].sort();
    const el = document.getElementById('categoryFilters');
    if (!el) return;
    el.innerHTML = cats.map(c => `<label class="filter-option"><input type="checkbox" value="${c}" class="cat-filter"> ${c} <span style="margin-left:auto;font-size:0.75rem;color:var(--text-secondary);">(${products.filter(p => p.category === c).length})</span></label>`).join('');
}
function renderFilteredProducts() {
    const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 50000);
    const sortBy = document.getElementById('sortSelect')?.value || 'featured';
    let result = products.filter(p => {
        const mS = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
        const mC = activeCategories.length === 0 || activeCategories.includes(p.category);
        const mP = p.price <= maxPrice;
        return mS && mC && mP;
    });
    switch (sortBy) {
        case 'price-low': result.sort((a, b) => a.price - b.price); break;
        case 'price-high': result.sort((a, b) => b.price - a.price); break;
        case 'name-az': result.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'name-za': result.sort((a, b) => b.name.localeCompare(a.name)); break;
        case 'rating': result.sort((a, b) => b.rating - a.rating); break;
    }
    const grid = document.getElementById('productsGrid');
    const noRes = document.getElementById('noResults');
    const countEl = document.getElementById('resultCount');
    if (countEl) countEl.textContent = `Showing ${result.length} product${result.length !== 1 ? 's' : ''}`;
    if (result.length === 0) { grid.innerHTML = ''; if (noRes) noRes.style.display = 'block'; return; }
    if (noRes) noRes.style.display = 'none';
    grid.innerHTML = result.map(p => productCardHTML(p)).join('');
}
function bindCatalogEvents() {
    document.getElementById('searchInput')?.addEventListener('input', renderFilteredProducts);
    document.getElementById('priceRange')?.addEventListener('input', e => {
        const el = document.getElementById('priceValue');
        if (el) el.textContent = '\u20B9' + parseInt(e.target.value).toLocaleString('en-IN');
        renderFilteredProducts();
    });
    document.getElementById('sortSelect')?.addEventListener('change', renderFilteredProducts);
    document.getElementById('categoryFilters')?.addEventListener('change', () => {
        activeCategories = [...document.querySelectorAll('.cat-filter:checked')].map(e => e.value);
        renderFilteredProducts();
    });
    document.getElementById('clearFilters')?.addEventListener('click', () => {
        if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
        if (document.getElementById('priceRange')) { document.getElementById('priceRange').value = 50000; document.getElementById('priceValue').textContent = '\u20B950,000'; }
        if (document.getElementById('sortSelect')) document.getElementById('sortSelect').value = 'featured';
        document.querySelectorAll('.cat-filter').forEach(e => e.checked = false);
        activeCategories = [];
        renderFilteredProducts();
    });
}

// ===== CART PAGE =====
function renderCartPage() {
    const cart = getCart();
    const list = document.getElementById('cartItemsList');
    const empty = document.getElementById('emptyCart');
    const layout = document.getElementById('cartLayout');
    if (!list) return;
    if (cart.length === 0) { if (layout) layout.style.display = 'none'; if (empty) empty.style.display = 'block'; return; }
    if (layout) layout.style.display = 'grid'; if (empty) empty.style.display = 'none';
    list.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="ci-icon"><img src="${item.image || ''}" alt="${item.name}"></div>
            <div class="ci-info"><h4>${item.name}</h4><p>&#8377;${item.price.toLocaleString('en-IN')} each</p></div>
            <div class="ci-qty">
                <button class="qty-btn" onclick="updateQty(${item.id},-1);renderCartPage();">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${item.id},1);renderCartPage();">+</button>
            </div>
            <div class="ci-price">&#8377;${(item.price * item.qty).toLocaleString('en-IN')}</div>
            <button class="ci-remove" onclick="removeFromCart(${item.id});renderCartPage();showToast('Removed');"><i class="fas fa-trash"></i></button>
        </div>`).join('');
    const t = getCartTotal();
    document.getElementById('subtotal').textContent = '\u20B9' + t.subtotal.toLocaleString('en-IN');
    document.getElementById('shipping').textContent = t.shipping === 0 ? 'FREE' : '\u20B9' + t.shipping;
    document.getElementById('tax').textContent = '\u20B9' + t.tax.toLocaleString('en-IN');
    document.getElementById('total').textContent = '\u20B9' + t.total.toLocaleString('en-IN');
}

// ===== CHECKOUT PAGE: Order Review =====
function renderCheckoutOrderReview() {
    const cart = getCart();
    const el = document.getElementById('orderItems');
    if (!el) return;
    if (cart.length === 0) {
        el.innerHTML = '<p style="color:var(--text-secondary);text-align:center;padding:20px;">Cart is empty. <a href="products.html" style="color:var(--primary);">Add products first.</a></p>';
        return;
    }
    el.innerHTML = cart.map(i => `<div class="oi-item"><div class="oi-icon"><img src="${i.image || ''}" alt="${i.name}"></div><div class="oi-info">${i.name}<span>Qty: ${i.qty}</span></div><div class="oi-price">&#8377;${(i.price * i.qty).toLocaleString('en-IN')}</div></div>`).join('');
    const t = getCartTotal();
    if (document.getElementById('cSub')) document.getElementById('cSub').textContent = '\u20B9' + t.subtotal.toLocaleString('en-IN');
    if (document.getElementById('cShip')) document.getElementById('cShip').textContent = t.shipping === 0 ? 'FREE' : '\u20B9' + t.shipping;
    if (document.getElementById('cTax')) document.getElementById('cTax').textContent = '\u20B9' + t.tax.toLocaleString('en-IN');
    if (document.getElementById('cTotal')) document.getElementById('cTotal').textContent = '\u20B9' + t.total.toLocaleString('en-IN');
    if (document.getElementById('payTotal')) document.getElementById('payTotal').textContent = '\u20B9' + t.total.toLocaleString('en-IN');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => { updateCartBadge(); });
