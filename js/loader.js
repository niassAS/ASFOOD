/* ============================================
   loader.js — Chargement des partials HTML
   ============================================ */

/**
 * Charge un fichier HTML partiel et l'injecte
 * dans l'élément cible identifié par son id.
 */
async function loadPartial(placeholderId, filePath) {
  try {
    const res = await fetch(filePath);
    if (!res.ok) throw new Error(`Impossible de charger ${filePath}`);
    const html = await res.text();
    document.getElementById(placeholderId).innerHTML = html;
  } catch (err) {
    console.error(`[loader] ${err.message}`);
  }
}

/**
 * Charge toutes les sections dans l'ordre,
 * puis initialise l'application.
 */
async function loadAllPartials() {
  await Promise.all([
    loadPartial('nav-placeholder',    'html/nav.html'),
    loadPartial('hero-placeholder',   'html/hero.html'),
    loadPartial('promo-placeholder',  'html/promo.html'),
    loadPartial('menu-placeholder',   'html/menu.html'),
    loadPartial('why-placeholder',    'html/why.html'),
    loadPartial('footer-placeholder', 'html/footer.html'),
    loadPartial('cart-placeholder',   'html/cart.html'),
    loadPartial('modal-placeholder',  'html/modal.html'),
  ]); // Les partials sont dans le dossier html/

  // Toutes les sections sont prêtes : on démarre l'app
  initApp();
}

// Lancement au chargement de la page
document.addEventListener('DOMContentLoaded', loadAllPartials);
