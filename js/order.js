/* ============================================
   order.js — Modal de commande + EmailJS
   ============================================
   CONFIGURATION EMAILJS :
   1. Créez un compte sur https://www.emailjs.com
   2. Ajoutez un service email (Gmail, Outlook…)
   3. Créez un template avec les variables ci-dessous
   4. Remplacez les 3 constantes par vos vraies clés
   ============================================ */

const EMAILJS_SERVICE_ID  = 'service_hbndfc4';
const EMAILJS_TEMPLATE_ID = 'template_m8opnnm';
const EMAILJS_PUBLIC_KEY  = 'TgoFdxQHqXNMlcFBr';

/*
  Variables à utiliser dans votre template EmailJS :
  {{client_nom}}        → Prénom + Nom du client
  {{client_tel}}        → Numéro de téléphone
  {{client_adresse}}    → Adresse de livraison
  {{mode_commande}}     → Livraison / Sur place
  {{mode_paiement}}     → Espèces / Orange Money / Wave…
  {{articles}}          → Liste des articles commandés
  {{total}}             → Montant total en FCFA
  {{note}}              → Note spéciale du client
  {{date_heure}}        → Date et heure de la commande
*/

/** Ouvre la modal de commande. */
function openOrderModal() {
  if (!cart.length) return;
  if (cartOpen) toggleCart();
  setTimeout(() => {
    const modal = document.getElementById('orderModal');
    if (modal) modal.classList.add('open');
    updateCart();
  }, 200);
}

/** Ferme la modal de commande. */
function closeOrderModal() {
  const modal = document.getElementById('orderModal');
  if (modal) modal.classList.remove('open');
}

/** Affiche/masque le champ adresse selon le mode. */
function toggleAddress() {
  const type      = document.getElementById('orderType');
  const addrGroup = document.getElementById('addressGroup');
  if (!type || !addrGroup) return;
  addrGroup.style.display = (type.value === 'sur_place') ? 'none' : 'block';
}

/** Formate la liste des articles pour l'email. */
function formatCartForEmail() {
  return cart.map(i =>
    `• ${i.name} x${i.qty} → ${(i.price * i.qty).toLocaleString()} FCFA`
  ).join('\n');
}

/** Valide, envoie par EmailJS et confirme la commande. */
async function placeOrder() {
  const fn      = document.getElementById('firstName')?.value.trim();
  const ln      = document.getElementById('lastName')?.value.trim();
  const ph      = document.getElementById('phone')?.value.trim();
  const type    = document.getElementById('orderType')?.value;
  const addr    = document.getElementById('address')?.value.trim();
  const payment = document.getElementById('payment')?.value;
  const note    = document.getElementById('notes')?.value.trim();

  // Validation
  if (!fn || !ln || !ph) {
    showNotif('⚠️ Champs obligatoires manquants !', '#D62B2B');
    return;
  }
  if (type === 'livraison' && !addr) {
    showNotif('⚠️ Veuillez indiquer votre adresse !', '#D62B2B');
    return;
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const fraisLiv = type === 'livraison' ? 500 : 0;
  const total    = subtotal + fraisLiv;

  const paymentLabels = {
    cash:   '💵 Espèces à la livraison',
    orange: '📱 Orange Money',
    mtn:    '📱 MTN Mobile Money',
    wave:   '📱 Wave',
    card:   '💳 Carte bancaire',
  };

  const now = new Date();
  const dateHeure = now.toLocaleDateString('fr-FR') + ' à ' +
                    now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  // Paramètres pour le template EmailJS
  const templateParams = {
    client_nom:      `${fn} ${ln}`,
    client_tel:      ph,
    client_adresse:  type === 'sur_place' ? 'Sur place / À emporter' : addr,
    mode_commande:   type === 'livraison' ? '🛵 Livraison à domicile' : '🏠 Sur place',
    mode_paiement:   paymentLabels[payment] || payment,
    articles:        formatCartForEmail(),
    total:           total.toLocaleString() + ' FCFA',
    note:            note || 'Aucune note',
    date_heure:      dateHeure,
  };

  // Bouton de chargement
  const confirmBtn = document.querySelector('.btn-confirm');
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = '⏳ Envoi en cours…';
  }

  try {
    // Envoi EmailJS
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
    showSuccessModal(fn, ln, ph);
  } catch (err) {
    console.error('EmailJS error:', err);
    // Même en cas d'erreur EmailJS, on confirme la commande côté client
    // et on sauvegarde localement
    saveOrderLocally(templateParams);
    showSuccessModal(fn, ln, ph);
    showNotif('⚠️ Email non envoyé — commande sauvegardée localement', '#F07A1A');
  }
}

/** Sauvegarde la commande dans localStorage en fallback. */
function saveOrderLocally(params) {
  const orders = JSON.parse(localStorage.getItem('asfood_orders') || '[]');
  orders.push({ ...params, id: Date.now() });
  localStorage.setItem('asfood_orders', JSON.stringify(orders));
}

/** Affiche l'écran de confirmation succès. */
function showSuccessModal(fn, ln, ph) {
  const modalContent = document.getElementById('modalContent');
  if (!modalContent) return;
  modalContent.innerHTML = `
    <div class="success-modal">
      <span class="success-icon">🎉</span>
      <h3>Commande Confirmée !</h3>
      <p>Merci <strong>${fn} ${ln}</strong> pour votre confiance !</p>
      <p>Votre commande est en cours de préparation.</p>
      <p>📞 Vous serez contacté au <strong>${ph}</strong> sous peu.</p>
      <p class="eta">⏱ Temps estimé : <span>20–30 min</span></p>
      <button class="btn-primary" style="margin-top:30px;width:100%;"
        onclick="closeOrderModal(); resetCart()">
        ✅ Parfait, merci !
      </button>
    </div>
  `;
}
