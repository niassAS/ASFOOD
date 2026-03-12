/* ============================================
   menu.js — Affichage, filtrage & recherche
   ============================================ */

let currentCategory = 'all';
let currentSearch   = '';

/**
 * Génère le HTML d'une carte avec texte surligné.
 */
function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark style="background:rgba(240,122,26,0.35);color:var(--blanc);border-radius:3px;padding:0 2px;">$1</mark>');
}

function createMenuCard(item, query = '') {
  const badgeHTML = item.badge === 'spicy'
    ? '<div class="spicy-badge">🌶 Épicé</div>'
    : item.badge === 'new'
      ? '<div class="new-badge">✨ Nouveau</div>'
      : '';

  const mediaHTML = item.img
    ? `<div class="card-img-wrap">
         <img class="card-img" src="${item.img}" alt="${item.name}" loading="lazy"
              onerror="this.parentElement.innerHTML='<span class=\'card-emoji-fallback\'>${item.emoji}</span>'" />
       </div>`
    : `<span class="card-emoji">${item.emoji}</span>`;

  const name = highlight(item.name, query);
  const desc = highlight(item.desc, query);

  return `
    <div class="menu-card" onclick="addToCart(${item.id})">
      ${badgeHTML}
      ${mediaHTML}
      <div class="card-body">
        <div class="card-name">${name}</div>
        <div class="card-desc">${desc}</div>
        <div class="card-footer">
          <div class="card-price">${item.price.toLocaleString()} <span>FCFA</span></div>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${item.id})">+</button>
        </div>
      </div>
    </div>
  `;
}

/** Affiche les items dans la grille. */
function renderMenu(items, query = '') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  if (!items.length) {
    grid.innerHTML = `
      <div style="text-align:center;color:rgba(255,248,240,0.3);grid-column:1/-1;padding:60px 20px;">
        <div style="font-size:3rem;margin-bottom:16px;">🔍</div>
        <div style="font-size:1rem;margin-bottom:8px;">Aucun résultat pour "<strong style="color:var(--orange)">${query}</strong>"</div>
        <div style="font-size:0.85rem;">Essayez un autre mot-clé</div>
      </div>`;
    return;
  }
  grid.innerHTML = items.map(i => createMenuCard(i, query)).join('');
}

/** Filtre par catégorie. */
function filterMenu(cat, btn) {
  currentCategory = cat;
  currentSearch   = '';

  // Reset search
  const input = document.getElementById('menuSearch');
  const clear = document.getElementById('searchClear');
  const info  = document.getElementById('searchInfo');
  const sugg  = document.getElementById('searchSuggestions');
  if (input) input.value = '';
  if (clear) clear.style.display = 'none';
  if (info)  info.style.display  = 'none';
  if (sugg)  sugg.style.display  = 'flex';

  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const filtered = cat === 'all' ? menuData : menuData.filter(i => i.cat === cat);
  renderMenu(filtered);
}

/** Recherche par mot-clé en temps réel. */
function searchMenu(query) {
  currentSearch = query.trim();
  const clear = document.getElementById('searchClear');
  const info  = document.getElementById('searchInfo');
  const sugg  = document.getElementById('searchSuggestions');
  const tabs  = document.getElementById('menuTabs');

  if (!currentSearch) {
    if (clear) clear.style.display = 'none';
    if (info)  info.style.display  = 'none';
    if (sugg)  sugg.style.display  = 'flex';
    // Revenir à la catégorie active
    const filtered = currentCategory === 'all' ? menuData : menuData.filter(i => i.cat === currentCategory);
    renderMenu(filtered);
    return;
  }

  if (clear) clear.style.display = 'flex';
  if (sugg)  sugg.style.display  = 'none';

  // Reset tabs visuellement
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const allTab = document.querySelector('.tab-btn');
  if (allTab) allTab.classList.add('active');
  currentCategory = 'all';

  const q = currentSearch.toLowerCase();
  const results = menuData.filter(i =>
    i.name.toLowerCase().includes(q) ||
    i.desc.toLowerCase().includes(q) ||
    i.cat.toLowerCase().includes(q)  ||
    String(i.price).includes(q)
  );

  // Info résultats
  if (info) {
    info.style.display = 'block';
    info.innerHTML = results.length
      ? `<span>✅ <strong>${results.length}</strong> résultat${results.length > 1 ? 's' : ''} pour "<strong>${currentSearch}</strong>"</span>`
      : `<span>❌ Aucun résultat pour "<strong>${currentSearch}</strong>"</span>`;
  }

  renderMenu(results, currentSearch);
}

/** Recherche rapide via chip. */
function quickSearch(term) {
  const input = document.getElementById('menuSearch');
  if (input) {
    input.value = term;
    input.focus();
  }
  searchMenu(term);
  // Scroll vers la grille
  document.getElementById('menuGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Vide la recherche. */
function clearSearch() {
  const input = document.getElementById('menuSearch');
  if (input) input.value = '';
  searchMenu('');
  input?.focus();
}

