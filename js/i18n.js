/* ============================================
   i18n.js — Système multilingue ASFOOD
   Langues : Français, Anglais, Arabe, Espagnol
   ============================================ */

const LANGS = {
  fr: { flag: '🇫🇷', name: 'Français', dir: 'ltr' },
  en: { flag: '🇬🇧', name: 'English',  dir: 'ltr' },
  ar: { flag: '🇸🇦', name: 'العربية',  dir: 'rtl' },
  es: { flag: '🇪🇸', name: 'Español',  dir: 'ltr' },
};

const TRANSLATIONS = {

  /* ── NAV ── */
  'nav.promo':   { fr:'🔥 Promo',    en:'🔥 Promo',      ar:'🔥 عروض',       es:'🔥 Promo'    },
  'nav.menu':    { fr:'Menu',        en:'Menu',           ar:'القائمة',        es:'Menú'        },
  'nav.about':   { fr:'À propos',    en:'About',          ar:'عن المطعم',      es:'Nosotros'    },
  'nav.contact': { fr:'Contact',     en:'Contact',        ar:'اتصل بنا',       es:'Contacto'    },

  /* ── HERO ── */
  'hero.tag':       { fr:'🌍 Fast Food Africain',        en:'🌍 African Fast Food',          ar:'🌍 وجبات أفريقية سريعة',      es:'🌍 Comida Rápida Africana'    },
  'hero.title1':    { fr:'LA SAVEUR',                    en:'THE TASTE',                     ar:'نكهة',                        es:'EL SABOR'                     },
  'hero.title2':    { fr:'DE L\'AFRIQUE',                en:'OF AFRICA',                     ar:'أفريقيا',                     es:'DE ÁFRICA'                    },
  'hero.subtitle':  { fr:'Burgers, Pizzas, Tacos & plus — livrés en 20 min chrono', en:'Burgers, Pizzas, Tacos & more — delivered in 20 min', ar:'برغر، بيتزا، تاكو والمزيد — توصيل في 20 دقيقة', es:'Burgers, Pizzas, Tacos y más — entregados en 20 min' },
  'hero.btn.order': { fr:'🍔 Commander maintenant',      en:'🍔 Order Now',                  ar:'🍔 اطلب الآن',                es:'🍔 Pedir Ahora'               },
  'hero.btn.menu':  { fr:'📋 Voir le menu',              en:'📋 View Menu',                  ar:'📋 عرض القائمة',              es:'📋 Ver Menú'                  },
  'hero.stat.orders':   { fr:'Commandes / jour',         en:'Orders / day',                  ar:'طلب / يوم',                   es:'Pedidos / día'                },
  'hero.stat.delivery': { fr:'Min de livraison',         en:'Min delivery',                  ar:'دقيقة توصيل',                 es:'Min entrega'                  },
  'hero.stat.rating':   { fr:'Note moyenne',             en:'Average rating',                ar:'التقييم العام',               es:'Valoración media'             },

  /* ── PROMO ── */
  'promo.tag':      { fr:'⚡ Offre Limitée',             en:'⚡ Limited Offer',               ar:'⚡ عرض محدود',               es:'⚡ Oferta Limitada'           },
  'promo.title':    { fr:'PROMO DU JOUR 🔥',             en:'DEAL OF THE DAY 🔥',             ar:'عرض اليوم 🔥',               es:'PROMO DEL DÍA 🔥'            },
  'promo.sub':      { fr:"Une offre exceptionnelle — disponible aujourd'hui seulement !", en:'An exceptional offer — available today only!', ar:'عرض استثنائي — متاح اليوم فقط!', es:'¡Una oferta excepcional — disponible solo hoy!' },
  'promo.expires':  { fr:'Expire dans',                  en:'Expires in',                     ar:'ينتهي خلال',                  es:'Expira en'                   },
  'promo.hours':    { fr:'Heures',                       en:'Hours',                          ar:'ساعات',                       es:'Horas'                       },
  'promo.minutes':  { fr:'Minutes',                      en:'Minutes',                        ar:'دقائق',                       es:'Minutos'                     },
  'promo.seconds':  { fr:'Secondes',                     en:'Seconds',                        ar:'ثواني',                       es:'Segundos'                    },
  'promo.name':     { fr:'MENU ROYAL AFRICAIN 🦁',       en:'ROYAL AFRICAN MEAL 🦁',          ar:'الوجبة الملكية الأفريقية 🦁', es:'MENÚ REAL AFRICANO 🦁'       },
  'promo.desc':     { fr:'Notre menu signature, une explosion de saveurs africaines.', en:'Our signature meal, an explosion of African flavors.', ar:'وجبتنا المميزة، انفجار من النكهات الأفريقية.', es:'Nuestro menú estrella, una explosión de sabores africanos.' },
  'promo.item1':    { fr:"🍔 Double Burger As' (bœuf, sauce pimentée maison)", en:"🍔 Double Burger As' (beef, homemade spicy sauce)", ar:'🍔 برغر مزدوج (لحم بقري، صلصة حارة)', es:"🍔 Doble Burger As' (res, salsa picante casera)" },
  'promo.item2':    { fr:'🍟 Grande portion de Frites maison croustillantes', en:'🍟 Large portion of crispy homemade fries', ar:'🍟 حصة كبيرة من البطاطس المقرمشة', es:'🍟 Porción grande de papas fritas crujientes caseras' },
  'promo.item3':    { fr:'🌮 Tacos épicé au poulet rôti', en:'🌮 Spicy roasted chicken tacos', ar:'🌮 تاكو دجاج مشوي حار', es:'🌮 Tacos picantes de pollo asado' },
  'promo.item4':    { fr:'🥤 1 Soda 50cl au choix (Coca, Fanta ou Sprite)', en:'🥤 1 Soda 50cl of your choice (Coke, Fanta or Sprite)', ar:'🥤 مشروب غازي 50 سل (كوكا أو فانتا)', es:'🥤 1 Refresco 50cl a elegir (Coca, Fanta o Sprite)' },
  'promo.item5':    { fr:'🍕 1 Pizza mini individuelle (mozzarella + chorizo)', en:'🍕 1 Individual mini pizza (mozzarella + chorizo)', ar:'🍕 بيتزا فردية صغيرة (موتزاريلا + شوريثو)', es:'🍕 1 Pizza mini individual (mozzarella + chorizo)' },
  'promo.instead':  { fr:'Au lieu de',                   en:'Instead of',                     ar:'بدلاً من',                    es:'En lugar de'                 },
  'promo.saving':   { fr:'économie',                     en:'savings',                        ar:'توفير',                       es:'ahorro'                      },
  'promo.btn':      { fr:'🛒 Commander ce Menu Promo',   en:'🛒 Order this Promo Meal',       ar:'🛒 اطلب هذه الوجبة',         es:'🛒 Pedir este Menú Promo'    },

  /* ── MENU ── */
  'menu.tag':       { fr:'🍽️ Notre Carte',              en:'🍽️ Our Menu',                   ar:'🍽️ قائمتنا',                es:'🍽️ Nuestra Carta'           },
  'menu.title':     { fr:'NOTRE MENU',                   en:'OUR MENU',                       ar:'قائمة طعامنا',               es:'NUESTRO MENÚ'                },
  'menu.sub':       { fr:'Des produits frais, préparés avec passion chaque jour', en:'Fresh products, prepared with passion every day', ar:'منتجات طازجة محضرة بشغف كل يوم', es:'Productos frescos, preparados con pasión cada día' },
  'menu.search':    { fr:'Rechercher un plat... (burger, pizza, tacos...)', en:'Search a dish... (burger, pizza, tacos...)', ar:'ابحث عن طبق... (برغر، بيتزا...)', es:'Buscar un plato... (burger, pizza, tacos...)' },
  'menu.popular':   { fr:'Recherches populaires :',      en:'Popular searches:',              ar:'عمليات البحث الشائعة:',       es:'Búsquedas populares:'        },
  'menu.all':       { fr:'🌍 Tout voir',                 en:'🌍 All',                         ar:'🌍 الكل',                     es:'🌍 Todo'                     },
  'menu.burgers':   { fr:'🍔 Burgers',                   en:'🍔 Burgers',                     ar:'🍔 برغر',                     es:'🍔 Burgers'                  },
  'menu.pizzas':    { fr:'🍕 Pizzas',                    en:'🍕 Pizzas',                      ar:'🍕 بيتزا',                    es:'🍕 Pizzas'                   },
  'menu.tacos':     { fr:'🌮 Tacos',                     en:'🌮 Tacos',                       ar:'🌮 تاكو',                     es:'🌮 Tacos'                    },
  'menu.frites':    { fr:'🍟 Frites',                    en:'🍟 Fries',                       ar:'🍟 بطاطس',                    es:'🍟 Papas'                    },
  'menu.boissons':  { fr:'🥤 Boissons',                  en:'🥤 Drinks',                      ar:'🥤 مشروبات',                  es:'🥤 Bebidas'                  },
  'menu.fcfa':      { fr:'FCFA',                         en:'FCFA',                           ar:'فرنك',                        es:'FCFA'                        },
  'menu.spicy':     { fr:'🌶 Épicé',                     en:'🌶 Spicy',                       ar:'🌶 حار',                      es:'🌶 Picante'                  },
  'menu.new':       { fr:'✨ Nouveau',                   en:'✨ New',                          ar:'✨ جديد',                     es:'✨ Nuevo'                    },

  /* ── WHY ── */
  'why.tag':        { fr:'💎 Nos Engagements',           en:'💎 Our Commitments',             ar:'💎 التزاماتنا',               es:'💎 Nuestros Compromisos'     },
  'why.title':      { fr:'POURQUOI ASFOOD ?',            en:'WHY ASFOOD?',                    ar:'لماذا ASFOOD؟',               es:'¿POR QUÉ ASFOOD?'            },
  'why.fresh.title':    { fr:'100% Frais',               en:'100% Fresh',                     ar:'100% طازج',                   es:'100% Fresco'                 },
  'why.fresh.desc':     { fr:'Ingrédients locaux sourcés auprès de producteurs africains de confiance chaque matin.', en:'Local ingredients sourced from trusted African producers every morning.', ar:'مكونات محلية من منتجين أفارقة موثوقين كل صباح.', es:'Ingredientes locales de productores africanos de confianza cada mañana.' },
  'why.delivery.title': { fr:'Livraison Express',        en:'Express Delivery',               ar:'توصيل سريع',                  es:'Entrega Express'             },
  'why.delivery.desc':  { fr:'Votre commande livrée en 20 minutes chrono. Nous respectons votre temps.', en:'Your order delivered in 20 minutes. We respect your time.', ar:'طلبك يُوصَّل في 20 دقيقة. نحترم وقتك.', es:'Tu pedido entregado en 20 minutos. Respetamos tu tiempo.' },
  'why.spices.title':   { fr:'Épices Authentiques',      en:'Authentic Spices',               ar:'توابل أصيلة',                 es:'Especias Auténticas'         },
  'why.spices.desc':    { fr:'Des recettes uniques avec des épices africaines originales pour une saveur incomparable.', en:'Unique recipes with original African spices for an incomparable taste.', ar:'وصفات فريدة بتوابل أفريقية أصيلة لنكهة لا مثيل لها.', es:'Recetas únicas con especias africanas originales para un sabor incomparable.' },
  'why.payment.title':  { fr:'Paiement Facile',          en:'Easy Payment',                   ar:'دفع سهل',                     es:'Pago Fácil'                  },
  'why.payment.desc':   { fr:'Espèces, Mobile Money (Orange, MTN, Wave), carte bancaire. Tous modes acceptés.', en:'Cash, Mobile Money (Orange, MTN, Wave), bank card. All methods accepted.', ar:'نقداً، موبايل موني، بطاقة بنكية. جميع طرق الدفع مقبولة.', es:'Efectivo, Mobile Money (Orange, MTN, Wave), tarjeta. Todos los métodos aceptados.' },

  /* ── AVIS ── */
  'reviews.tag':      { fr:'⭐ Témoignages',             en:'⭐ Reviews',                     ar:'⭐ تقييمات',                  es:'⭐ Opiniones'                },
  'reviews.title':    { fr:'AVIS CLIENTS',               en:'CUSTOMER REVIEWS',               ar:'آراء العملاء',               es:'OPINIONES DE CLIENTES'       },
  'reviews.sub':      { fr:'Ce que disent nos clients',  en:'What our customers say',         ar:'ما يقوله عملاؤنا',            es:'Lo que dicen nuestros clientes' },
  'reviews.empty':    { fr:'Soyez le premier à laisser un avis !', en:'Be the first to leave a review!', ar:'كن أول من يترك تقييماً!', es:'¡Sé el primero en dejar una opinión!' },
  'reviews.form.title':  { fr:'✍️ Laisser un avis',     en:'✍️ Leave a review',              ar:'✍️ اترك تقييماً',            es:'✍️ Dejar una opinión'        },
  'reviews.form.name':   { fr:'Votre prénom *',          en:'Your first name *',              ar:'اسمك *',                      es:'Tu nombre *'                 },
  'reviews.form.dish':   { fr:'Plat commandé',           en:'Dish ordered',                   ar:'الطبق المطلوب',               es:'Plato pedido'                },
  'reviews.form.rating': { fr:'Note *',                  en:'Rating *',                       ar:'التقييم *',                   es:'Puntuación *'                },
  'reviews.form.comment':{ fr:'Commentaire *',           en:'Comment *',                      ar:'تعليق *',                     es:'Comentario *'                },
  'reviews.form.btn':    { fr:'📤 Publier mon avis',     en:'📤 Publish my review',           ar:'📤 نشر تقييمي',              es:'📤 Publicar mi opinión'      },
  'reviews.click':       { fr:'Cliquez pour noter',      en:'Click to rate',                  ar:'انقر للتقييم',               es:'Haz clic para valorar'       },

  /* ── CART ── */
  'cart.title':     { fr:'Mon Panier',                   en:'My Cart',                        ar:'سلة التسوق',                  es:'Mi Carrito'                  },
  'cart.empty':     { fr:'Panier vide',                  en:'Empty cart',                     ar:'السلة فارغة',                 es:'Carrito vacío'               },
  'cart.empty.sub': { fr:'Ajoutez des articles depuis le menu', en:'Add items from the menu', ar:'أضف عناصر من القائمة',        es:'Agrega artículos del menú'   },
  'cart.subtotal':  { fr:'Sous-total',                   en:'Subtotal',                       ar:'المجموع الفرعي',              es:'Subtotal'                    },
  'cart.delivery':  { fr:'Livraison',                    en:'Delivery',                       ar:'التوصيل',                     es:'Envío'                       },
  'cart.total':     { fr:'Total',                        en:'Total',                          ar:'الإجمالي',                    es:'Total'                       },
  'cart.btn.order': { fr:'✅ Passer la commande →',      en:'✅ Place Order →',               ar:'✅ تأكيد الطلب →',            es:'✅ Realizar Pedido →'        },

  /* ── MODAL COMMANDE ── */
  'modal.title':               { fr:'Finaliser la Commande',       en:'Complete my Order',              ar:'إتمام طلبي',                  es:'Finalizar mi Pedido'         },
  'modal.firstname':           { fr:'Prénom *',                    en:'First name *',                   ar:'الاسم الأول *',               es:'Nombre *'                    },
  'modal.lastname':            { fr:'Nom *',                       en:'Last name *',                    ar:'اسم العائلة *',               es:'Apellido *'                  },
  'modal.phone':               { fr:'Téléphone *',                 en:'Phone *',                        ar:'الهاتف *',                    es:'Teléfono *'                  },
  'modal.type':                { fr:'Mode de commande',            en:'Order type',                     ar:'نوع الطلب',                   es:'Tipo de pedido'              },
  'modal.delivery':            { fr:'🛵 Livraison à domicile (+500 FCFA)', en:'🛵 Home delivery (+500 FCFA)', ar:'🛵 توصيل للمنزل (+500 فرنك)', es:'🛵 Entrega a domicilio (+500 FCFA)' },
  'modal.pickup':              { fr:'🏠 Sur place / À emporter',  en:'🏠 Dine-in / Takeaway',         ar:'🏠 في المطعم / استلام',       es:'🏠 En local / Para llevar'   },
  'modal.address':             { fr:'Adresse de livraison *',      en:'Delivery address *',             ar:'عنوان التوصيل *',             es:'Dirección de entrega *'      },
  'modal.payment':             { fr:'Paiement',                    en:'Payment',                        ar:'الدفع',                       es:'Pago'                        },
  'modal.pay.cash':            { fr:'💵 Espèces à la livraison',  en:'💵 Cash on delivery',            ar:'💵 نقداً عند التسليم',        es:'💵 Efectivo al recibir'      },
  'modal.pay.orange':          { fr:'📱 Orange Money',            en:'📱 Orange Money',                ar:'📱 Orange Money',             es:'📱 Orange Money'             },
  'modal.pay.mtn':             { fr:'📱 MTN Mobile Money',        en:'📱 MTN Mobile Money',            ar:'📱 MTN Mobile Money',         es:'📱 MTN Mobile Money'         },
  'modal.pay.wave':            { fr:'📱 Wave',                    en:'📱 Wave',                        ar:'📱 Wave',                     es:'📱 Wave'                     },
  'modal.pay.card':            { fr:'💳 Carte bancaire',          en:'💳 Bank card',                   ar:'💳 بطاقة بنكية',              es:'💳 Tarjeta bancaria'         },
  'modal.notes':               { fr:'Note pour la cuisine (optionnel)', en:'Kitchen note (optional)',  ar:'ملاحظة للمطبخ (اختياري)',     es:'Nota para cocina (opcional)' },
  'modal.total':               { fr:'Total à payer :',             en:'Total to pay:',                  ar:'المبلغ الإجمالي:',            es:'Total a pagar:'              },
  'modal.btn.confirm':         { fr:'🚀 Confirmer & Commander',   en:'🚀 Confirm & Order',             ar:'🚀 تأكيد وإرسال',            es:'🚀 Confirmar y Pedir'        },
  'modal.placeholder.first':   { fr:'Kofi',                       en:'John',                           ar:'محمد',                        es:'Juan'                        },
  'modal.placeholder.last':    { fr:'Mensah',                     en:'Smith',                          ar:'حسن',                         es:'García'                      },
  'modal.placeholder.address': { fr:'Quartier, rue, numéro…',     en:'Street, neighborhood…',          ar:'الحي، الشارع، الرقم…',        es:'Barrio, calle, número…'      },
  'modal.placeholder.notes':   { fr:'Sans oignon, extra sauce…',  en:'No onion, extra sauce…',         ar:'بدون بصل، صلصة إضافية…',      es:'Sin cebolla, extra salsa…'   },

  /* ── FOOTER ── */
  'footer.desc':       { fr:'Le fast-food africain qui réinvente la street food avec authenticité.', en:'The African fast food reinventing street food with authenticity.', ar:'الوجبات السريعة الأفريقية تُعيد اختراع الطعام الشعبي.', es:'La comida rápida africana que reinventa el street food.' },
  'footer.nav':        { fr:'Navigation',                en:'Navigation',                     ar:'التنقل',                      es:'Navegación'                  },
  'footer.contact':    { fr:'Contact',                   en:'Contact',                        ar:'اتصل بنا',                    es:'Contacto'                    },
  'footer.delivery':   { fr:'Livraison',                 en:'Delivery',                       ar:'التوصيل',                     es:'Envío'                       },
  'footer.partners':   { fr:'Partenariats',              en:'Partnerships',                   ar:'الشراكات',                    es:'Asociaciones'                },
  'footer.address':    { fr:'Rue des Saveurs, Dakar',    en:'Flavors Street, Dakar',          ar:'شارع النكهات، داكار',         es:'Calle de los Sabores, Dakar' },
  'footer.hours.week': { fr:'Lun–Sam : 10h–23h',         en:'Mon–Sat: 10am–11pm',             ar:'الاثنين–السبت: 10ص–11م',      es:'Lun–Sáb: 10h–23h'           },
  'footer.hours.sun':  { fr:'Dim : 11h–21h',             en:'Sun: 11am–9pm',                  ar:'الأحد: 11ص–9م',               es:'Dom: 11h–21h'                },
  'footer.tagline':    { fr:'Fast Food Africain',        en:'African Fast Food',              ar:'وجبات أفريقية سريعة',         es:'Comida Rápida Africana'      },
  'footer.rights':     { fr:'Tous droits réservés.',     en:'All rights reserved.',           ar:'جميع الحقوق محفوظة.',        es:'Todos los derechos reservados.' },

  /* ── REVIEWS placeholders ── */
  'reviews.form.dish.placeholder': { fr:"Ex: Burger As' Classic", en:'Ex: Classic Burger',    ar:'مثال: برغر كلاسيك',           es:'Ej: Burger Clásico'          },
  'reviews.form.placeholder':      { fr:'Partagez votre expérience ASFOOD…', en:'Share your ASFOOD experience…', ar:'شارك تجربتك مع ASFOOD…', es:'Comparte tu experiencia en ASFOOD…' },
};

/* ══════════════════════════════════════════
   MOTEUR I18N
══════════════════════════════════════════ */

let currentLang = localStorage.getItem('asfood_lang') || 'fr';

/** Traduit une clé dans la langue courante. */
function t(key) {
  const entry = TRANSLATIONS[key];
  if (!entry) return key;
  return entry[currentLang] || entry['fr'] || key;
}

/** Applique toutes les traductions sur la page. */
function applyTranslations() {
  // Textes simples
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });

  // Direction RTL pour l'arabe
  const isRTL = LANGS[currentLang]?.dir === 'rtl';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', currentLang);
  document.body.style.textAlign = isRTL ? 'right' : 'left';

  // Mettre à jour le sélecteur actif
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

/** Change la langue et recharge les traductions. */
function setLang(lang) {
  if (!LANGS[lang]) return;
  currentLang = lang;
  localStorage.setItem('asfood_lang', lang);
  applyTranslations();

  // Fermer le dropdown
  const dropdown = document.getElementById('langDropdown');
  if (dropdown) dropdown.classList.remove('open');
}

/** Ouvre/ferme le dropdown langue. */
function toggleLangDropdown() {
  const dropdown = document.getElementById('langDropdown');
  if (dropdown) dropdown.classList.toggle('open');
}

// Fermer le dropdown en cliquant ailleurs
document.addEventListener('click', e => {
  if (!e.target.closest('.lang-selector')) {
    const dropdown = document.getElementById('langDropdown');
    if (dropdown) dropdown.classList.remove('open');
  }
});

/** Génère le HTML du sélecteur de langue. */
function buildLangSelector() {
  const wrap = document.getElementById('langSelectorWrap');
  if (!wrap) return;

  const current = LANGS[currentLang];
  wrap.innerHTML = `
    <div class="lang-selector">
      <button class="lang-current" onclick="toggleLangDropdown()">
        <span>${current.flag}</span>
        <span class="lang-name">${current.name}</span>
        <span class="lang-arrow">▾</span>
      </button>
      <div class="lang-dropdown" id="langDropdown">
        ${Object.entries(LANGS).map(([code, info]) => `
          <button class="lang-btn ${code === currentLang ? 'active' : ''}"
                  data-lang="${code}"
                  onclick="setLang('${code}')">
            <span>${info.flag}</span>
            <span>${info.name}</span>
            ${code === currentLang ? '<span class="lang-check">✓</span>' : ''}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

/** Init — appelé après chargement des partials. */
function initI18n() {
  buildLangSelector();
  applyTranslations();
}
