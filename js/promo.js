/* ============================================
   promo.js — Promo du jour & Countdown
   ============================================ */

/**
 * Ajoute le Menu Promo directement au panier
 * et ouvre le panier si fermé.
 */
function addPromoToCart() {
  addToCart('promo');
  if (!cartOpen) toggleCart();
}

/**
 * Met à jour l'affichage du compte à rebours
 * jusqu'à minuit (fin de la promo du jour).
 */
function updateCountdown() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 0);

  const diff = end - now;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const cdH = document.getElementById('cdH');
  const cdM = document.getElementById('cdM');
  const cdS = document.getElementById('cdS');

  if (cdH) cdH.textContent = String(h).padStart(2, '0');
  if (cdM) cdM.textContent = String(m).padStart(2, '0');
  if (cdS) cdS.textContent = String(s).padStart(2, '0');
}

/** Démarre le timer du countdown. */
function startCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}
