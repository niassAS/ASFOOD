/* ============================================
   ui.js — Helpers interface (nav, notifs)
   ============================================ */

/** Affiche une notification toast en bas de l'écran. */
function showNotif(msg, bg = '#2A7A2A') {
  const n = document.getElementById('notification');
  if (!n) return;
  n.textContent = msg;
  n.style.background = bg;
  n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), 2500);
}

/** Ouvre / ferme le menu mobile. */
function toggleMenu() {
  const links = document.getElementById('navLinks');
  if (links) links.classList.toggle('open');
}

/** Ferme le menu mobile. */
function closeMenu() {
  const links = document.getElementById('navLinks');
  if (links) links.classList.remove('open');
}
