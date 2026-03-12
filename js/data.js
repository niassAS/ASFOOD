/* ============================================
   data.js — Données du menu ASFOOD
   Lit d'abord localStorage (modifs admin),
   sinon utilise les données par défaut.
   ============================================ */

const defaultMenuData = [
  // --- BURGERS ---
  { id: 1, cat: 'burgers', emoji: '🍔', name: "Burger As' Classic",    desc: "Pain brioché, bœuf haché, salade, tomate, sauce spéciale maison",    price: 2500, badge: 'spicy', img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
  { id: 2, cat: 'burgers', emoji: '🍔', name: "Double Beef Royal",      desc: "Double steak bœuf, cheddar fondu, bacon, oignon caramélisé",         price: 3200, badge: '',      img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80" },
  { id: 3, cat: 'burgers', emoji: '🍔', name: "Burger Poulet Grillé",   desc: "Filet de poulet grillé, avocat, sauce yaourt-menthe",                 price: 2800, badge: 'new',   img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80" },
  { id: 4, cat: 'burgers', emoji: '🍔', name: "Veggie Africain",        desc: "Galette de légumes, poivrons, sauce arachide, salade verte",          price: 2200, badge: 'new',   img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80" },
  // --- PIZZAS ---
  { id: 5, cat: 'pizzas',  emoji: '🍕', name: "Pizza Margherita",       desc: "Tomate, mozzarella, basilic frais, huile d'olive",                    price: 3500, badge: '',      img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80" },
  { id: 6, cat: 'pizzas',  emoji: '🍕', name: "Pizza Africaine",        desc: "Poulet épicé, plantain, sauce yassa, mozzarella",                     price: 4200, badge: 'spicy', img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80" },
  { id: 7, cat: 'pizzas',  emoji: '🍕', name: "Pizza 4 Fromages",       desc: "Mozzarella, emmental, gorgonzola, parmesan",                          price: 4000, badge: '',      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
  // --- TACOS ---
  { id: 8, cat: 'tacos',   emoji: '🌮', name: "Tacos Poulet Rôti",      desc: "Tortilla, poulet rôti, salade, tomate, sauce fromage pimentée",       price: 2000, badge: 'spicy', img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&q=80" },
  { id: 9, cat: 'tacos',   emoji: '🌮', name: "Tacos Bœuf Épicé",       desc: "Bœuf haché épicé, fromage fondu, haricots, coriandre",                price: 2200, badge: '',      img: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=400&q=80" },
  { id:10, cat: 'tacos',   emoji: '🌮', name: "Tacos Mixte XXL",         desc: "Poulet + bœuf, double sauce, extra fromage — format XXL",             price: 2800, badge: 'new',   img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&q=80" },
  // --- FRITES ---
  { id:11, cat: 'frites',  emoji: '🍟', name: "Frites Classiques",      desc: "Pommes de terre fraîches, sel, huile de tournesol",                   price:  800, badge: '',      img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80" },
  { id:12, cat: 'frites',  emoji: '🍟', name: "Frites Épicées",         desc: "Frites assaisonnées paprika, cumin, sel marin",                       price: 1000, badge: 'spicy', img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&q=80" },
  { id:13, cat: 'frites',  emoji: '🍟', name: "Frites Cheezy",          desc: "Frites nappées de sauce fromage fondu maison",                        price: 1200, badge: 'new',   img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80" },
  // --- BOISSONS ---
  { id:14, cat: 'boissons',emoji: '🥤', name: "Coca-Cola",              desc: "Boisson gazeuse rafraîchissante, 50cl",                               price:  500, badge: '',      img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&q=80" },
  { id:15, cat: 'boissons',emoji: '🥤', name: "Fanta Orange",           desc: "Boisson gazeuse à l'orange, 50cl",                                    price:  500, badge: '',      img: "https://images.unsplash.com/photo-1624552184280-9e48b66e0cff?w=400&q=80" },
  { id:16, cat: 'boissons',emoji: '💧', name: "Eau Minérale",           desc: "Eau minérale fraîche, 50cl",                                          price:  300, badge: '',      img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80" },
  { id:17, cat: 'boissons',emoji: '🧃', name: "Jus de Bissap",          desc: "Jus naturel de fleurs d'hibiscus, fait maison",                       price:  700, badge: 'new',   img: "https://images.unsplash.com/photo-1560508180-03f285f67ded?w=400&q=80" },
  { id:18, cat: 'boissons',emoji: '🥤', name: "Jus de Gingembre",       desc: "Gingembre frais pressé, citron, miel — boisson africaine",            price:  800, badge: 'new',   img: "https://images.unsplash.com/photo-1571006682308-d9da26c8d49c?w=400&q=80" },
];

/* ── Charge le menu depuis localStorage (admin) ou défaut ── */
function loadMenuData() {
  // Menu complet modifié par l'admin
  const saved = localStorage.getItem('asfood_menu');
  let menu = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultMenuData));

  // Appliquer les prix modifiés par l'admin (clé séparée)
  const prices   = JSON.parse(localStorage.getItem('asfood_prices')   || '{}');
  const disabled = JSON.parse(localStorage.getItem('asfood_disabled') || '[]');

  return menu
    .map(item => ({
      ...item,
      price:    prices[item.id]    !== undefined ? Number(prices[item.id])   : item.price,
      disabled: disabled.includes(item.id),
    }))
    .filter(item => !item.disabled); // On n'affiche que les articles actifs
}

/* menuData exposé globalement, rechargé à chaque appel */
let menuData = loadMenuData();

/* ── Promo du Jour — lit localStorage en priorité ── */
function loadPromoData() {
  const saved = localStorage.getItem('asfood_promo');
  if (saved) {
    try {
      const p = JSON.parse(saved);
      return {
        id:       'promo',
        name:     p.title  || 'Menu Royal Africain 🦁',
        emoji:    '🎉',
        price:    Number(p.price)    || 6500,
        original: Number(p.original) || 9000,
        desc:     p.desc   || '',
        active:   p.active !== false, // true par défaut
        img:      "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=80"
      };
    } catch(e) {}
  }
  return {
    id: 'promo', name: 'Menu Royal Africain 🦁', emoji: '🎉',
    price: 6500, original: 9000, active: true,
    img: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=80"
  };
}

let promoItem = loadPromoData();
