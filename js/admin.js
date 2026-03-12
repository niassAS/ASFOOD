const ADMIN_HASH = '4193dd9c9d8ac4cf10426505f85ccbd6ce3a82817a2ee7b595f6f7684dd1d3d2';
const MAX_ATTEMPTS = 3;
const LOCK_DURATION = 15 * 60 * 1000; // 15 minutes en ms

async function sha256(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getLockState() {
    const data = JSON.parse(localStorage.getItem('asfood_lock') || '{"attempts":0,"lockedUntil":0}');
    return data;
}
function saveLockState(state) {
    localStorage.setItem('asfood_lock', JSON.stringify(state));
}
function isLocked() {
    const { lockedUntil } = getLockState();
    return Date.now() < lockedUntil;
}
function getRemainingLock() {
    const { lockedUntil } = getLockState();
    const ms = lockedUntil - Date.now();
    if (ms <= 0) return null;
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `${m}m ${s}s`;
}

async function doLogin() {
    const errorEl = document.getElementById('loginError');
    const btnEl = document.getElementById('loginBtn');

    // Vérifier si bloqué
    if (isLocked()) {
        errorEl.textContent = `🔒 Trop de tentatives. Réessayez dans ${getRemainingLock()}.`;
        errorEl.style.display = 'block';
        return;
    }

    const p = document.getElementById('loginPass').value;
    if (!p) return;

    btnEl.disabled = true;
    btnEl.textContent = '⏳ Vérification…';

    const hash = await sha256(p);
    // Utilise le hash personnalisé si l'admin a changé son mot de passe, sinon le hash par défaut
    const activeHash = localStorage.getItem('asfood_admin_hash') || ADMIN_HASH;

    if (hash === activeHash) {
        // Succès — réinitialiser les tentatives
        saveLockState({ attempts: 0, lockedUntil: 0 });
        // Session expire dans 8h
        const expiry = Date.now() + 8 * 60 * 60 * 1000;
        sessionStorage.setItem('asfood_admin', JSON.stringify({ ok: true, expiry }));
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminLayout').classList.add('visible');
        initAdmin();
    } else {
        // Échec — incrémenter les tentatives
        const state = getLockState();
        state.attempts += 1;
        const remaining = MAX_ATTEMPTS - state.attempts;
        if (state.attempts >= MAX_ATTEMPTS) {
            state.lockedUntil = Date.now() + LOCK_DURATION;
            errorEl.textContent = '🔒 3 tentatives échouées. Accès bloqué 15 minutes.';
        } else {
            errorEl.textContent = `❌ Mot de passe incorrect. ${remaining} tentative${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}.`;
        }
        saveLockState(state);
        errorEl.style.display = 'block';
        document.getElementById('loginPass').value = '';
        btnEl.disabled = false;
        btnEl.textContent = 'Accéder au panneau →';
    }
}

function doLogout() {
    sessionStorage.removeItem('asfood_admin');
    location.reload();
}

/* ══════════════════════════════════════════════════════
   CHANGEMENT DE MOT DE PASSE
══════════════════════════════════════════════════════ */
function openChangePwd() {
    document.getElementById('pwdCurrent').value = '';
    document.getElementById('pwdNew').value = '';
    document.getElementById('pwdConfirm').value = '';
    document.getElementById('pwdError').style.display = 'none';
    document.getElementById('pwdSuccess').style.display = 'none';
    document.getElementById('changePwdModal').classList.add('open');
}
function closeChangePwd() {
    document.getElementById('changePwdModal').classList.remove('open');
}

async function doChangePwd() {
    const errEl = document.getElementById('pwdError');
    const okEl = document.getElementById('pwdSuccess');
    errEl.style.display = okEl.style.display = 'none';

    const current = document.getElementById('pwdCurrent').value;
    const newPwd = document.getElementById('pwdNew').value;
    const confirm = document.getElementById('pwdConfirm').value;

    if (!current || !newPwd || !confirm) {
        errEl.textContent = '⚠️ Remplissez tous les champs.';
        errEl.style.display = 'block'; return;
    }
    if (newPwd.length < 8) {
        errEl.textContent = '⚠️ Le nouveau mot de passe doit faire au moins 8 caractères.';
        errEl.style.display = 'block'; return;
    }
    if (newPwd !== confirm) {
        errEl.textContent = '⚠️ Les deux nouveaux mots de passe ne correspondent pas.';
        errEl.style.display = 'block'; return;
    }

    // Vérifier le mot de passe actuel
    const currentHash = await sha256(current);
    const storedHash = localStorage.getItem('asfood_admin_hash') || ADMIN_HASH;

    if (currentHash !== storedHash) {
        errEl.textContent = '❌ Mot de passe actuel incorrect.';
        errEl.style.display = 'block'; return;
    }

    // Enregistrer le nouveau hash
    const newHash = await sha256(newPwd);
    localStorage.setItem('asfood_admin_hash', newHash);

    okEl.textContent = '✅ Mot de passe changé avec succès ! Notez-le précieusement.';
    okEl.style.display = 'block';
    document.getElementById('pwdCurrent').value = '';
    document.getElementById('pwdNew').value = '';
    document.getElementById('pwdConfirm').value = '';
    setTimeout(closeChangePwd, 2500);
}

document.getElementById('loginPass').addEventListener('keypress', e => {
    if (e.key === 'Enter') doLogin();
});

// Vérifier session existante (avec expiry)
(function checkSession() {
    const raw = sessionStorage.getItem('asfood_admin');
    if (!raw) return;
    try {
        const { ok, expiry } = JSON.parse(raw);
        if (ok && Date.now() < expiry) {
            document.getElementById('loginScreen').style.display = 'none';
            document.getElementById('adminLayout').classList.add('visible');
            initAdmin();
        } else {
            sessionStorage.removeItem('asfood_admin');
        }
    } catch (e) { sessionStorage.removeItem('asfood_admin'); }
})();

// Si bloqué au chargement, afficher le message
if (isLocked()) {
    const errorEl = document.getElementById('loginError');
    errorEl.textContent = `🔒 Accès bloqué. Réessayez dans ${getRemainingLock()}.`;
    errorEl.style.display = 'block';
    document.getElementById('loginBtn').disabled = true;
}

/* NAV */
function showSection(name, el) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('sec-' + name).classList.add('active');
    if (name === 'statistiques') renderStats();
    if (name === 'avis') renderAvisAdmin();
    if (name === 'commandes') renderAllOrders(currentFilter);
}

/* DATA */
const defaultMenu = [
    { id: 1, cat: 'burgers', emoji: '🍔', name: "Burger As' Classic", price: 2500 },
    { id: 2, cat: 'burgers', emoji: '🍔', name: "Double Beef Royal", price: 3200 },
    { id: 3, cat: 'burgers', emoji: '🍔', name: "Burger Poulet Grillé", price: 2800 },
    { id: 4, cat: 'burgers', emoji: '🍔', name: "Veggie Africain", price: 2200 },
    { id: 5, cat: 'pizzas', emoji: '🍕', name: "Pizza Margherita", price: 3500 },
    { id: 6, cat: 'pizzas', emoji: '🍕', name: "Pizza Africaine", price: 4200 },
    { id: 7, cat: 'pizzas', emoji: '🍕', name: "Pizza 4 Fromages", price: 4000 },
    { id: 8, cat: 'tacos', emoji: '🌮', name: "Tacos Poulet Rôti", price: 2000 },
    { id: 9, cat: 'tacos', emoji: '🌮', name: "Tacos Bœuf Épicé", price: 2200 },
    { id: 10, cat: 'tacos', emoji: '🌮', name: "Tacos Mixte XXL", price: 2800 },
    { id: 11, cat: 'frites', emoji: '🍟', name: "Frites Classiques", price: 800 },
    { id: 12, cat: 'frites', emoji: '🍟', name: "Frites Épicées", price: 1000 },
    { id: 13, cat: 'frites', emoji: '🍟', name: "Frites Cheezy", price: 1200 },
    { id: 14, cat: 'boissons', emoji: '🥤', name: "Coca-Cola", price: 500 },
    { id: 15, cat: 'boissons', emoji: '🥤', name: "Fanta Orange", price: 500 },
    { id: 16, cat: 'boissons', emoji: '💧', name: "Eau Minérale", price: 300 },
    { id: 17, cat: 'boissons', emoji: '🧃', name: "Jus de Bissap", price: 700 },
    { id: 18, cat: 'boissons', emoji: '🥤', name: "Jus de Gingembre", price: 800 },
];
function getMenuData() { return JSON.parse(localStorage.getItem('asfood_menu') || JSON.stringify(defaultMenu)); }
function saveMenuData(m) { localStorage.setItem('asfood_menu', JSON.stringify(m)); }
function getOrders() { return JSON.parse(localStorage.getItem('asfood_orders') || '[]'); }
function saveOrders(o) { localStorage.setItem('asfood_orders', JSON.stringify(o)); }
function getReviews() { return JSON.parse(localStorage.getItem('asfood_reviews') || '[]'); }
function saveReviews(r) { localStorage.setItem('asfood_reviews', JSON.stringify(r)); }
function getPrices() { return JSON.parse(localStorage.getItem('asfood_prices') || '{}'); }
function savePrices(p) { localStorage.setItem('asfood_prices', JSON.stringify(p)); }
function getDisabled() { return JSON.parse(localStorage.getItem('asfood_disabled') || '[]'); }

/* INIT */
function initAdmin() {
    const cd = document.getElementById('currentDate');
    if (cd) cd.textContent = new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    renderKPIs();
    renderDashOrders();
    renderAllOrders('all');
    renderMenuEditor();
    updatePendingBadge();
    renderDashCharts();
    setInterval(() => { renderKPIs(); renderDashOrders(); updatePendingBadge(); }, 15000);
}

/* KPIs */
function renderKPIs() {
    const orders = getOrders(), reviews = getReviews();
    const delivered = orders.filter(o => o.status === 'livre');
    const pending = orders.filter(o => !o.status || o.status === 'attente');
    const revenu = delivered.reduce((s, o) => s + parseInt((o.total || '0').replace(/\D/g, '')), 0);
    const avgCart = delivered.length ? Math.round(revenu / delivered.length) : 0;
    const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '—';
    document.getElementById('kpiTotal').textContent = orders.length;
    document.getElementById('kpiPending').textContent = pending.length;
    document.getElementById('kpiDone').textContent = delivered.length;
    document.getElementById('kpiRevenu').textContent = revenu.toLocaleString('fr');
    document.getElementById('kpiAvgCart').textContent = avgCart.toLocaleString('fr');
    document.getElementById('kpiAvgRating').textContent = avgRating;
    document.getElementById('dashCount').textContent = orders.length;
    updatePendingBadge();
}

function updatePendingBadge() {
    const nb = getOrders().filter(o => !o.status || o.status === 'attente').length;
    const badge = document.getElementById('pendingBadge');
    if (!badge) return;
    badge.style.display = nb > 0 ? 'inline' : 'none';
    badge.textContent = nb;
}

/* DASHBOARD CHARTS */
function destroyChart(id) {
    const c = document.getElementById(id); if (!c) return;
    const ex = Chart.getChart(c); if (ex) ex.destroy();
}
function renderDashCharts() {
    const orders = getOrders(), days = [], counts = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        days.push(d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }));
        counts.push(orders.filter(o => o.date_heure && o.date_heure.startsWith(d.toLocaleDateString('fr-FR'))).length);
    }
    destroyChart('chartWeek');
    new Chart(document.getElementById('chartWeek'), { type: 'bar', data: { labels: days, datasets: [{ label: 'Commandes', data: counts, backgroundColor: 'rgba(240,122,26,0.7)', borderColor: 'var(--orange)', borderWidth: 2, borderRadius: 8 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { color: 'rgba(255,248,240,.4)', stepSize: 1 }, grid: { color: 'rgba(255,255,255,.05)' } }, x: { ticks: { color: 'rgba(255,248,240,.4)' }, grid: { display: false } } } } });
    const sc = { attente: 0, preparation: 0, livre: 0, annule: 0 };
    orders.forEach(o => { const s = o.status || 'attente'; if (sc[s] !== undefined) sc[s]++; });
    destroyChart('chartStatus');
    new Chart(document.getElementById('chartStatus'), { type: 'doughnut', data: { labels: ['En attente', 'Préparation', 'Livré', 'Annulé'], datasets: [{ data: Object.values(sc), backgroundColor: ['rgba(245,197,24,.8)', 'rgba(240,122,26,.8)', 'rgba(76,175,80,.8)', 'rgba(214,43,43,.8)'], borderWidth: 0 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: 'rgba(255,248,240,.6)', padding: 16, font: { size: 11 } } } } } });
}

/* COMMANDES */
function buildOrderTable(orders) {
    if (!orders.length) return '<div class="empty-state"><span class="empty-icon">📭</span><p>Aucune commande</p></div>';
    const all = getOrders();
    return '<table><thead><tr><th>#</th><th>Client</th><th>Téléphone</th><th>Articles</th><th>Total</th><th>Mode</th><th>Date</th><th>Statut</th></tr></thead><tbody>' +
        orders.map(o => {
            const realIdx = all.findIndex(x => x.id === o.id);
            const arts = (o.articles || '').split('\n').filter(Boolean).join(', ');
            return '<tr>' +
                '<td style="color:rgba(255,248,240,.3);font-size:.75rem;">#' + String(o.id || '').slice(-4) + '</td>' +
                '<td><strong>' + (o.nom || '—') + '</strong>' + (o.adresse ? '<br><span style="font-size:.72rem;color:rgba(255,248,240,.35);">📍 ' + o.adresse + '</span>' : '') + '</td>' +
                '<td style="font-size:.82rem;">' + (o.telephone || '—') + '</td>' +
                '<td style="font-size:.78rem;max-width:180px;color:rgba(255,248,240,.6);">' + (arts || '—') + '</td>' +
                '<td style="color:var(--orange);font-weight:700;">' + (o.total || '—') + '</td>' +
                '<td style="font-size:.78rem;">' + (o.mode_livraison === 'livraison' ? '🛵 Livraison' : '🪑 Sur place') + '</td>' +
                '<td style="font-size:.75rem;color:rgba(255,248,240,.35);">' + (o.date_heure || '—') + '</td>' +
                '<td><select class="status-select" onchange="updateStatus(' + realIdx + ',this.value)">' +
                '<option value="attente" ' + ((o.status || 'attente') === 'attente' ? 'selected' : '') + '>⏳ Attente</option>' +
                '<option value="preparation" ' + (o.status === 'preparation' ? 'selected' : '') + '>🔥 Préparation</option>' +
                '<option value="en_route" ' + (o.status === 'en_route' ? 'selected' : '') + '>🛵 En route</option>' +
                '<option value="livre" ' + (o.status === 'livre' ? 'selected' : '') + '>✅ Livré</option>' +
                '<option value="annule" ' + (o.status === 'annule' ? 'selected' : '') + '>❌ Annulé</option>' +
                '</select></td>' +
                '</tr>';
        }).join('') + '</tbody></table>';
}

function renderDashOrders() {
    const el = document.getElementById('dashOrders');
    if (el) el.innerHTML = buildOrderTable(getOrders().slice(-5).reverse());
}

let currentFilter = 'all';
function renderAllOrders(filter) {
    filter = filter || currentFilter;
    const el = document.getElementById('allOrdersTable');
    if (!el) return;
    let orders = getOrders();
    if (filter !== 'all') orders = orders.filter(o => (o.status || 'attente') === filter);
    el.innerHTML = buildOrderTable(orders.reverse());
}
function filterOrders(f, btn) {
    currentFilter = f;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAllOrders(f);
}
function updateStatus(idx, status) {
    const orders = getOrders();
    if (!orders[idx]) return;
    orders[idx].status = status;
    saveOrders(orders);
    renderKPIs(); renderDashOrders(); renderAllOrders(currentFilter); updatePendingBadge();
    showToast('✅ Statut mis à jour');
}
function clearOrders() {
    if (!confirm('Vider toutes les commandes ? Action irréversible.')) return;
    localStorage.removeItem('asfood_orders');
    renderKPIs(); renderDashOrders(); renderAllOrders('all'); updatePendingBadge();
    showToast('🗑 Commandes supprimées');
}
function exportCSV() {
    const orders = getOrders();
    if (!orders.length) { showToast('Aucune commande à exporter', true); return; }
    const headers = ['ID', 'Nom', 'Téléphone', 'Adresse', 'Articles', 'Total', 'Mode livraison', 'Paiement', 'Date', 'Statut'];
    const rows = orders.map(o => [o.id || '', o.nom || '', o.telephone || '', o.adresse || '', (o.articles || '').replace(/\n/g, ' | '), o.total || '', o.mode_livraison || '', o.mode_paiement || '', o.date_heure || '', o.status || 'attente'].map(v => '"' + String(v).replace(/"/g, '""') + '"').join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = 'asfood_commandes_' + new Date().toLocaleDateString('fr-FR').replace(/\//g, '-') + '.csv';
    a.click();
    showToast('✅ Export CSV téléchargé !');
}

/* MENU EDITOR */
let editingItemId = null;
function renderMenuEditor() {
    const menu = getMenuData(), prices = getPrices(), disabled = getDisabled();
    const grid = document.getElementById('menuEditorGrid');
    if (!grid) return;
    grid.innerHTML = menu.map(item => {
        const price = prices[item.id] || item.price;
        const isOff = disabled.includes(item.id);
        return '<div class="menu-edit-card">' +
            '<div class="edit-card-img">' + item.emoji + '</div>' +
            '<div class="edit-card-body">' +
            '<div class="edit-card-name">' + item.name + '</div>' +
            '<div class="edit-card-cat">' + item.cat + '</div>' +
            '<div class="edit-toggle-row"><span class="toggle-label">Disponible</span><div class="toggle ' + (isOff ? '' : 'on') + '" id="tog-' + item.id + '" onclick="toggleItem(' + item.id + ')"></div></div>' +
            '<div class="edit-price-row"><input class="edit-price-input" type="number" id="price-' + item.id + '" value="' + price + '" min="0" step="50"/><span class="price-unit">FCFA</span></div>' +
            '<div style="display:flex;gap:8px;">' +
            '<button class="save-price-btn" style="flex:1;" onclick="savePrice(' + item.id + ')">💾 Prix</button>' +
            '<button class="save-price-btn" style="background:rgba(74,144,226,.12);color:#4A90E2;border-color:rgba(74,144,226,.3);width:auto;padding:8px 12px;" onclick="openEditItem(' + item.id + ')">✏️</button>' +
            '</div>' +
            '</div>' +
            '</div>';
    }).join('') +
        '<div class="add-item-card" onclick="openAddItem()"><div style="font-size:2.5rem;">➕</div><div style="font-size:.88rem;color:rgba(255,248,240,.4);font-weight:600;">Ajouter un plat</div></div>';
}
function savePrice(id) {
    const val = parseInt(document.getElementById('price-' + id).value);
    if (isNaN(val) || val < 0) { showToast('❌ Prix invalide', true); return; }
    const prices = getPrices(); prices[id] = val; savePrices(prices);
    showToast('✅ Prix mis à jour !');
}
function toggleItem(id) {
    const disabled = getDisabled();
    const idx = disabled.indexOf(id);
    if (idx > -1) disabled.splice(idx, 1); else disabled.push(id);
    localStorage.setItem('asfood_disabled', JSON.stringify(disabled));
    const tog = document.getElementById('tog-' + id);
    if (tog) tog.classList.toggle('on', idx > -1);
    showToast('✅ Disponibilité mise à jour');
}
function openAddItem() {
    editingItemId = null;
    document.getElementById('modalTitle').textContent = '➕ Ajouter un plat';
    document.getElementById('itemName').value = '';
    document.getElementById('itemCat').value = 'burgers';
    document.getElementById('itemPrice').value = '';
    document.getElementById('itemEmoji').value = '🍔';
    document.getElementById('modalDeleteBtn').style.display = 'none';
    document.getElementById('itemModal').classList.add('open');
}
function openEditItem(id) {
    editingItemId = id;
    const menu = getMenuData(), item = menu.find(m => m.id === id);
    if (!item) return;
    const prices = getPrices();
    document.getElementById('modalTitle').textContent = '✏️ Modifier le plat';
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCat').value = item.cat;
    document.getElementById('itemPrice').value = prices[id] || item.price;
    document.getElementById('itemEmoji').value = item.emoji;
    document.getElementById('modalDeleteBtn').style.display = 'block';
    document.getElementById('itemModal').classList.add('open');
}
function saveItem() {
    const name = document.getElementById('itemName').value.trim();
    const cat = document.getElementById('itemCat').value;
    const price = parseInt(document.getElementById('itemPrice').value);
    const emoji = document.getElementById('itemEmoji').value.trim() || '🍽️';
    if (!name) { showToast('❌ Nom requis', true); return; }
    if (isNaN(price) || price < 0) { showToast('❌ Prix invalide', true); return; }
    const menu = getMenuData();
    if (editingItemId) {
        const idx = menu.findIndex(m => m.id === editingItemId);
        if (idx > -1) { menu[idx].name = name; menu[idx].cat = cat; menu[idx].emoji = emoji; menu[idx].price = price; }
        const prices = getPrices(); prices[editingItemId] = price; savePrices(prices);
    } else {
        const newId = Math.max(0, ...menu.map(m => m.id)) + 1;
        menu.push({ id: newId, cat, emoji, name, price });
    }
    saveMenuData(menu); renderMenuEditor(); closeModal();
    showToast(editingItemId ? '✅ Plat modifié !' : '✅ Plat ajouté !');
}
function deleteItem() {
    if (!editingItemId) return;
    if (!confirm('Supprimer ce plat définitivement ?')) return;
    saveMenuData(getMenuData().filter(m => m.id !== editingItemId));
    renderMenuEditor(); closeModal();
    showToast('🗑 Plat supprimé');
}
function closeModal() { document.getElementById('itemModal').classList.remove('open'); }
document.getElementById('itemModal').addEventListener('click', e => { if (e.target === document.getElementById('itemModal')) closeModal(); });

/* AVIS */
function renderAvisAdmin() {
    const reviews = getReviews(), grid = document.getElementById('reviewsAdminGrid');
    const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '—';
    const pos = reviews.filter(r => r.rating >= 4).length;
    const ra = document.getElementById('revAvg'); if (ra) ra.textContent = avg;
    const rt = document.getElementById('revTotal'); if (rt) rt.textContent = reviews.length;
    const rp = document.getElementById('revPositive'); if (rp) rp.textContent = pos;
    if (!grid) return;
    if (!reviews.length) { grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">💬</span><p>Aucun avis pour l\'instant</p></div>'; return; }
    grid.innerHTML = [...reviews].reverse().map((r, i) => {
        const realIdx = reviews.length - 1 - i;
        const stars = '★'.repeat(r.rating) + '<span style="color:rgba(255,255,255,.15);">★</span>'.repeat(5 - r.rating);
        return '<div class="review-admin-card">' +
            '<div class="rev-top">' +
            '<div class="rev-avatar">' + (r.name || 'C').charAt(0).toUpperCase() + '</div>' +
            '<div style="flex:1;"><div class="rev-name">' + (r.name || 'Client anonyme') + '</div><div class="rev-stars">' + stars + '</div></div>' +
            '<button class="rev-delete" onclick="deleteReview(' + realIdx + ')">🗑</button>' +
            '</div>' +
            (r.comment ? '<div class="rev-text">"' + r.comment + '"</div>' : '<div class="rev-text" style="font-style:normal;color:rgba(255,248,240,.25);">Pas de commentaire</div>') +
            '<div class="rev-meta">' + (r.date || '') + (r.email ? ' · ' + r.email : '') + '</div>' +
            '</div>';
    }).join('');
}
function deleteReview(idx) {
    if (!confirm('Supprimer cet avis ?')) return;
    const reviews = getReviews(); reviews.splice(idx, 1); saveReviews(reviews);
    renderAvisAdmin(); showToast('🗑 Avis supprimé');
}
function clearReviews() {
    if (!confirm('Supprimer tous les avis ?')) return;
    saveReviews([]); renderAvisAdmin(); showToast('🗑 Tous les avis supprimés');
}

/* PROMO */
let promoActive = true;
function togglePromo() {
    promoActive = !promoActive;
    const tog = document.getElementById('promoToggle'), st = document.getElementById('promoStatus');
    if (tog) tog.classList.toggle('on', promoActive);
    if (st) { st.textContent = promoActive ? '✅ Active' : '❌ Désactivée'; st.style.color = promoActive ? 'var(--vert)' : 'var(--rouge)'; }
}
function savePromo() {
    localStorage.setItem('asfood_promo', JSON.stringify({
        title: document.getElementById('promoTitle')?.value,
        desc: document.getElementById('promoDesc')?.value,
        price: document.getElementById('promoPrice')?.value,
        original: document.getElementById('promoOriginal')?.value,
        active: promoActive
    }));
    showToast('🔥 Promo sauvegardée !');
}

/* TOAST */
function showToast(msg, error = false) {
    const t = document.getElementById('adminToast'); if (!t) return;
    t.textContent = msg; t.style.background = error ? 'var(--rouge)' : 'var(--vert)';
    t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2500);
}

/* STATISTIQUES */
let currentPeriod = '7j', salesChartInst = null, topDishChartInst = null, currentSalesView = 'bar';
function setPeriod(period, btn) {
    currentPeriod = period;
    document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); renderStats();
}
function toggleSalesView(type) {
    currentSalesView = type;
    document.getElementById('toggleBar').classList.toggle('active', type === 'bar');
    document.getElementById('toggleLine').classList.toggle('active', type === 'line');
    renderSalesChart(getFilteredOrders());
}
function getFilteredOrders() {
    const all = getOrders(); if (currentPeriod === 'tout') return all;
    const days = currentPeriod === '7j' ? 7 : 30;
    const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - days); cutoff.setHours(0, 0, 0, 0);
    return all.filter(o => {
        if (!o.date_heure) return true;
        const dp = o.date_heure.split(' ')[0].split('/');
        if (dp.length < 3) return true;
        return new Date(dp[2], dp[1] - 1, dp[0]) >= cutoff;
    });
}
function renderStats() {
    const orders = getFilteredOrders(), reviews = getReviews();
    const el = document.getElementById('statsDateRange');
    if (el) el.textContent = { '7j': '7 derniers jours', '30j': '30 derniers jours', 'tout': 'Toutes les données' }[currentPeriod];
    renderStatKpis(orders); renderSalesChart(orders); renderTopDishes(orders); renderReviewStats(reviews);
}
function renderStatKpis(orders) {
    const el = document.getElementById('statsKpis'); if (!el) return;
    const livres = orders.filter(o => o.status === 'livre');
    const revenu = livres.reduce((s, o) => s + parseInt((o.total || '0').replace(/\D/g, '')), 0);
    const panier = livres.length ? Math.round(revenu / livres.length) : 0;
    const attente = orders.filter(o => !o.status || o.status === 'attente').length;
    const taux = orders.length ? Math.round((livres.length / orders.length) * 100) : 0;
    el.innerHTML = [
        { icon: '📋', val: orders.length, label: 'Commandes', color: 'c-rouge' },
        { icon: '💰', val: revenu.toLocaleString('fr') + 'F', label: 'Revenus', color: 'c-orange' },
        { icon: '🛒', val: panier.toLocaleString('fr') + 'F', label: 'Panier moy', color: 'c-jaune' },
        { icon: '✅', val: taux + '%', label: 'Taux livraison', color: 'c-vert' },
        { icon: '⏳', val: attente, label: 'En attente', color: 'c-blue' },
    ].map(k => '<div class="kpi-card ' + k.color + '"><span class="kpi-icon">' + k.icon + '</span><div class="kpi-value">' + k.val + '</div><div class="kpi-label">' + k.label + '</div></div>').join('');
}
function renderSalesChart(orders) {
    const canvas = document.getElementById('salesChart'), empty = document.getElementById('chartEmpty'), sub = document.getElementById('chartSub');
    if (!canvas) return;
    const nDays = currentPeriod === '7j' ? 7 : currentPeriod === '30j' ? 30 : 14;
    const labels = [], data = [];
    for (let i = nDays - 1; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        labels.push(d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }));
        data.push(orders.filter(o => (o.date_heure || '').startsWith(d.toLocaleDateString('fr-FR'))).length);
    }
    const total = data.reduce((s, v) => s + v, 0);
    const totalRev = orders.filter(o => o.status === 'livre').reduce((s, o) => s + parseInt((o.total || '0').replace(/\D/g, '')), 0);
    if (sub) sub.textContent = total + ' commande' + (total > 1 ? 's' : '') + ' — ' + totalRev.toLocaleString('fr') + ' FCFA';
    canvas.style.display = total ? 'block' : 'none';
    if (empty) empty.style.display = total ? 'none' : 'flex';
    if (!total) return;
    if (salesChartInst) salesChartInst.destroy();
    const maxV = Math.max(...data), isLine = currentSalesView === 'line';
    salesChartInst = new Chart(canvas, {
        type: isLine ? 'line' : 'bar',
        data: {
            labels, datasets: [{
                label: 'Commandes', data,
                backgroundColor: isLine ? 'rgba(240,122,26,0.15)' : data.map(v => v === maxV && v > 0 ? 'rgba(214,43,43,0.85)' : 'rgba(240,122,26,0.5)'),
                borderColor: isLine ? '#F07A1A' : data.map(v => v === maxV && v > 0 ? '#D62B2B' : '#F07A1A'),
                borderWidth: 2, borderRadius: isLine ? 0 : 8, fill: isLine, tension: 0.4,
                pointBackgroundColor: '#F07A1A', pointRadius: isLine ? 4 : 0, pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1a0f0a', borderColor: '#F07A1A', borderWidth: 1, titleColor: '#FFF8F0', bodyColor: '#F07A1A', callbacks: { label: ctx => ` ${ctx.parsed.y} commande${ctx.parsed.y > 1 ? 's' : ''}` } } },
            scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,248,240,0.35)', font: { family: 'Poppins', size: 11 } } }, y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: 'rgba(255,248,240,0.35)', font: { family: 'Poppins', size: 11 }, stepSize: 1 }, beginAtZero: true } }
        }
    });
}
function renderTopDishes(orders) {
    const listEl = document.getElementById('topDishes'), canvas = document.getElementById('chartTopDishes');
    if (!listEl) return;
    if (!orders.length) { listEl.innerHTML = '<div style="color:rgba(255,248,240,0.25);text-align:center;padding:24px;">Aucune commande disponible</div>'; return; }
    const counts = {};
    orders.forEach(o => (o.articles || '').split('\n').forEach(line => {
        const m = line.match(/[•·]\s*(.+?)\s*[xX×](\d+)/);
        if (m) counts[m[1].trim()] = (counts[m[1].trim()] || 0) + parseInt(m[2]);
    }));
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (!sorted.length) { listEl.innerHTML = '<div style="color:rgba(255,248,240,0.25);text-align:center;padding:24px;">Données insuffisantes</div>'; return; }
    const max = sorted[0][1], medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'], colors = ['var(--jaune)', 'rgba(255,255,255,0.55)', '#CD7F32', 'rgba(255,248,240,0.3)', 'rgba(255,248,240,0.2)'];
    listEl.innerHTML = sorted.map(([name, count], i) =>
        '<div style="display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.04);">' +
        '<div style="font-size:1.3rem;width:28px;text-align:center;">' + medals[i] + '</div>' +
        '<div style="flex:1;"><div style="font-size:.88rem;font-weight:600;margin-bottom:5px;">' + name + '</div>' +
        '<div style="height:6px;background:rgba(255,255,255,0.08);border-radius:3px;overflow:hidden;"><div style="height:100%;width:' + Math.round((count / max) * 100) + '%;background:linear-gradient(90deg,var(--rouge),var(--orange));border-radius:3px;"></div></div>' +
        '</div>' +
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.2rem;color:' + colors[i] + ';min-width:36px;text-align:right;">' + count + '×</div>' +
        '</div>'
    ).join('');
    if (canvas) {
        if (topDishChartInst) topDishChartInst.destroy();
        topDishChartInst = new Chart(canvas, { type: 'doughnut', data: { labels: sorted.map(([n]) => n.length > 14 ? n.slice(0, 14) + '…' : n), datasets: [{ data: sorted.map(([, v]) => v), backgroundColor: ['#D62B2B', '#F07A1A', '#F5C518', '#2A7A2A', '#4A90E2'], borderColor: '#161616', borderWidth: 3, hoverOffset: 8 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: 'rgba(255,248,240,0.5)', font: { family: 'Poppins', size: 11 }, boxWidth: 12, padding: 12 } }, tooltip: { backgroundColor: '#1a0f0a', borderColor: '#F07A1A', borderWidth: 1, callbacks: { label: ctx => ` ${ctx.label} : ${ctx.parsed}×` } } }, cutout: '60%' } });
    }
}
function renderReviewStats(reviews) {
    const el = document.getElementById('reviewStats'); if (!el) return;
    if (!reviews.length) { el.innerHTML = '<div style="color:rgba(255,248,240,0.25);text-align:center;padding:32px;">💬 Aucun avis pour l\'instant</div>'; return; }
    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    const dist = [5, 4, 3, 2, 1].map(star => ({ star, count: reviews.filter(r => r.rating === star).length, pct: Math.round((reviews.filter(r => r.rating === star).length / reviews.length) * 100) }));
    const positifs = reviews.filter(r => r.rating >= 4).length, negatifs = reviews.filter(r => r.rating <= 2).length, neutres = reviews.filter(r => r.rating === 3).length;
    el.innerHTML =
        '<div style="display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:center;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.06);">' +
        '<div style="text-align:center;min-width:120px;">' +
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:4rem;line-height:1;color:var(--jaune);">' + avg.toFixed(1) + '</div>' +
        '<div style="font-size:1.4rem;margin:4px 0;">' + [1, 2, 3, 4, 5].map(s => '<span style="color:' + (s <= Math.round(avg) ? 'var(--jaune)' : 'rgba(255,255,255,0.12)') + '">★</span>').join('') + '</div>' +
        '<div style="font-size:.75rem;color:rgba(255,248,240,0.35);">' + reviews.length + ' avis</div>' +
        '</div>' +
        '<div>' + dist.map(d =>
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">' +
            '<span style="font-size:.8rem;color:var(--jaune);min-width:20px;">' + d.star + '★</span>' +
            '<div style="flex:1;height:8px;background:rgba(255,255,255,0.07);border-radius:4px;overflow:hidden;"><div style="height:100%;width:' + d.pct + '%;background:' + (d.star >= 4 ? 'linear-gradient(90deg,var(--vert),#4CAF50)' : d.star === 3 ? 'linear-gradient(90deg,var(--jaune),#F5C518)' : 'linear-gradient(90deg,var(--rouge),#E53935)') + ';border-radius:4px;"></div></div>' +
            '<span style="font-size:.78rem;color:rgba(255,248,240,0.4);min-width:24px;text-align:right;">' + d.count + '</span>' +
            '</div>'
        ).join('') + '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:20px 0 4px;">' +
        '<div style="text-align:center;background:rgba(42,122,42,0.12);border:1px solid rgba(42,122,42,0.25);border-radius:12px;padding:16px;"><div style="font-family:\'Bebas Neue\',sans-serif;font-size:2rem;color:#4CAF50;">' + positifs + '</div><div style="font-size:.7rem;color:rgba(255,248,240,0.35);text-transform:uppercase;letter-spacing:1px;">😍 Positifs</div><div style="font-size:.8rem;color:#4CAF50;margin-top:4px;">' + Math.round((positifs / reviews.length) * 100) + '%</div></div>' +
        '<div style="text-align:center;background:rgba(245,197,24,0.08);border:1px solid rgba(245,197,24,0.2);border-radius:12px;padding:16px;"><div style="font-family:\'Bebas Neue\',sans-serif;font-size:2rem;color:var(--jaune);">' + neutres + '</div><div style="font-size:.7rem;color:rgba(255,248,240,0.35);text-transform:uppercase;letter-spacing:1px;">😐 Neutres</div><div style="font-size:.8rem;color:var(--jaune);margin-top:4px;">' + Math.round((neutres / reviews.length) * 100) + '%</div></div>' +
        '<div style="text-align:center;background:rgba(214,43,43,0.08);border:1px solid rgba(214,43,43,0.2);border-radius:12px;padding:16px;"><div style="font-family:\'Bebas Neue\',sans-serif;font-size:2rem;color:var(--rouge);">' + negatifs + '</div><div style="font-size:.7rem;color:rgba(255,248,240,0.35);text-transform:uppercase;letter-spacing:1px;">😞 À améliorer</div><div style="font-size:.8rem;color:var(--rouge);margin-top:4px;">' + Math.round((negatifs / reviews.length) * 100) + '%</div></div>' +
        '</div>' +
        '<div style="margin-top:16px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.06);">' +
        '<div style="font-size:.78rem;color:rgba(255,248,240,0.3);text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;">🕐 Derniers avis</div>' +
        reviews.slice(-3).reverse().map(r =>
            '<div style="background:rgba(255,255,255,0.03);border-radius:10px;padding:12px 14px;margin-bottom:8px;border-left:3px solid ' + (r.rating >= 4 ? '#4CAF50' : r.rating === 3 ? 'var(--jaune)' : 'var(--rouge)') + ';">' +
            '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span style="font-weight:700;font-size:.85rem;">' + (r.name || 'Client') + '</span><span style="font-size:.82rem;color:var(--jaune);">' + '★'.repeat(r.rating) + '</span></div>' +
            (r.comment ? '<div style="font-size:.8rem;color:rgba(255,248,240,0.55);line-height:1.5;">"' + r.comment + '"</div>' : '') +
            '</div>'
        ).join('') +
        '</div>';
}