/* ============================================
   cart.js — Gestion du panier
   ============================================ */

let cart = [];
let cartOpen = false;

/* --- Ajout au panier --- */
function addToCart(id) {
  const item = (id === 'promo')
    ? { ...promoItem }
    : menuData.find(i => i.id === id);

  if (!item) return;

  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCart();
  showNotif(`${item.emoji} ${item.name} ajouté !`);
}

/* --- Modification de quantité --- */
function changeQty(id, delta) {
  const item = cart.find(i => String(i.id) === String(id));
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => String(i.id) !== String(id));

  updateCart();
}

/* --- Suppression --- */
function removeFromCart(id) {
  cart = cart.filter(i => String(i.id) !== String(id));
  updateCart();
}

/* --- Remise à zéro --- */
function resetCart() {
  cart = [];
  updateCart();
}

/* --- Mise à jour de l'interface --- */
function updateCart() {
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = document.getElementById('cartCount');
  if (countEl) countEl.textContent = totalItems;

  const cartItemsEl = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');

  if (!cartItemsEl) return;

  if (!cart.length) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🛒</span>
        <p style="font-weight:600;margin-bottom:8px;">Panier vide</p>
        <p style="font-size:0.82rem;">Ajoutez des articles depuis le menu</p>
      </div>`;
    if (cartFooterEl) cartFooterEl.style.display = 'none';
    return;
  }

  if (cartFooterEl) cartFooterEl.style.display = 'block';

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="item-emoji-sm">${item.emoji}</span>
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-price-sm">${(item.price * item.qty).toLocaleString()} FCFA</div>
      </div>
      <div class="item-qty">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
      </div>
      <button class="remove-item" onclick="removeFromCart('${item.id}')">🗑</button>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const subtotalEl  = document.getElementById('subtotal');
  const totalPriceEl = document.getElementById('totalPrice');
  const modalTotalEl = document.getElementById('modalTotal');

  if (subtotalEl)   subtotalEl.textContent   = subtotal.toLocaleString() + ' FCFA';
  if (totalPriceEl) totalPriceEl.textContent = (subtotal + 500).toLocaleString() + ' FCFA';
  if (modalTotalEl) modalTotalEl.textContent = (subtotal + 500).toLocaleString() + ' FCFA';
}

/* --- Ouverture / fermeture du panier --- */
function toggleCart() {
  cartOpen = !cartOpen;
  const sidebar  = document.getElementById('cartSidebar');
  const overlay  = document.getElementById('cartOverlay');
  if (sidebar) sidebar.classList.toggle('open', cartOpen);
  if (overlay) overlay.classList.toggle('open', cartOpen);
}
