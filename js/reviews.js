/* ============================================
   reviews.js — Avis et notes clients
   ============================================ */

let selectedStar = 0;

/* ── ÉTOILES INTERACTIVES ── */
function pickStar(val) {
  selectedStar = val;
  const stars = document.querySelectorAll('.star-pick');
  stars.forEach((s, i) => s.classList.toggle('active', i < val));
  const labels = ['', '😕 Mauvais', '😐 Moyen', '🙂 Bien', '😊 Très bien', '🤩 Excellent !'];
  const label = document.getElementById('starLabel');
  if (label) label.textContent = labels[val];
}

/* ── SOUMETTRE UN AVIS ── */
function submitReview() {
  const name  = document.getElementById('reviewName')?.value.trim();
  const dish  = document.getElementById('reviewDish')?.value.trim();
  const text  = document.getElementById('reviewText')?.value.trim();

  if (!name)          { showNotif('⚠️ Entrez votre prénom', '#D62B2B'); return; }
  if (!selectedStar)  { showNotif('⚠️ Choisissez une note', '#D62B2B'); return; }
  if (!text)          { showNotif('⚠️ Écrivez un commentaire', '#D62B2B'); return; }

  const reviews = getReviews();
  reviews.push({
    id:     Date.now(),
    name,
    dish:   dish || null,
    rating: selectedStar,
    text,
    date:   new Date().toLocaleDateString('fr-FR'),
  });
  saveReviews(reviews);

  // Reset form
  document.getElementById('reviewName').value = '';
  document.getElementById('reviewDish').value = '';
  document.getElementById('reviewText').value = '';
  selectedStar = 0;
  document.querySelectorAll('.star-pick').forEach(s => s.classList.remove('active'));
  const label = document.getElementById('starLabel');
  if (label) label.textContent = 'Cliquez pour noter';

  showNotif('🎉 Merci pour votre avis !');
  renderReviews();
}

/* ── STOCKAGE ── */
function getReviews() {
  return JSON.parse(localStorage.getItem('asfood_reviews') || '[]');
}
function saveReviews(r) {
  localStorage.setItem('asfood_reviews', JSON.stringify(r));
}

/* ── RENDU ÉTOILES ── */
function starsHTML(rating, size = '1rem') {
  return [1,2,3,4,5].map(i =>
    `<span style="color:${i <= rating ? '#F5C518' : 'rgba(255,255,255,0.15)'};font-size:${size};">★</span>`
  ).join('');
}

/* ── RENDU COMPLET ── */
function renderReviews() {
  const reviews = getReviews();
  const grid    = document.getElementById('reviewsGrid');
  const avgEl   = document.getElementById('avgScore');
  const starsEl = document.getElementById('avgStars');
  const countEl = document.getElementById('reviewCount');
  const barsEl  = document.getElementById('scoreBars');

  if (!grid) return;

  // Résumé global
  if (reviews.length === 0) {
    if (avgEl)   avgEl.textContent   = '—';
    if (starsEl) starsEl.innerHTML   = '☆☆☆☆☆';
    if (countEl) countEl.textContent = '0 avis';
    if (barsEl)  barsEl.innerHTML    = '';
    grid.innerHTML = '<div class="reviews-empty"><span>💬</span><p>Soyez le premier à laisser un avis !</p></div>';
    return;
  }

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  if (avgEl)   avgEl.textContent = avg.toFixed(1);
  if (starsEl) starsEl.innerHTML = starsHTML(Math.round(avg), '1.3rem');
  if (countEl) countEl.textContent = `${reviews.length} avis`;

  // Barres de distribution
  if (barsEl) {
    barsEl.innerHTML = [5,4,3,2,1].map(star => {
      const count = reviews.filter(r => r.rating === star).length;
      const pct   = Math.round((count / reviews.length) * 100);
      return `
        <div class="score-bar-row">
          <span class="bar-label">${star}★</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <span class="bar-count">${count}</span>
        </div>`;
    }).join('');
  }

  // Cartes d'avis (les 6 plus récents)
  grid.innerHTML = [...reviews].reverse().slice(0, 6).map(r => `
    <div class="review-card">
      <div class="review-top">
        <div class="review-avatar">${r.name[0].toUpperCase()}</div>
        <div class="review-meta">
          <div class="review-author">${r.name}</div>
          ${r.dish ? `<div class="review-dish">🍽️ ${r.dish}</div>` : ''}
        </div>
        <div class="review-rating">${starsHTML(r.rating)}</div>
      </div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-date">${r.date}</div>
    </div>
  `).join('');
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  // Petit délai pour attendre le chargement des partials
  setTimeout(renderReviews, 800);
});
