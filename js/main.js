/* ============================================
   main.js — Point d'entrée de l'application
   ============================================ */

function initApp() {
  // Recharger les données depuis localStorage (modifs admin)
  menuData  = loadMenuData();
  promoItem = loadPromoData();

  renderMenu(menuData);
  startCountdown();
  applyPromoFromAdmin();  // Met à jour la section promo avec les données admin
  updateCart();
  initI18n();             // 🌍 Multilingue
  setTimeout(renderReviews, 600);

  console.log('✅ ASFOOD — Application initialisée.');
}

/**
 * Met à jour la section promo HTML avec les données
 * sauvegardées par l'admin dans localStorage.
 */
function applyPromoFromAdmin() {
  const promo = loadPromoData();

  // Masquer/afficher toute la section promo
  const section = document.getElementById('promo');
  if (section) {
    section.style.display = promo.active ? '' : 'none';
  }

  if (!promo.active) return;

  // Mettre à jour le nom
  const nameEl = document.querySelector('[data-i18n="promo.name"]');
  if (nameEl && promo.name) nameEl.textContent = promo.name;

  // Mettre à jour la description
  const descEl = document.querySelector('.promo-desc');
  if (descEl && promo.desc) descEl.textContent = promo.desc;

  // Mettre à jour le prix promo
  const priceNewEl = document.querySelector('.price-new');
  if (priceNewEl) priceNewEl.textContent = Number(promo.price).toLocaleString() + ' FCFA';

  // Mettre à jour le prix original
  const priceOldEl = document.querySelector('.price-old');
  if (priceOldEl && promo.original) {
    // Garder le texte "Au lieu de" avant le prix
    const instead = priceOldEl.querySelector('[data-i18n="promo.instead"]');
    const insteadText = instead ? instead.outerHTML : 'Au lieu de';
    priceOldEl.innerHTML = `${insteadText} ${Number(promo.original).toLocaleString()} FCFA`;
  }

  // Mettre à jour le badge réduction
  const saveEl = document.querySelector('.price-save');
  if (saveEl && promo.price && promo.original) {
    const pct = Math.round((1 - promo.price / promo.original) * 100);
    saveEl.textContent = `-${pct}%`;
  }

  // Mettre à jour le badge promo dans le coin
  const discountBadge = document.querySelector('.promo-discount-badge strong');
  if (discountBadge && promo.price && promo.original) {
    const pct = Math.round((1 - promo.price / promo.original) * 100);
    discountBadge.textContent = `-${pct}%`;
  }

  // Mettre à jour promoItem pour le panier
  promoItem.price = Number(promo.price) || 6500;
  promoItem.name  = promo.name || 'Menu Royal Africain 🦁';
}
