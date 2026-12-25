/* ORVYA — haut de page (bandeau, en-tete, hero) : donnees et gabarits partages.
 * Utilise par build.js (dist/shell.html -> head EasyOrders) et orvya.js.
 */
var OVS = (function () {
  var CDN = 'https://files.easy-orders.net/';
  var WA = 'https://wa.me/212769316636';
  var S = {
    CDN: CDN,
    WA: WA,
    WA_TRACK: WA + '?text=' + encodeURIComponent('Bonjour, je souhaite suivre ma commande.'),
    LOGO: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.0.2/assets/orvya-logo-30050e.webp',
    // 2026-12-22 : nouvelle photo du hero (« Hero Image.jpg » du dossier projet), non retournee, cadree serree sur les bijoux,
    // photo entiere sur ordinateur, fond de la photo prolonge a gauche pour le texte (tools/hero-2026-12-22.py). La photo du 2026-12-08 reste pour « À porter ensemble » (fiche produit).
    HERO: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-1600.webp',
    HERO_SRCSET: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-1000.webp 1000w, https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-1600.webp 1600w, https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-2400.webp 2400w',
    HERO_SIZES: '100vw',
    HERO_BASE: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-',
    // Telephone et tablette (< 1024 px) : gros plan vertical sur les bijoux (meme photo, recadree).
    HERO_M_SRCSET: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-m-720.webp 720w, https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.1.0/assets/orvya-hero-2026-12-22-m-1040.webp 1040w',
    PAIR: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v2.0.0/assets/orvya-hero-2026-12-1600.webp',
    CATS: {
      bijoux: { name: 'Tous les bijoux', img: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.12/assets/orvya-categorie-bijoux-800x1000.webp' },
      bagues: { name: 'Bagues', img: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.12/assets/orvya-categorie-bagues-800x1000.webp' },
      colliers: { name: 'Colliers', img: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.12/assets/orvya-categorie-colliers-800x1000.webp' },
      bracelets: { name: 'Bracelets', img: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.13/assets/orvya-categorie-bracelets-still-800x1000.webp' },
      'boucles-oreilles': { name: 'Boucles d’oreilles', img: 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.13/assets/orvya-categorie-boucles-oreilles-still-800x1000.webp' }
    },
    ORDER: ['bagues', 'colliers', 'bracelets', 'boucles-oreilles'],
    PAGES: { livraison: '/pages/shipping-policy', retours: '/pages/refund-policy', garantie: '/pages/garantie', confidentialite: '/pages/privacy-policy', conditions: '/pages/terms-and-conditions', faq: '/pages/faq', contact: '/pages/contact', mentions: '/pages/mentions-legales', cookies: '/pages/cookies' },
    I: {
      arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 6l-6 6 6 6"/></svg>',
      right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 6l6 6-6 6"/></svg>',
      heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
      bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
      truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',
      cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="6.5" width="18" height="11" rx="0"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/></svg>',
      box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 8L12 4l8.5 4v8L12 20l-8.5-4z"/><path d="M3.5 8L12 12l8.5-4M12 12v8"/></svg>',
      swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/></svg>',
      shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3l7 3v5.5c0 4.4-3 7.7-7 9.5-4-1.8-7-5.1-7-9.5V6z"/><path d="M9 12l2 2 4-4"/></svg>',
      drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3.5s6 6.6 6 10.7a6 6 0 01-12 0C6 10.1 12 3.5 12 3.5z"/></svg>',
      search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
      close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg>',
      chev: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 4.5l4 4 4-4"/></svg>',
      menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
      user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/></svg>',
      ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="3.5" width="17" height="17" rx="0"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>',
      fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 8.5h2.5V5H14a3.5 3.5 0 00-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 01.5-.5z"/></svg>',
      tt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 3v11.5a3.5 3.5 0 11-3-3.46M14 3c.5 2.6 2.3 4.4 5 4.6"/></svg>',
      plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>',
      minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14"/></svg>',
      phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 005.2 5.2l1.3-2 4 1.5v3a2 2 0 01-2.2 2A16 16 0 014.5 5.7a2 2 0 012-2.2z"/></svg>',
      filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
      star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/></svg>',
      wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20l1.2-3.8A8 8 0 1112 20a8 8 0 01-4-1.1L4 20z"/><path d="M9 8.8c0 3 2.3 6 5.6 6.4l1-1.3-1.8-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-1.8-1.2 1z"/></svg>',
      lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="10" width="14" height="10" rx="0"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
      trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M7 7l1 12a1 1 0 001 1h6a1 1 0 001-1l1-12"/></svg>',
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1z"/></svg>',
      gridIco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="6" height="6" rx="0"/><rect x="14" y="4" width="6" height="6" rx="0"/><rect x="4" y="14" width="6" height="6" rx="0"/><rect x="14" y="14" width="6" height="6" rx="0"/></svg>',
      listIco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/></svg>',
      gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="8" width="18" height="4" rx="0"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3-5-3-5-1s3.5 1 5 1zm0 0c1.5-3 5-3 5-1s-3.5 1-5 1z"/></svg>',
      clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/></svg>',
      mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5.5" width="18" height="13" rx="0"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
      gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l-2 5 5 11 5-11-2-5"/></svg>',
      ringIco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="14" r="6"/><path d="M9.5 7.5L12 4l2.5 3.5"/></svg>',
      neckIco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5c0 7 4 11 7 11s7-4 7-11"/><circle cx="12" cy="18" r="2"/></svg>',
      bracIco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="12" rx="8" ry="5" transform="rotate(-25 12 12)"/></svg>',
      earIco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="14" r="3.5"/><circle cx="16" cy="14" r="3.5"/><path d="M8 10.5V7M16 10.5V7"/></svg>'
    }
  };
  S.view = function (p) {
    p = p.replace(/\/+$/, '');
    return /^\/collections\/(bijoux|bagues|colliers|bracelets|boucles-oreilles)$/.test(p) ? 'collection' : /^\/products\/[^\/]+$/.test(p) ? 'product' :
      p === '/search' ? 'search' : p === '/wishlist' ? 'favorites' : /^\/pages\/[^\/]+$/.test(p) ? 'info' : p === '/cart' ? 'cart' : p === '/thanks' ? 'thanks' : '';
  };
  var I = S.I, P = S.PAGES;
  function ext(h) { return /^https:/.test(h) ? ' target="_blank" rel="noopener"' : ''; }

  S.top = function () {
    var help = [['Livraison', P.livraison], ['Retours &amp; échanges', P.retours], ['Garantie', P.garantie], ['Questions fréquentes', P.faq], ['Suivre ma commande', S.WA_TRACK], ['Nous contacter', P.contact]];
    return '<div class="ov ov-top" id="ov-top">' +
      '<div class="annonce" role="region" aria-label="Livraison offerte partout au Maroc. Paiement à la livraison."><div class="annonce__track" aria-hidden="true">' +
        (function () { var one = '<span class="annonce__item annonce__item--truck">Livraison offerte partout au Maroc</span><span class="annonce__sep"></span>' +
          '<span class="annonce__item annonce__item--lock">Paiement à la livraison</span><span class="annonce__sep"></span>', seq = '<div class="annonce__seq">' + one + one + one + one + one + '</div>';
          return seq + seq; })() + '</div></div>' +
      '<header class="header" id="ov-header"><div class="wrap header__bar">' +
        '<div class="header__left"><button class="icon-btn menu-btn" data-open="ov-menu" aria-label="Ouvrir le menu" aria-controls="ov-menu" aria-expanded="false">' + I.menu + '</button>' +
        '<button class="icon-btn search-btn" data-open="ov-search" aria-label="Rechercher">' + I.search + '</button></div>' +
        '<a class="logo" href="/" aria-label="ORVYA, accueil"><img src="' + S.LOGO + '" alt="ORVYA" width="89" height="30"></a>' +
        '<nav class="nav" aria-label="Navigation principale"><a href="/collections/bijoux" data-nav="bijoux">Tous les bijoux</a>' +
          S.ORDER.map(function (k) { return '<a href="/collections/' + k + '" data-nav="' + k + '">' + S.CATS[k].name + '</a>'; }).join('') +
          '<div class="nav__drop"><button aria-haspopup="true">Aide ' + I.chev + '</button><div class="dropdown" role="menu">' +
          help.map(function (h) { return '<a href="' + h[1] + '" role="menuitem"' + ext(h[1]) + '>' + h[0] + '</a>'; }).join('') + '</div></div></nav>' +
        '<div class="header__right">' +
          '<button class="icon-btn hide-sm" data-open="ov-search" aria-label="Rechercher">' + I.search + '</button>' +
          '<a class="icon-btn" href="/wishlist" aria-label="Mes favoris">' + I.heart + '<span class="count" id="ov-fav-count">0</span></a>' +
          '<button class="icon-btn" id="ov-cart-btn" data-open="ov-cart" aria-label="Ouvrir le panier" aria-controls="ov-cart" aria-expanded="false">' + I.bag + '<span class="count" id="ov-cart-count">0</span></button>' +
        '</div></div></header></div>';
  };

  S.hero = function () {
    return '<section class="hero">' +
      '<div class="hero__bg"><picture><source media="(max-width: 1023px)" srcset="' + S.HERO_M_SRCSET + '" sizes="100vw" width="1040" height="1512"><img src="' + S.HERO + '" srcset="' + S.HERO_SRCSET + '" sizes="' + S.HERO_SIZES + '" width="1600" height="700" alt="Femme souriante portant des colliers, des bagues et des créoles dorés" fetchpriority="high" decoding="sync"></picture></div>' +
      '<div class="wrap hero__grid"><div class="hero__text">' +
      '<p class="eyebrow hero-in" style="--d:0">Acier inoxydable · finition dorée</p>' +
      '<h1 class="display hero-in" style="--d:1">L’éclat qui<br>vous <em>ressemble</em></h1>' +
      '<p class="lead hero-in" style="--d:2">Des créations élégantes et intemporelles pour sublimer chaque instant de votre vie.</p>' +
      '<div class="hero__cta hero-in" style="--d:3"><a class="btn" href="/collections/bijoux">Découvrir la collection ' + I.arrow + '</a></div></div></div></section>';
  };

  S.preload = function () {
    var js = '!function(d){var p=location.pathname;function pre(h,s,z,m){var l=d.createElement("link");l.rel="preload";l.as="image";l.href=h;if(m)l.media=m;' +
      'if(s){l.setAttribute("imagesrcset",s);l.setAttribute("imagesizes",z)}l.setAttribute("fetchpriority","high");d.head.appendChild(l)}' +
      // adresse commune des photos ecrite une seule fois (le head code EasyOrders est limite a ~58,8 Ko)
      'if(p==="/"){var b="' + S.HERO_BASE + '";pre(b+"1600.webp",b+"1000.webp 1000w, "+b+"1600.webp 1600w, "+b+"2400.webp 2400w","100vw","(min-width: 1024px)");pre(b+"m-720.webp",b+"m-720.webp 720w, "+b+"m-1040.webp 1040w","100vw","(max-width: 1023px)")}' +
      'else if(p.indexOf("/products/")===0){var o=d.querySelector(\'meta[property="og:image"]\'),u=o&&o.getAttribute("content");if(u&&/^https:\\/\\//.test(u))pre(u)}}(document);';
    return '<script async src="data:text/javascript;base64,' + Buffer.from(js, 'utf8').toString('base64') + '"></script>';
  };

  /* Fiche produit : la photo principale est posee tout de suite, au bon endroit, sans attendre le script du theme (mobile). */
  S.EARLY = 'var o=d.querySelector(\'meta[property="og:image"]\');if(v==="product"&&o)t.insertAdjacentHTML("beforeend",\'<main class="ov-page ov-pre" id="ov-page" tabindex="-1"><div class="wrap"><div class="g-slide"><img src="\'+o.content+\'" alt="" fetchpriority="high"></div></div></main>\');';
  /* La feuille style.css d'EasyOrders (50 Ko, inutile a nos pages) bloquait la lecture de la page : elle se charge a cote. */
  S.LATECSS = 'if(/ov-(home|v-(product|collection))/.test(r.className))new MutationObserver(function(m,b){var l=d.querySelector(\'link[href*="//files.easy-orders"][href$="style.css"]\'),c;if(l){b.disconnect();c=l.cloneNode();c.media="print";c.onload=function(){c.media="all"};l.replaceWith(c)}}).observe(r,{childList:!0,subtree:!0});';
  S.staticShell = function () {
    return S.top() + '<template id="ov-hero-tpl"><main class="ov-home" id="ov-main">' + S.hero() + '</main></template>' +
      '<script>!function(){var d=document,r=d.documentElement,t=d.getElementById("ov-top"),p=location.pathname;' +
      'if(/[?&]ov=0/.test(location.search)||p.indexOf("/home-builder")===0){t.parentNode.removeChild(t);return}' +
      'r.classList.add("ov-on");if(p.indexOf("/checkout")===0)r.classList.add("ov-is-checkout");' +
      'var v=(' + String(S.view).replace(/\s+/g, ' ') + ')(p);if(v)r.classList.add("ov-view","ov-v-"+v);if(p==="/"){r.classList.add("ov-home");t.appendChild(d.getElementById("ov-hero-tpl").content.cloneNode(true))}' + S.EARLY + S.LATECSS + '}();</script>';
  };
  return S;
})();
if (typeof module === 'object' && module.exports) module.exports = OVS;
