/* ORVYA — design « L'heure dorée » v2 sur la boutique EasyOrders.
 * Regle React : rien n'est ajoute DANS #__next avant l'hydratation.
 */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  if (w.__ovTheme || location.pathname.indexOf('/home-builder') === 0 || (/[?&]ov=0/.test(location.search) && !w.__ovTest)) return;
  w.__ovTheme = 1;
  var next = d.getElementById('__next');
  if (!next || !d.body) return;

  /* ---------- 1. Donnees fixes ---------- */
  var API = 'https://api.easy-orders.net/api/v1/';
  var CDN = OVS.CDN, WA = OVS.WA, WA_TRACK = OVS.WA_TRACK, LOGO = OVS.LOGO, CATS = OVS.CATS, ORDER = OVS.ORDER, PAGES = OVS.PAGES, I = OVS.I;
  var ASSETS = w.OV_ASSETS || (d.currentScript && d.currentScript.src || '').replace(/dist\/orvya\.min\.js.*$/, 'assets/');
  var GIFT_IMG = 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.14/assets/orvya-edito-cadeau-800x1000.webp';
  var EDITO_IMG = 'https://cdn.jsdelivr.net/gh/orvyamaroc/orvya-theme@v1.1.14/assets/orvya-edito-quotidien-800x1000.webp';
  var INTRO = {
    bijoux: 'Bagues, colliers, bracelets et boucles d’oreilles en acier inoxydable 316L à finition dorée PVD.',
    bagues: 'Des bagues fines, à porter seules ou à accumuler.',
    colliers: 'Chaînes délicates et pendentifs qui illuminent le décolleté.',
    bracelets: 'Chaînes fines et détails lumineux pour le poignet.',
    'boucles-oreilles': 'Créoles et boucles serties pour éclairer le visage.'
  };
  var FAQ = [
    ['Quels sont les délais de livraison ?', 'Après confirmation de votre commande par téléphone, votre bijou vous parvient en 2 à 4 jours ouvrés selon votre ville. La livraison est offerte partout au Maroc.'],
    ['Comment se fait le paiement ?', 'En espèces, à la livraison. Aucun paiement à l’avance.'],
    ['Puis-je ouvrir le colis avant de payer ?', 'Bien sûr. Ouvrez votre colis et découvrez votre bijou avant de régler.'],
    ['Comment entretenir mes bijoux ?', 'Rangez-les à l’abri de l’humidité et évitez le contact direct avec le parfum et les crèmes pour préserver leur éclat.'],
    ['Puis-je échanger ou retourner un bijou ?', 'Oui, sous 7 jours après réception, si le bijou est non porté, non endommagé et dans son emballage d’origine.'],
    ['Mes bijoux sont-ils garantis ?', 'Oui, 2 ans. Si la finition dorée se dégrade dans des conditions d’utilisation normales, nous échangeons votre bijou gratuitement.']
  ];
  var TAG_LABEL = { zircon: 'Zircon', perles: 'Perles' };

  /* ---------- 2. Utilitaires ---------- */
  var reduceMq = w.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced() { return reduceMq.matches; }
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('fr-FR') + ' MAD'; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' '); }
  function plural(n, one, many) { return n + ' ' + (n > 1 ? many : one); }
  function img(src, alt, cls, extra, eager) { return '<img src="' + src + '" alt="' + esc(alt) + '" class="fade-img ' + (cls || '') + '" loading="' + (eager ? 'eager" fetchpriority="high' : 'lazy') + '" decoding="async" ' + (extra || '') + '>'; }
  function el(html) { var t = d.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function split(s) {
    var it = false, n = 0;
    return s.split(' ').map(function (tok) {
      var x = tok;
      if (x.indexOf('[[') === 0) { it = true; x = x.slice(2); }
      var end = /\]\]$/.test(x); if (end) x = x.slice(0, -2);
      var h = it ? '<em>' + x + '</em>' : x;
      if (end) it = false;
      return '<span class="w"><span style="--wi:' + (n++) + '">' + h + '</span></span>';
    }).join(' ');
  }
  function path() { return location.pathname.replace(/\/+$/, '') || '/'; }
  function nextData() { try { return w.__ovND || (w.__ovND = JSON.parse(d.getElementById('__NEXT_DATA__').textContent)); } catch (e) { return null; } }
  function waitFor(fn, ms) {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function loop() { var v = fn(); if (v || Date.now() - t0 > ms) return res(v); setTimeout(loop, 60); })();
    });
  }
  function crumbs(list) {
    return '<nav class="crumbs" aria-label="Fil d’Ariane">' + list.map(function (c, i) {
      return i < list.length - 1 ? '<a href="' + c[1] + '">' + (i === 0 ? I.home + ' ' : '') + c[0] + '</a><span aria-hidden="true">›</span>' : '<span aria-current="page">' + c[0] + '</span>';
    }).join('') + '</nav>';
  }
  function textOf(html) { var t = d.createElement('template'); t.innerHTML = html || ''; return t.content; }

  /* ---------- 3. En-tete et bandeau ---------- */
  var top = d.getElementById('ov-top');
  if (!top) { top = el(OVS.top()); d.body.insertBefore(top, next); }
  if (next.contains(top) && w.MutationObserver) new MutationObserver(function () {
    if (top.isConnected) return;
    d.body.insertBefore(top, next); root.classList.add('ov-out');
  }).observe(next, { childList: true, subtree: true });
  root.classList.add('ov-on');
  if (!root.getAttribute('lang')) root.setAttribute('lang', 'fr');
  var header = $('#ov-header', top);
  var hdrSp = d.createElement('div');
  hdrSp.className = 'ov-hdr-sp'; hdrSp.setAttribute('aria-hidden', 'true');
  header.parentNode.insertBefore(hdrSp, header);
  var hdrFixed = false, hdrTick = false;
  function hdrPin() {
    hdrTick = false;
    var fix = hdrSp.offsetParent !== null && scrollY > hdrSp.getBoundingClientRect().top + scrollY;
    hdrSp.style.height = fix ? header.offsetHeight + 'px' : '0px';
    if (fix !== hdrFixed) { hdrFixed = fix; root.classList.toggle('ov-hdr-fix', fix); }
  }
  function hdrQueue() { if (!hdrTick) { hdrTick = true; requestAnimationFrame(hdrPin); } }
  addEventListener('scroll', hdrQueue, { passive: true });
  addEventListener('resize', hdrQueue);
  hdrQueue();

  /* ---------- 4. Gabarits ---------- */
  function trustStrip() {
    return '<section class="trust" aria-label="Nos engagements"><div class="wrap">' +
      '<div class="trust__item">' + I.gem + '<div><strong>Acier inoxydable 316L</strong><small>Finition dorée PVD</small></div></div>' +
      '<div class="trust__item">' + I.truck + '<div><strong>Livraison offerte</strong><small>Partout au Maroc</small></div></div>' +
      '<div class="trust__item">' + I.swap + '<div><strong>Retours sous 7 jours</strong><small>Bijou non porté</small></div></div>' +
      '<div class="trust__item">' + I.shield + '<div><strong>Paiement à la livraison</strong><small>Ouvrez avant de payer</small></div></div>' +
    '</div></section>';
  }
  function acc(title, body, open) {
    return '<div class="acc' + (open ? ' is-open' : '') + '"><button class="acc__btn" aria-expanded="' + !!open + '">' + title + '<span class="acc__ico" aria-hidden="true"></span></button><div class="acc__panel"><div class="acc__inner"><div class="acc__content">' + body + '</div></div></div></div>';
  }
  function catCard(k, i) {
    return '<a class="cat-card" href="/collections/' + k + '" data-rv style="--i:' + i + '">' + img(CATS[k].img, CATS[k].name) +
      '<div class="cat-card__copy"><h3 class="cat-card__name">' + CATS[k].name + '</h3><span class="cat-card__meta">Découvrir ' + I.arrow + '</span></div></a>';
  }
  function favOn(id) { return wishIds().indexOf(id) >= 0; }
  function card(p, i, eager) {
    var on = favOn(p.id);
    return '<article class="card" data-rv style="--i:' + (i % 4) + '" data-fly-root><div class="card__fig">' +
      '<a class="card__media" href="/products/' + p.slug + '" tabindex="-1" aria-hidden="true">' + img(p.img, p.name, 'card__img', '', eager === true) + '</a>' +
      (p.oldPrice && p.oldPrice > p.price ? '<span class="badge">-' + Math.round((1 - p.price / p.oldPrice) * 100) + '%</span>' : '') +
      '<button class="fav' + (on ? ' is-on' : '') + '" data-fav="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Retirer des' : 'Ajouter aux') + ' favoris : ' + esc(p.name) + '">' + I.heart + '</button></div>' +
      '<div class="card__body"><p class="card__cat">' + esc(p.cat) + '</p><h3 class="card__name"><a href="/products/' + p.slug + '">' + esc(p.name) + '</a></h3>' +
      '<div class="card__foot"><div class="card__meta"><p class="card__price">' + fmt(p.price) + (p.oldPrice && p.oldPrice > p.price ? '<s>' + fmt(p.oldPrice) + '</s>' : '') + '</p></div>' +
      '<button class="card__quick" data-add="' + p.slug + '" aria-label="Ajouter au panier : ' + esc(p.name) + '">' + I.bag + '</button></div></div></article>';
  }
  function skelCard() { return '<div aria-hidden="true"><div class="skel" style="aspect-ratio:4/4.6"></div><div class="skel" style="height:10px;width:40%;margin-top:12px"></div><div class="skel" style="height:16px;width:75%;margin-top:8px"></div><div class="skel" style="height:14px;width:35%;margin-top:8px"></div></div>'; }
  function catChips() { return '<div class="chips">' + ORDER.map(function (k) { return '<a class="chip" href="/collections/' + k + '">' + CATS[k].name + '</a>'; }).join('') + '</div>'; }
  function emptyCart() {
    return '<div class="empty" style="padding:40px 8px"><div class="empty__ico">' + I.bag + '</div><h2>Votre panier est vide</h2><p>Laissez-vous tenter par nos pièces signature.</p>' + catChips() + '</div>';
  }

  /* ---------- 5. Donnees de la boutique (API publique EasyOrders) ---------- */
  var dataP = null;
  function tagsOf(s) { s = norm(s); var t = []; if (s.indexOf('zircon') >= 0) t.push('zircon'); if (s.indexOf('perle') >= 0) t.push('perles'); return t; }
  function catOf(cats) {
    var c = (cats || []).filter(function (c) { return c.slug !== 'bijoux'; })[0];
    return { slug: c ? c.slug : '', name: c ? (CATS[c.slug] ? CATS[c.slug].name : c.name) : '' };
  }
  function data() {
    if (dataP) return dataP;
    function get(u) { return fetch(API + u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (j) { return Array.isArray(j) ? j : (j.data || []); }); }
    dataP = get('products?fields=id,name,price,sale_price,slug,thumb,position,hidden,created_at,description,categories,quantity,track_stock,disable_orders_for_no_stock&join=categories&limit=200&sort=position,desc').then(function (list) {
      return list.filter(function (p) { return !p.hidden; }).map(function (p, i) {
        var c = catOf(p.categories), txt = textOf(p.description).textContent;
        var pr = p.sale_price && p.sale_price < p.price ? p.sale_price : p.price;
        var oldP = p.sale_price && p.sale_price < p.price ? p.price : 0;
        return { id: p.id, name: p.name, slug: p.slug, price: pr, oldPrice: oldP, img: p.thumb, catSlug: c.slug, cat: c.name, rank: i, date: p.created_at || '', descHtml: p.description || '', text: txt, tags: tagsOf(p.name + ' ' + txt), inStock: !(p.track_stock && p.disable_orders_for_no_stock && p.quantity <= 0) };
      });
    }).catch(function () { return []; });
    return dataP;
  }
  function bySlug(list, slug) { return list.filter(function (p) { return p.slug === slug; })[0]; }

  /* ---------- 6. Accueil ---------- */
  var home = null;
  function homeRest() {
    var catsHome = ['bagues', 'boucles-oreilles', 'colliers', 'bracelets'];
    return trustStrip() +
      '<section class="section" id="ov-collections"><div class="wrap"><div class="section-head"><div><p class="eyebrow" data-rv>Nos collections</p><h2 class="h2 split" data-rv>' + split('Trouvez votre [[pièce idéale]]') + '</h2></div><a class="link-arrow" href="/collections/bijoux">Voir toutes les collections ' + I.arrow + '</a></div>' +
        '<div class="cat-grid">' + catsHome.map(catCard).join('') + '</div></div></section>' +
      '<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><div><p class="eyebrow" data-rv>Nos essentiels</p><h2 class="h2 split" data-rv>' + split('Nos essentiels [[dorés]]') + '</h2></div><a class="link-arrow" href="/collections/bijoux">Voir toute la collection ' + I.arrow + '</a></div>' +
        '<div id="ov-signature" class="grid grid--4">' + [0, 1, 2, 3].map(skelCard).join('') + '</div></div></section>' +
      '<section class="section" style="padding-top:0"><div class="wrap edito">' +
        '<div class="edito__media" data-rv>' + img(EDITO_IMG, 'Bracelet jonc doré dans une coupelle en céramique') + '</div>' +
        '<div class="edito__copy"><p class="eyebrow" data-rv>Notre histoire</p><h2 class="h2 split" data-rv>' + split('L’élégance [[au quotidien]]') + '</h2>' +
          '<p class="lead" data-rv>Chez ORVYA, nous sélectionnons des bijoux qui allient raffinement, qualité et intemporalité. Des pièces pensées pour vous accompagner du matin au soir.</p>' +
          '<a class="btn btn--ghost" style="margin-top:22px" href="' + PAGES.garantie + '">Découvrir nos engagements ' + I.arrow + '</a></div>' +
        '<ul class="engagements">' +
          '<li data-rv style="--i:0"><span class="engagements__ico">' + I.drop + '</span><div><strong>Acier inoxydable 316L</strong><span>Finition dorée PVD qui résiste à l’eau.</span></div></li>' +
          '<li data-rv style="--i:1"><span class="engagements__ico">' + I.shield + '</span><div><strong>Garantie 2 ans</strong><span>Échange gratuit si la finition se dégrade en usage normal.</span></div></li>' +
          '<li data-rv style="--i:2"><span class="engagements__ico">' + I.box + '</span><div><strong>Ouvrez avant de payer</strong><span>Découvrez votre bijou avant de régler.</span></div></li>' +
        '</ul></div></section>' +
      '<section class="section" style="padding-top:0"><div class="wrap"><div class="section-head"><div><p class="eyebrow" data-rv>FAQ</p><h2 class="h2 split" data-rv>' + split('Tout savoir avant [[de commander]]') + '</h2></div><a class="link-arrow" href="' + PAGES.faq + '">Voir toutes les questions ' + I.arrow + '</a></div>' +
        '<div class="faq-grid" data-rv>' + FAQ.map(function (q) { return acc(q[0], '<p>' + q[1] + '</p>'); }).join('') + '</div></div></section>';
  }
  function syncHome() {
    var on = path() === '/';
    root.classList.toggle('ov-home', on);
    if (on && !home) {
      home = d.getElementById('ov-main');
      if (!home) { home = el('<main class="ov-home" id="ov-main">' + OVS.hero() + '</main>'); top.appendChild(home); }
      home.insertAdjacentHTML('beforeend', homeRest());
      data().then(fillHome); afterRender();
    }
    if (home) home.hidden = !on;
  }
  function fillHome(list) {
    if (!home) return;
    var box = $('#ov-signature', home);
    if (box && list.length) { box.innerHTML = list.slice(0, 8).map(function (p, i) { return card(p, i, false); }).join(''); afterRender(); }
  }

  /* ---------- 7. Collection et recherche ---------- */
  var filters = { cats: [], maxPrice: null, tags: [], inStock: false, sort: 'reco' }, viewMode = 'grid', curPage = 1, PER_PAGE = 12, gridBase = null;
  function filtered(base) {
    var f = filters;
    var list = base.filter(function (p) {
      return (!f.cats.length || f.cats.indexOf(p.catSlug) >= 0) &&
        (!f.tags.length || f.tags.every(function (t) { return p.tags.indexOf(t) >= 0; })) &&
        (!f.inStock || p.inStock) &&
        (!f.maxPrice || p.price <= f.maxPrice);
    });
    var s = f.sort;
    return list.slice().sort(function (a, b) { return s === 'asc' ? a.price - b.price : s === 'desc' ? b.price - a.price : s === 'new' ? b.date.localeCompare(a.date) : a.rank - b.rank; });
  }
  function nFilters() { return filters.cats.length + filters.tags.length + (filters.inStock ? 1 : 0) + (filters.maxPrice ? 1 : 0); }
  function toolbar(count) {
    var f = filters, n = nFilters();
    function o(v, t) { return '<option value="' + v + '"' + (f.sort === v ? ' selected' : '') + '>' + t + '</option>'; }
    return '<div class="toolbar"><span class="toolbar__count" id="ov-count">' + (count == null ? '&nbsp;' : plural(count, 'pièce', 'pièces')) + '</span><div class="toolbar__actions">' +
      '<button class="chip coll-filter-btn" data-open="ov-filters">' + I.filter + ' Filtrer' + (n ? ' (' + n + ')' : '') + '</button>' +
      '<div class="view-toggle" role="group" aria-label="Affichage">' +
        '<button type="button" class="' + (viewMode === 'grid' ? 'is-on' : '') + '" data-view="grid" aria-label="Vue grille">' + I.gridIco + '</button>' +
        '<button type="button" class="' + (viewMode === 'list' ? 'is-on' : '') + '" data-view="list" aria-label="Vue liste">' + I.listIco + '</button></div>' +
      '<label class="sort"><span class="sr-only">Trier par</span><select id="ov-sort">' + o('reco', 'Recommandés') + o('new', 'Nouveautés') + o('asc', 'Prix croissant') + o('desc', 'Prix décroissant') + '</select></label></div></div>';
  }
  function activeChips(lockedCat) {
    var f = filters, out = [];
    f.cats.filter(function (c) { return c !== lockedCat; }).forEach(function (c) { out.push('<button class="chip is-on" data-unfilter="cat:' + c + '">' + CATS[c].name + ' ' + I.close + '</button>'); });
    f.tags.forEach(function (t) { out.push('<button class="chip is-on" data-unfilter="tag:' + t + '">' + TAG_LABEL[t] + ' ' + I.close + '</button>'); });
    if (f.inStock) out.push('<button class="chip is-on" data-unfilter="instock">En stock ' + I.close + '</button>');
    if (f.maxPrice) out.push('<button class="chip is-on" data-unfilter="price">≤ ' + fmt(f.maxPrice) + ' ' + I.close + '</button>');
    return out.join('');
  }
  function gridHTML(list) {
    if (!list) return '<div class="grid">' + [0, 1, 2, 3, 4, 5].map(skelCard).join('') + '</div>';
    if (!list.length) return '<div class="empty"><div class="empty__ico">' + I.search + '</div><h2>Aucun bijou ne correspond</h2><p>Essayez d’enlever un filtre : notre collection s’agrandit régulièrement.</p><button class="btn" data-filter-reset>Effacer les filtres</button></div>';
    var totalPages = Math.ceil(list.length / PER_PAGE);
    if (curPage > totalPages) curPage = 1;
    var slice = list.slice((curPage - 1) * PER_PAGE, curPage * PER_PAGE);
    var cls = viewMode === 'list' ? 'grid grid--list' : 'grid';
    var pag = '';
    if (totalPages > 1) {
      pag = '<div class="pagination">';
      for (var p = 1; p <= totalPages; p++) pag += '<button type="button" class="' + (p === curPage ? 'is-on' : '') + '" data-page="' + p + '">' + p + '</button>';
      if (curPage < totalPages) pag += '<button type="button" data-page="' + (curPage + 1) + '" aria-label="Page suivante">›</button>';
      pag += '</div>';
    }
    return '<div class="' + cls + '">' + slice.map(function (p, i) { return card(p, i, i < 2); }).join('') + '</div>' + pag;
  }
  function sidebarHTML(slug, base) {
    var prices = base.map(function (p) { return p.price; });
    var min = prices.length ? Math.min.apply(null, prices) : 100;
    var max = prices.length ? Math.max.apply(null, prices) : 300;
    var curMax = filters.maxPrice && filters.maxPrice >= min && filters.maxPrice <= max ? filters.maxPrice : max;
    function count(fn) { return base.filter(fn).length; }
    return '<div class="side-head"><strong>' + I.filter + ' Filtres</strong><button type="button" class="side-reset" data-filter-reset>Réinitialiser</button></div>' +
      (slug === 'bijoux' ? '<details class="side-group" open><summary>Catégorie ' + I.chev + '</summary><div class="side-group__body">' +
        ORDER.map(function (k) { return '<label class="check"><input type="checkbox" name="cat" value="' + k + '"' + (filters.cats.indexOf(k) >= 0 ? ' checked' : '') + '> ' + CATS[k].name + ' <small>(' + count(function (p) { return p.catSlug === k; }) + ')</small></label>'; }).join('') +
      '</div></details>' : '') +
      (max > min ? '<details class="side-group" open><summary>Prix ' + I.chev + '</summary><div class="side-group__body price-range"><input type="range" class="ov-price-range" min="' + min + '" max="' + max + '" value="' + curMax + '"><div class="price-range__vals"><span>' + fmt(min) + '</span><span class="ov-price-val">' + fmt(curMax) + '</span></div></div></details>' : '') +
      '<details class="side-group" open><summary>Détail ' + I.chev + '</summary><div class="side-group__body">' +
        Object.keys(TAG_LABEL).map(function (t) { return '<label class="check"><input type="checkbox" name="tag" value="' + t + '"' + (filters.tags.indexOf(t) >= 0 ? ' checked' : '') + '> ' + TAG_LABEL[t] + ' <small>(' + count(function (p) { return p.tags.indexOf(t) >= 0; }) + ')</small></label>'; }).join('') +
      '</div></details>' +
      '<details class="side-group" open><summary>Disponibilité ' + I.chev + '</summary><div class="side-group__body">' +
        '<label class="check"><input type="checkbox" name="instock"' + (filters.inStock ? ' checked' : '') + '> En stock uniquement <small>(' + count(function (p) { return p.inStock; }) + ')</small></label>' +
      '</div></details>';
  }
  function vCollection(slug) {
    var c = CATS[slug];
    var tabs = [['bijoux', 'Tout', ''], ['bagues', 'Bagues', I.ringIco], ['colliers', 'Colliers', I.neckIco], ['bracelets', 'Bracelets', I.bracIco], ['boucles-oreilles', 'Boucles d’oreilles', I.earIco]];
    return '<section class="coll-banner"><div class="coll-banner__bg">' + img(c.img, c.name, '', '', true) + '</div>' +
      '<div class="wrap"><div class="coll-banner__inner">' + crumbs([['Accueil', '/'], ['Collections', '/collections/bijoux'], [c.name]]) +
        '<p class="eyebrow">Collections</p><h1 class="split" data-rv>' + split(slug === 'bijoux' ? 'Tous les [[bijoux]]' : esc(c.name)) + '</h1>' +
        '<p class="lead">' + INTRO[slug] + '</p></div></div></section>' +
      '<div class="wrap">' +
        '<div class="cat-tabs" role="navigation" aria-label="Catégories">' + tabs.map(function (t) { return '<a class="chip' + (slug === t[0] ? ' is-on' : '') + '" href="/collections/' + t[0] + '">' + t[2] + t[1] + '</a>'; }).join('') + '</div>' +
        '<div class="coll-layout"><aside class="coll-sidebar" id="ov-coll-sidebar"></aside>' +
        '<div>' + toolbar(null) + '<div class="active-filters" id="ov-active">' + activeChips(slug) + '</div><div id="ov-grid" data-base="' + slug + '">' + gridHTML(null) + '</div></div></div></div>';
  }
  function fillCollection(slug, list) {
    gridBase = { kind: 'cat', slug: slug, all: list };
    var sb = $('#ov-coll-sidebar'); if (sb) sb.innerHTML = sidebarHTML(slug, currentBase());
    refreshGrid();
    afterRender();
  }
  function searchBase(q, all) {
    var terms = norm(q).split(/\s+/).filter(Boolean);
    return all.filter(function (p) { return terms.length && terms.every(function (t) { return norm([p.name, p.cat, p.text, p.tags.join(' ')].join(' ')).indexOf(t) >= 0; }); });
  }
  function vSearch(q) {
    return '<div class="wrap" style="padding-top:24px">' + crumbs([['Accueil', '/'], ['Recherche']]) +
      '<p class="eyebrow">Résultats pour</p><h1 class="h2" style="margin:8px 0 24px">« ' + esc(q) + ' »</h1><div id="ov-search-zone">' + gridHTML(null) + '</div></div><div style="height:64px"></div>';
  }
  function fillSearch(q, all) {
    var zone = $('#ov-search-zone'); if (!zone) return;
    var base = searchBase(q, all);
    gridBase = { kind: 'search', q: q, all: all };
    zone.innerHTML = base.length
      ? toolbar(null) + '<div class="active-filters" id="ov-active">' + activeChips() + '</div><div id="ov-grid">' + gridHTML(null) + '</div>'
      : '<div class="empty"><div class="empty__ico">' + I.search + '</div><h2>Aucun résultat pour « ' + esc(q) + ' »</h2><p>Vérifiez l’orthographe ou essayez un autre mot.</p>' + catChips() +
        '<p style="margin-top:24px">Vous cherchez un modèle précis ? <a class="link-u" href="' + WA + '" target="_blank" rel="noopener">Demandez-nous sur WhatsApp</a></p></div>' +
        '<div class="section-head" style="margin-top:24px"><div><p class="eyebrow">Nos pièces signature</p></div></div><div class="grid grid--4">' + all.slice(0, 4).map(card).join('') + '</div>';
    if (base.length) refreshGrid();
    afterRender();
  }
  function currentBase() {
    if (!gridBase) return [];
    if (gridBase.kind === 'search') return searchBase(gridBase.q, gridBase.all);
    return gridBase.slug === 'bijoux' ? gridBase.all : gridBase.all.filter(function (p) { return p.catSlug === gridBase.slug; });
  }
  function lockedCat() { return gridBase && gridBase.kind === 'cat' && gridBase.slug !== 'bijoux' ? gridBase.slug : null; }
  function refreshGrid() {
    var zone = $('#ov-grid'); if (!zone || !gridBase) return;
    var list = filtered(currentBase());
    zone.innerHTML = gridHTML(list);
    var c = $('#ov-count'); if (c) c.textContent = plural(list.length, 'pièce', 'pièces');
    var af = $('#ov-active'); if (af) af.innerHTML = activeChips(lockedCat());
    var n = nFilters(), fb = $('.ov .toolbar [data-open="ov-filters"]'); if (fb) fb.innerHTML = I.filter + ' Filtrer' + (n ? ' (' + n + ')' : '');
    markLoaded(); initReveal();
  }
  function renderFilters() {
    var body = $('#ov-filters-body'); if (!body || !gridBase) return;
    body.innerHTML = sidebarHTML(gridBase.slug || 'bijoux', currentBase());
    applyLabel();
  }
  function applyLabel() { var b = $('#ov-filters-apply'); if (b) b.textContent = 'Voir ' + plural(filtered(currentBase()).length, 'résultat', 'résultats'); }

  /* ---------- 8. Fiche produit (PDP) ---------- */
  function parseDesc(html) {
    var paras = $$('p,li', textOf(html)).map(function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    var bullet = /^[•·\-–]\s*/;
    return {
      desc: paras.filter(function (s) { return !bullet.test(s) && !/^paiement à la livraison/i.test(s); })[0] || '',
      details: paras.filter(function (s) { return bullet.test(s); }).map(function (s) { return s.replace(bullet, ''); })
    };
  }
  function productOf(slug) {
    var nd = nextData(), sp = nd && nd.props && nd.props.pageProps && nd.props.pageProps.product;
    function build(src, base) {
      var c = catOf(src.categories), extra = [];
      if (!src.categories && base) c = { slug: base.catSlug, name: base.cat };
      $$('#__next #product-id .p_gallery_container img, #__next #product-id .ab-gallery img').forEach(function (i) {
        var s = i.getAttribute('src'); if (s && /^https:/.test(s) && s !== src.thumb && extra.indexOf(s) < 0) extra.push(s);
      });
      var pd = parseDesc(src.description || (base && base.descHtml));
      return { id: src.id, name: src.name, slug: src.slug, price: src.sale_price || src.price, img: src.thumb, catSlug: c.slug, cat: c.name, extra: extra,
        desc: pd.desc, details: pd.details.length ? pd.details : ['Acier inoxydable 316L, finition dorée PVD', 'Résiste à l’eau'], variants: !!(src.variations && src.variations.length) };
    }
    if (sp && sp.slug === slug) return Promise.resolve(build(sp));
    return data().then(function (list) { var b = bySlug(list, slug); return b ? build({ id: b.id, name: b.name, slug: b.slug, price: b.price, thumb: b.img, description: b.descHtml }, b) : null; });
  }
  function vProduct(p) {
    var on = favOn(p.id), earrings = p.catSlug === 'boucles-oreilles';
    var slides = [{ src: p.img, alt: p.name }].concat(p.extra.map(function (x, i) { return { src: x, alt: p.name + ', photo ' + (i + 2) }; }));
    var many = slides.length > 1;
    var retours = earrings
      ? '<p>Échange ou retour sous 7 jours après réception. Les boucles d’oreilles sont reprises si elles n’ont pas été portées et si leur protection d’hygiène est intacte.</p>'
      : '<p>Échange ou retour possible sous 7 jours après réception, à condition que le bijou soit non porté, non endommagé et dans son emballage d’origine.</p>';
    var cat = p.catSlug && CATS[p.catSlug] ? [[CATS[p.catSlug].name, '/collections/' + p.catSlug]] : [];
    return '<div class="wrap" style="padding-top:20px">' + crumbs([['Accueil', '/']].concat(cat, [[esc(p.name)]])) +
      '<div class="pdp" data-fly-root><div class="pdp__media">' +
        '<div class="gallery-wrap' + (many ? ' has-thumbs' : '') + '" data-gallery>' +
          (many ? '<div class="g-thumbs">' + slides.map(function (s, i) { return '<button class="' + (i === 0 ? 'is-on' : '') + '" data-goto="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + s.src + '" alt="" loading="lazy" fetchpriority="low" decoding="async"></button>'; }).join('') + '</div>' : '') +
          '<div><div class="g-viewport"><div class="g-track" tabindex="0" aria-label="Photos du produit">' +
            slides.map(function (s, i) {
              return '<div class="g-slide" data-zoom><img src="' + s.src + '" alt="' + esc(s.alt) + '" class="' + (i === 0 ? 'pdp-main' : 'fade-img') + '" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy" fetchpriority="low"') + ' decoding="async"></div>';
            }).join('') + '</div>' +
            '<button class="fav g-fav' + (on ? ' is-on' : '') + '" data-fav="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Retirer des' : 'Ajouter aux') + ' favoris">' + I.heart + '</button>' +
            '<button class="g-zoom-btn" data-zoom-toggle aria-label="Agrandir la photo">' + I.expand + '</button></div>' +
            (many ? '<div class="g-dots" role="tablist" aria-label="Choisir une photo">' + slides.map(function (s, i) { return '<button role="tab" aria-label="Photo ' + (i + 1) + '" class="' + (i === 0 ? 'is-on' : '') + '" data-goto="' + i + '"></button>'; }).join('') + '</div>' : '') +
          '</div></div>' +
        '</div>' +
      '<div class="pdp__info"><p class="eyebrow">' + esc(p.cat) + '</p><h1 class="pdp__title">' + esc(p.name) + '</h1>' +
      '<div class="pdp__price"><span class="price">' + fmt(p.price) + '</span><span class="pdp__badge-ship">Livraison offerte</span></div>' +
      '<p class="pdp__desc">' + esc(p.desc) + '</p><div class="pdp__meta"><span>' + I.drop + ' Résiste à l’eau</span><span>' + I.shield + ' Garantie 2 ans</span></div>' +
      '<div id="ov-offer" class="offer" hidden></div>' +
      '<div class="pdp__buy" id="ov-buy"><div class="qty" role="group" aria-label="Quantité"><button data-step="-1" aria-label="Diminuer la quantité">' + I.minus + '</button><output id="ov-qty" aria-live="polite">1</output><button data-step="1" aria-label="Augmenter la quantité">' + I.plus + '</button></div>' +
      '<button class="btn" data-padd="' + p.slug + '"><span class="btn__label">' + I.bag + ' Ajouter au panier</span><span class="btn__spin" aria-hidden="true"><span class="spinner"></span></span><span class="btn__done" aria-hidden="true">' + I.check + ' Ajouté</span></button>' +
      '<button class="btn btn--ghost btn--full" data-buy="' + p.slug + '">Commander maintenant</button><p class="pdp__note">Commande confirmée par téléphone · Livraison en 2 à 4 jours ouvrés</p></div>' +
      (earrings ? '<p class="pdp__alert">Pour des raisons d’hygiène, les boucles d’oreilles sont reprises uniquement si elles n’ont pas été portées et si leur protection d’hygiène est intacte.</p>' : '') +
      '<div class="assure pdp__assure"><div>' + I.truck + '<div><strong>Livraison offerte</strong><span>Partout au Maroc</span></div></div><div>' + I.cash + '<div><strong>Paiement à la livraison</strong><span>En espèces, sans frais</span></div></div>' +
      '<div>' + I.swap + '<div><strong>Retours sous 7 jours</strong><span>Bijou non porté</span></div></div><div>' + I.shield + '<div><strong>Garantie 2 ans</strong><span>Sur la finition dorée</span></div></div></div>' +
      '<div class="pdp__accs">' + acc('Détails', '<ul>' + p.details.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') +
      acc('Entretien &amp; conseils', '<p>Pour préserver l’éclat de votre bijou, rangez-le à l’abri de l’humidité et évitez le contact direct avec le parfum et les crèmes.</p><p>Une hésitation ? <a class="link-u" href="' + WA + '" target="_blank" rel="noopener">Écrivez-nous sur WhatsApp</a>.</p>') +
      acc('Livraison &amp; retours', '<p>Livraison offerte partout au Maroc en 2 à 4 jours ouvrés après confirmation par téléphone. Paiement en espèces à la livraison.</p>' + retours) +
      acc('Garantie', '<p>Garantie 2 ans : si la finition dorée se dégrade dans des conditions d’utilisation normales, nous échangeons votre bijou gratuitement.</p>') +
      '</div></div></div></div><div id="ov-related"></div>';
  }
  /* Ordinateur : la colonne photos descend jusqu'au bas des infos. Hauteur prise au repos (sans les volets ni les lignes de
     l'offre), pour que la photo ne s'etire pas quand on en ouvre un. */
  function fitGallery() {
    var m = $('.ov .pdp__media'), info = $('.ov .pdp__info'); if (!m || !info || !w.matchMedia('(min-width: 960px)').matches) return;
    var h = info.offsetHeight;
    $$('.acc__panel, .offer__rows', info).forEach(function (x) { h -= x.offsetHeight; });
    if (h > 0) m.style.setProperty('--gh', h + 'px');
  }

  /* ---------- 8 bis. Offre « 2 achetés, le 3e offert » ----------
     Le prix est calcule par EasyOrders (coupon automatique « Buy X Get Y »). L'offre n'apparait que si EasyOrders retire
     vraiment le prix du bijou le moins cher sur un trio d'essai : sinon la commande partirait au prix plein. */
  var offer = { p: null, on: false, picks: [null, null], slot: 0, tab: '' }, offerP = null, cartCut = 0, cutKey = '';
  /* Chaque ligne porte son propre cart_item_id : sans lui, EasyOrders applique la reduction a toutes les lignes. */
  function quote(items) {
    items.forEach(function (x, i) { x.cart_item_id = ('0000000' + (i + 1).toString(16)).slice(-8) + '-0000-4000-8000-000000000000'; });
    return fetch(API + 'coupons/validate', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ codes: [], items: items, shipping_cost: 0 }) })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (j) { return Number(j.total_discount) || 0; });
  }
  function cheapest(prices) { return prices.slice().sort(function (a, b) { return a - b; }).slice(0, Math.floor(prices.length / 3)).reduce(function (n, x) { return n + x; }, 0); }
  function offerLive() {
    offerP = offerP || data().then(function (list) {
      var l = list.slice().sort(function (a, b) { return a.price - b.price; }), t = [l[0], l[l.length - 2], l[l.length - 1]];
      if (l.length < 3) return false;
      return quote(t.map(function (x) { return { product_id: x.id, price: x.price, quantity: 1 }; })).then(function (c) { return Math.abs(c - t[0].price) < 0.01; });
    }).catch(function () { return false; });
    return offerP;
  }
  /* Reduction du panier : demandee a EasyOrders a chaque changement du panier. */
  function syncCut() {
    var key = (cart || []).map(function (l) { return l.id + 'x' + l.qty; }).join();
    if (key === cutKey) return;
    cutKey = key;
    if (cartQty() < 3) { cartCut = 0; return; }
    quote(cart.map(function (l) { return { product_id: l.id, price: l.price, quantity: l.qty }; })).catch(function () { return 0; })
      .then(function (c) { if (key === cutKey && c !== cartCut) { cartCut = c; renderCart(); } });
  }
  function offerItems() { return [offer.p].concat(offer.picks); }
  function offerMissing() { return offer.on ? (offer.picks[0] ? (offer.picks[1] ? 0 : 2) : 1) : 0; }
  function initOffer(p) {
    offer = { p: p, on: false, picks: [null, null], slot: 0, tab: '' };
    Promise.all([offerLive(), data()]).then(function (r) { if (r[0] && offer.p === p && curView === 'product') renderOffer(); });
  }
  function renderOffer() {
    var box = $('#ov-offer'); if (!box) return;
    var items = offerItems(), full = items.every(Boolean), sum = items.reduce(function (n, x) { return n + (x ? x.price : 0); }, 0);
    var free = full ? cheapest(items.map(function (x) { return x.price; })) : 0, freeAt = -1;
    if (full) items.forEach(function (x, i) { if (x.price === free) freeAt = i; });
    var hook = '<svg class="offer__hook" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3v7a4 4 0 0 0 4 4h12M16 10l4 4-4 4"/></svg>';
    function radio(v, on, title, sub, price) {
      return '<button type="button" class="offer__head" role="radio" aria-checked="' + on + '" data-offer="' + v + '"><span class="offer__dot" aria-hidden="true"></span><span class="offer__t"><strong>' + title + '</strong><span>' + sub + '</span></span><span class="offer__p">' + price + '</span></button>';
    }
    function row(x, i) {
      if (!x) return '<div class="offer__row">' + hook + '<button type="button" class="offer__pic offer__pic--add" data-pick-open="' + i + '" tabindex="-1" aria-hidden="true">' + I.plus + '</button><div class="offer__b"><span>' + (i === 1 ? '2e bijou' : '3e bijou') + '</span></div>' +
        '<button type="button" class="btn btn--sm" data-pick-open="' + i + '" aria-label="Choisir le ' + (i + 1) + 'e bijou">Choisir</button></div>';
      return '<div class="offer__row">' + hook + '<span class="offer__pic">' + img(x.img, '') + '</span><div class="offer__b"><strong>' + esc(x.name) + '</strong><span>' + esc(x.cat) + '</span>' +
        (i ? '<button type="button" class="link-u" data-pick-open="' + i + '" aria-label="Changer ' + esc(x.name) + '">Changer</button>' : '') + '</div>' +
        '<span class="offer__rp">' + (i === freeAt ? '<s>' + fmt(x.price) + '</s><b>Offert</b>' : fmt(x.price)) + '</span></div>';
    }
    box.hidden = false;
    box.innerHTML = '<div role="radiogroup" aria-label="Choisissez votre offre">' +
      '<div class="offer__card' + (offer.on ? '' : ' is-on') + '">' + radio('1', !offer.on, 'Ce bijou seul', '1 bijou', fmt(offer.p.price)) + '</div>' +
      '<div class="offer__card' + (offer.on ? ' is-on' : '') + '"><span class="offer__tag">Le 3e offert</span>' +
        radio('3', offer.on, '2 achetés, 1 offert', '3 bijoux au choix, le moins cher est offert', !offer.on ? '' : full ? fmt(sum - free) + '<s>' + fmt(sum) + '</s>' : '<small>' + items.filter(Boolean).length + ' sur 3</small>') +
        (offer.on ? '<div class="offer__rows">' + items.map(row).join('') + '</div>' : '') + '</div></div>';
    var buy = $('#ov-buy'), m = offerMissing(), lb = buy && $('[data-padd] .btn__label', buy);
    if (buy) buy.classList.toggle('is-offer', offer.on);
    if (lb) lb.innerHTML = m ? 'Choisir le ' + (m + 1) + 'e bijou' : I.bag + ' Ajouter au panier';
    markLoaded();
  }
  function openPick(i) { offer.slot = i; offer.tab = ''; renderPick(); if (!openEl || openEl.id !== 'ov-pick') open('ov-pick'); }
  function renderPick() {
    $('#ov-pick-title').textContent = 'Choisir le ' + (offer.slot + 1) + 'e bijou';
    data().then(function (list) {
      list = list.filter(function (x) { return x.inStock; });
      var cats = ORDER.filter(function (k) { return list.some(function (x) { return x.catSlug === k; }); });
      $('#ov-pick-body').innerHTML = '<div class="chips offer__tabs"><button type="button" class="chip' + (offer.tab ? '' : ' is-on') + '" data-pick-tab="tout">Tout</button>' +
        cats.map(function (k) { return '<button type="button" class="chip' + (offer.tab === k ? ' is-on' : '') + '" data-pick-tab="' + k + '">' + CATS[k].name + '</button>'; }).join('') + '</div><div class="offer__grid">' +
        list.filter(function (x) { return !offer.tab || x.catSlug === offer.tab; }).map(function (x) {
          return '<button type="button" class="offer__item" data-pick="' + x.slug + '">' + img(x.img, '') + '<strong>' + esc(x.name) + '</strong><span>' + fmt(x.price) + '</span><em>Choisir</em></button>';
        }).join('') + '</div>';
      markLoaded();
    });
  }
  function pickItem(slug) {
    data().then(function (list) {
      offer.picks[offer.slot - 1] = bySlug(list, slug); renderOffer();
      var m = offerMissing(); if (m) openPick(m); else closeAll();
    });
  }
  /* Les 3 bijoux partent ensemble dans le panier EasyOrders, puis la page se recharge pour que le theme relise le panier. */
  function offerToCart(btn, to) {
    if (btn.classList.contains('is-loading')) return;
    btn.classList.add('is-loading');
    app().then(function () { return waitFor(guest, 5000); }).then(function (g) {
      if (!g) throw 0;
      var by = {}; offerItems().forEach(function (x) { if (by[x.id]) by[x.id].quantity++; else by[x.id] = { guest_id: g, product_id: x.id, quantity: 1, price: x.price, in_cart: true, metadata: {} }; });
      return fetch(API + 'cart-items/guest/multi', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.keys(by).map(function (k) { return by[k]; })) });
    }).then(function (r) { if (!r.ok) throw r.status; location.href = to; }).catch(function () {
      btn.classList.remove('is-loading'); toast('L’ajout n’a pas abouti. Vérifiez votre connexion, puis réessayez.');
    });
  }
  /* Page de commande : total affiche = total calcule par EasyOrders, jamais le notre. */
  function platformTotal() {
    var e = $('#__next [data-invoice="invoice-total"] dd'), m = e && e.textContent.replace(/[\s\u00a0\u202f,]/g, '').match(/\d+(\.\d+)?/);
    return m ? +m[0] : null;
  }
  function cut() {
    if (curView !== 'checkout') return cartQty() < 3 ? 0 : cartCut;
    var t = platformTotal(); return t === null ? 0 : Math.max(0, cartTotal() - t);
  }
  function vReviewsFallback(p) {
    var msg = encodeURIComponent('Bonjour ORVYA, je souhaite laisser un avis sur « ' + p.name + ' » : ');
    return '<div class="wrap" id="ov-reviews"><section class="reviews" aria-labelledby="ov-rev-t"><div class="reviews__head"><p class="eyebrow">Avis</p>' +
      '<h2 class="h2" id="ov-rev-t" style="margin-top:6px">Avis de nos clientes</h2></div>' +
      '<div class="reviews__row"><div><div class="stars" aria-hidden="true">' + I.star + I.star + I.star + I.star + I.star + '</div>' +
      '<p style="margin-top:8px;font-size:14px">Aucun avis pour le moment sur ce bijou.</p></div>' +
      '<div><p class="muted" style="font-size:14.5px;margin-bottom:14px">Vous l’avez reçu ? Votre avis aidera les prochaines clientes.</p>' +
      '<a class="btn btn--ghost btn--sm" href="' + WA + '?text=' + msg + '" target="_blank" rel="noopener">Écrire un avis</a></div></div></section></div>';
  }
  function vRelated(list, p) {
    var rel = list.filter(function (x) { return x.id !== p.id; }).slice(0, 4);
    if (!rel.length) return '';
    return '<section class="section" style="padding-top:24px"><div class="wrap"><div class="section-head"><div><h2 class="h2">Vous aimerez <em>aussi</em></h2></div></div>' +
      '<div class="grid grid--4">' + rel.map(card).join('') + '</div></div></section>';
  }
  var stickyBox = null, stickyTick = false;
  function initProduct(p) {
    var g = $('.ov [data-gallery]'); if (!g) return;
    if (w.ResizeObserver) new ResizeObserver(fitGallery).observe($('.ov .pdp__info')); else fitGallery();
    var track = $('.g-track', g), slides = $$('.g-slide', g), btns = $$('[data-goto]', g);
    function setOn(i) { btns.forEach(function (b) { b.classList.toggle('is-on', +b.getAttribute('data-goto') === i); }); }
    track.addEventListener('scroll', function () { setOn(Math.round(track.scrollLeft / track.clientWidth)); }, { passive: true });
    btns.forEach(function (b) { b.onclick = function () { track.scrollTo({ left: +b.getAttribute('data-goto') * track.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); }; });
    slides.forEach(function (s) {
      s.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = s.getBoundingClientRect(); s.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%'); s.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%'); });
      s.addEventListener('click', function () { if (w.matchMedia('(pointer:fine)').matches) s.classList.toggle('is-zoom'); });
      s.addEventListener('pointerleave', function () { s.classList.remove('is-zoom'); });
    });
    var zm = $('[data-zoom-toggle]', g);
    if (zm) zm.onclick = function () { var i = Math.round(track.scrollLeft / track.clientWidth); slides[i] && slides[i].classList.toggle('is-zoom'); };
    var sb = $('#ov-sticky');
    if (sb) sb.innerHTML = '<img src="' + p.img + '" alt=""><div class="sticky-buy__txt"><strong>' + esc(p.name) + '</strong><span>' + fmt(p.price) + ' · Livraison offerte</span></div><button class="btn" data-buy="' + p.slug + '">Commander</button>';
    stickyBox = $('#ov-buy'); requestAnimationFrame(updateSticky);
  }
  function updateSticky() {
    if (!stickyBox) return;
    var show = stickyBox.getBoundingClientRect().bottom < 0, sb = $('#ov-sticky');
    if (!sb || show === sb.classList.contains('is-on')) return;
    sb.classList.toggle('is-on', show); sb.setAttribute('aria-hidden', String(!show));
    root.classList.toggle('ov-has-sticky', show);
  }
  function hideSticky() { stickyBox = null; var sb = $('#ov-sticky'); if (sb) sb.classList.remove('is-on'); root.classList.remove('ov-has-sticky'); }
  function syncReviews() {
    var r = $('#__next #ab-reviews'); if (!r) return; var fb = $('#ov-reviews'); if (fb) fb.remove(); /* avis EasyOrders arrives apres le bloc de secours */
    var v = $('.ab-reviews-score-value', r), list = $('.ab-reviews-list', r);
    var empty = (!v || !parseFloat(v.textContent)) && (!list || !list.children.length);
    root.classList.toggle('ov-rev-empty', empty);
  }

  /* ---------- 9. Favoris, panier (page), pages d'aide, 404 ---------- */
  function vFavorites(items) {
    return '<div class="wrap" style="padding-top:24px">' + crumbs([['Accueil', '/'], ['Favoris']]) + '<h1 class="h2" style="margin-bottom:28px">Mes favoris</h1>' +
      (items.length ? '<div class="grid grid--4" id="ov-fav-grid">' + items.map(card).join('') + '</div>'
        : '<div class="empty"><div class="empty__ico">' + I.heart + '</div><h2>Aucun favori pour l’instant</h2><p>Touchez le cœur sur un bijou pour le retrouver ici.</p><a class="btn" href="/collections/bijoux">Découvrir la collection</a></div>') +
      '</div><div style="height:64px"></div>';
  }
  function favItems(list) {
    return wish().map(function (w0) {
      var id = w0 && (w0.id || w0.product_id), p = list.filter(function (x) { return x.id === id; })[0];
      return p || (w0 && w0.slug ? { id: id, slug: w0.slug, name: w0.name, price: w0.price, img: w0.thumb, cat: '' } : null);
    }).filter(Boolean);
  }
  function vCart() {
    var n = cartQty();
    return '<div class="wrap" style="padding-top:20px">' + crumbs([['Accueil', '/'], ['Votre panier']]) +
      '<div class="cart-head"><h1>Votre panier' + (n ? ' <span class="muted" id="ov-cart-n" style="font-weight:400">(' + n + ')</span>' : '') + '</h1><p>Vérifiez vos articles et finalisez votre commande.</p></div>' +
      '<div class="cart-page" id="ov-cart-page">' + cartPageInner() + '</div></div>' +
      trustStrip() +
      '<section class="section"><div class="wrap"><div class="section-head"><div><h2 class="h2">Vous aimerez <em>aussi</em></h2></div></div><div id="ov-cart-upsell" class="grid grid--4">' + [0, 1, 2, 3].map(skelCard).join('') + '</div></div></section>';
  }
  function cartPageInner() {
    if (!cart || !cart.length) return '<div style="grid-column:1/-1">' + emptyCart() + '</div>';
    return '<div>' + cart.map(lineHTML).join('') + '</div><aside class="summary"><h2>Récapitulatif de la commande</h2>' + summaryRows() +
      '<a class="btn btn--full" style="margin-top:20px" href="/checkout" data-checkout>' + I.lock + ' Passer la commande ' + I.arrow + '</a>' +
      '<a class="btn btn--ghost btn--full" style="margin-top:10px" href="/collections/bijoux">Continuer mes achats</a>' + miniAssure() + '</aside>';
  }

  /* Pages d'aide et pages juridiques */
  var LEGAL = null, legalP = null;
  var LEGAL_URL = w.OV_LEGAL_URL || ASSETS.replace(/assets\/$/, 'dist/orvya-legal.min.js');
  function loadLegal() {
    if (LEGAL) return Promise.resolve(LEGAL);
    if (!legalP) legalP = new Promise(function (res) {
      function done() { try { LEGAL = w.OV_LEGAL({ WA: WA, I: I, esc: esc, acc: acc, FAQ: FAQ, PAGES: PAGES }); } catch (e) { LEGAL = null; } res(LEGAL); }
      if (w.OV_LEGAL) return done();
      var s = d.createElement('script'); s.src = LEGAL_URL; s.async = true; s.onload = done; s.onerror = function () { legalP = null; res(null); };
      d.head.appendChild(s);
    });
    return legalP;
  }

  /* SEO & Metadata */
  var wantMeta = null;
  function metaSet(sel, val) { var m = $(sel); if (m && val && m.getAttribute('content') !== val) m.setAttribute('content', val); }
  function applyMeta() {
    seoHost(); productLd();
    if (!wantMeta || wantMeta[2] !== curKey) return;
    if (d.title !== wantMeta[0]) d.title = wantMeta[0];
    metaSet('meta[name="description"]', wantMeta[1]);
    metaSet('meta[property="og:title"]', wantMeta[0]);
    metaSet('meta[property="og:description"]', wantMeta[1]);
    /* Hors www, seoHost() impose noindex : ecrire « index » ici relancerait l'observateur sans fin et figerait la page. */
    if (wantMeta[3] && location.hostname === 'www.orvya.ma') {
      var r = $('meta[name="robots"]');
      if (!r) { r = d.createElement('meta'); r.name = 'robots'; d.head.appendChild(r); }
      if (r.getAttribute('content') !== wantMeta[3]) r.setAttribute('content', wantMeta[3]);
    }
  }
  function setMeta(title, desc, full) { wantMeta = [full ? title : title + ' | ORVYA', desc, curKey]; applyMeta(); }
  function seoHost() {
    if (location.hostname === 'www.orvya.ma' || !d.head) return;
    var r = $('meta[name="robots"]');
    if (!r) { r = d.createElement('meta'); r.name = 'robots'; d.head.appendChild(r); }
    if (r.getAttribute('content') !== 'noindex,follow') r.setAttribute('content', 'noindex,follow');
  }
  var SITE = 'https://www.orvya.ma', SOCIAL = ['https://www.instagram.com/orvya.ma/', 'https://www.facebook.com/orvya.official', 'https://www.tiktok.com/@orvya.ma'];
  var ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: 'ORVYA', url: SITE + '/', logo: ASSETS + 'orvya-logo-gold-transparent-800.png', email: 'orvya.ma@gmail.com', sameAs: SOCIAL };
  var COLL_SEO = {
    bijoux: ['Bijoux dorés en acier inoxydable', 'Bagues, colliers, bracelets et boucles d’oreilles en acier inoxydable 316L à finition dorée PVD. Livraison offerte au Maroc, paiement à la livraison.'],
    bagues: ['Bagues dorées en acier inoxydable', 'Des bagues fines, à porter seules ou à accumuler. Acier inoxydable 316L, finition dorée PVD. Livraison offerte au Maroc, paiement à la livraison.'],
    colliers: ['Colliers dorés en acier inoxydable', 'Chaînes délicates et pendentifs dorés en acier inoxydable 316L, finition PVD. Livraison offerte partout au Maroc, paiement à la livraison.'],
    bracelets: ['Bracelets dorés en acier inoxydable', 'Bracelets fins et lumineux en acier inoxydable 316L, finition dorée PVD, résistants à l’eau. Livraison offerte au Maroc, paiement à la livraison.'],
    'boucles-oreilles': ['Boucles d’oreilles dorées en acier inoxydable', 'Créoles et boucles d’oreilles dorées en acier inoxydable 316L, finition PVD. Livraison offerte au Maroc, paiement à la livraison.']
  };
  var CAT_ONE = { bagues: 'Bague dorée', colliers: 'Collier doré', bracelets: 'Bracelet doré', 'boucles-oreilles': 'Boucles d’oreilles dorées' };
  function setLd(obj) {
    var s = d.getElementById('ov-ld');
    if (!obj) { if (s) s.remove(); return; }
    if (!s) { s = d.createElement('script'); s.type = 'application/ld+json'; s.id = 'ov-ld'; d.head.appendChild(s); }
    var t = JSON.stringify(obj); if (s.textContent !== t) s.textContent = t;
  }
  function crumbLd(items) {
    return { '@type': 'BreadcrumbList', itemListElement: items.map(function (x, i) { return { '@type': 'ListItem', position: i + 1, name: x[0], item: SITE + x[1] }; }) };
  }
  var curProduct = null;
  function productLd() {
    if (curView !== 'product' || !curProduct) return;
    var p = curProduct;
    $$('script[type="application/ld+json"]').forEach(function (s) {
      if (s.id === 'ov-ld') return;
      var j; try { j = JSON.parse(s.textContent); } catch (e) { return; }
      if (!j || j['@type'] !== 'Product' || j['@id']) return;
      if (!(j.review && j.review.length)) { delete j.review; delete j.aggregateRating; }
      var url = SITE + '/products/' + p.slug;
      j['@id'] = url + '#product'; j.url = url; j.sku = String(p.id || p.slug); j.brand = { '@type': 'Brand', name: 'ORVYA' };
      j.material = 'Acier inoxydable 316L, finition dorée PVD'; j.color = 'Doré';
      if (p.cat) j.category = p.cat;
      var offers = [].concat(j.offers || [{ '@type': 'Offer', price: p.price, priceCurrency: 'MAD', availability: 'https://schema.org/InStock' }]);
      j.offers = offers.map(function (o) {
        o['@type'] = 'Offer'; o.url = url; o.priceCurrency = o.priceCurrency || 'MAD'; o.itemCondition = 'https://schema.org/NewCondition';
        o.seller = { '@id': SITE + '/#org' };
        o.shippingDetails = { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'MAD' },
          shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'MA' },
          deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
            transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' } } };
        o.hasMerchantReturnPolicy = { '@type': 'MerchantReturnPolicy', applicableCountry: 'MA', returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 7, returnMethod: 'https://schema.org/ReturnByMail', returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility' };
        return o;
      });
      s.textContent = JSON.stringify(j);
    });
  }
  function seoView(v, p) {
    var seg = decodeURIComponent(p.split('/')[2] || '');
    curProduct = null;
    if (v === 'home') {
      setLd({ '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebSite', '@id': SITE + '/#site', name: 'ORVYA', url: SITE + '/', inLanguage: 'fr-MA', publisher: { '@id': SITE + '/#org' } }] });
    } else if (v === 'collection' && COLL_SEO[seg]) {
      setMeta(COLL_SEO[seg][0], COLL_SEO[seg][1]);
      var key = curKey;
      data().then(function (list) {
        if (key !== curKey || !wantMeta || !list || !list.length) return;
        var n = seg === 'bijoux' ? list.length : list.filter(function (x) { return x.catSlug === seg; }).length;
        wantMeta[3] = n ? 'index,follow' : 'noindex,follow'; applyMeta();
      });
      setLd({ '@context': 'https://schema.org', '@graph': [crumbLd([['Accueil', '/'], [CATS[seg] ? CATS[seg].name : COLL_SEO[seg][0], '/collections/' + seg]])] });
    } else setLd(null);
  }
  function seoProduct(pr) {
    curProduct = pr;
    var label = CAT_ONE[pr.catSlug] ? CAT_ONE[pr.catSlug] + ' en acier inoxydable' : 'Bijou doré en acier inoxydable';
    var desc = ($('meta[name="description"]') || {}).content || '';
    setMeta(pr.name + ' | ' + label + (/orvya/i.test(pr.name) ? '' : ' | ORVYA'), desc, true);
    var crumbs0 = [['Accueil', '/']];
    if (pr.catSlug && CATS[pr.catSlug]) crumbs0.push([CATS[pr.catSlug].name, '/collections/' + pr.catSlug]);
    crumbs0.push([pr.name, '/products/' + pr.slug]);
    setLd({ '@context': 'https://schema.org', '@graph': [crumbLd(crumbs0)] });
    applyMeta();
  }
  if (w.MutationObserver) new MutationObserver(applyMeta).observe(d.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['content'] });
  function vInfoWait() { return '<div class="wrap" style="padding-top:24px"><div class="info"><div></div><article class="prose" aria-busy="true"><p class="muted">Chargement…</p></article></div></div>'; }
  function vInfo(storeSlug) {
    var k = LEGAL.slugs[storeSlug], pg = LEGAL.pages[k];
    if (!pg) {
      var nd = nextData(), sp = nd && nd.props && nd.props.pageProps && nd.props.pageProps.page;
      if (!sp || sp.slug !== storeSlug) return null;
      pg = { t: esc(sp.title), h: '<h1>' + esc(sp.title) + '</h1>' + (sp.content || '') };
    }
    setMeta(pg.title || pg.t, pg.desc);
    var slugOf = {}; Object.keys(LEGAL.slugs).forEach(function (s) { slugOf[LEGAL.slugs[s]] = s; });
    return '<div class="wrap" style="padding-top:24px">' + crumbs([['Accueil', '/'], [pg.t]]) + '<div class="info"><nav class="info-nav" aria-label="Pages d’aide">' +
      LEGAL.order.map(function (x) { var on = x === k; return '<a class="chip' + (on ? ' is-on' : '') + '" href="/pages/' + slugOf[x] + '"' + (on ? ' aria-current="page"' : '') + '>' + LEGAL.pages[x].t + '</a>'; }).join('') +
      '</nav><article class="prose" data-rv="fade">' + pg.h + '</article></div></div>';
  }
  function vNotFound() {
    return '<div class="wrap"><div class="empty" style="padding-block:100px"><div class="empty__ico" style="font:400 1.5rem/1 var(--f-display)">404</div>' +
      '<h2>Cette page s’est égarée</h2><p>Le lien est peut-être ancien. Reprenez depuis nos collections.</p><a class="btn" href="/collections/bijoux">Voir tous les bijoux</a></div></div>';
  }

  /* ---------- 9 bis. Page de remerciement (/thanks) ---------- */
  var THX_STATUS = { pending: 'En attente de confirmation', confirmed: 'Confirmée', canceled: 'Annulée', cancelled: 'Annulée', processing: 'En préparation', delivered: 'Livrée' };
  function phoneFr(p) { var s = String(p || '').replace(/\D/g, ''); if (/^212\d{9}$/.test(s)) s = '0' + s.slice(3); return s.length === 10 ? s.replace(/(\d{2})(?=\d)/g, '$1 ') : String(p || ''); }
  function thanksOrder() {
    var id = new URLSearchParams(location.search).get('order_id') || '';
    if (!/^[0-9a-f-]{36}$/i.test(id)) return Promise.resolve(null);
    return fetch(API + 'orders/client/' + id).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function vThanks(o) {
    var n = o && o.short_id, tel = o ? phoneFr(o.phone) : '';
    var wa = WA + '?text=' + encodeURIComponent('Bonjour ORVYA, à propos de ma commande' + (n ? ' n° ' + n : '') + ' : ');
    var head = '<header class="thx__head"><img class="thx__logo" src="' + ASSETS + 'orvya-logo-gold-transparent-800.png" alt="ORVYA" width="120" height="40">' +
      '<span class="thx__seal" aria-hidden="true">' + I.check + '</span>' +
      '<p class="eyebrow">' + (n ? 'Commande n° ' + esc(n) : 'Commande reçue') + '</p>' +
      '<h1 class="thx__title">Merci pour votre commande</h1>' +
      '<p class="thx__lede">Nous l’avons bien reçue. Notre équipe vous contacte bientôt par téléphone ou WhatsApp pour la confirmer avant l’expédition.</p></header>';
    if (!o) return '<section class="thx" aria-busy="true"><div class="wrap">' + head + '</div></section>';
    var items = o.cart_items || [], cost = Number(o.cost) || items.reduce(function (s, i) { return s + i.price * i.quantity; }, 0);
    var ship = Number(o.shipping_cost) || 0, total = Number(o.total_cost) || cost + ship;
    var st = THX_STATUS[String(o.status || '').toLowerCase()];
    var many = items.reduce(function (s, i) { return s + (Number(i.quantity) || 1); }, 0) > 1;
    var steps = '<section class="thx__panel" data-rv="fade"><h2>Et maintenant&nbsp;?</h2><ol class="thx__steps">' +
      '<li><span class="thx__num">1</span><div><strong>Appel de confirmation</strong><p>Nous vous appelons' + (tel ? ' au <span class="thx__tel">' + esc(tel) + '</span>' : '') + ' pour confirmer votre commande et votre adresse.</p></div></li>' +
      '<li><span class="thx__num">2</span><div><strong>Préparation et expédition</strong><p>Une fois votre commande confirmée, ' + (many ? 'vos bijoux sont préparés avec soin puis confiés' : 'votre bijou est préparé avec soin puis confié') + ' au livreur.</p></div></li>' +
      '<li><span class="thx__num">3</span><div><strong>Livraison et paiement</strong><p>Livraison offerte en 2 à 4 jours ouvrés. Ouvrez votre colis, vérifiez ' + (many ? 'vos bijoux' : 'votre bijou') + ', puis payez le livreur en espèces.</p></div></li>' +
      '</ol><p class="thx__help">Une erreur dans votre numéro ou votre adresse&nbsp;? <a class="link-u" href="' + wa + '" target="_blank" rel="noopener">Écrivez-nous sur WhatsApp</a></p></section>';
    var lines = items.map(function (i) {
      var p = i.product || {}, name = p.name || '';
      return '<div class="thx__line">' + (p.thumb ? img(p.thumb, name, '', 'width="56" height="66"') : '<span></span>') +
        '<div><div class="thx__name">' + esc(name) + '</div><div class="thx__qty">Quantité : ' + esc(i.quantity) + '</div></div><div class="thx__price">' + fmt(i.price * i.quantity) + '</div></div>';
    }).join('');
    var card0 = '<section class="thx__card" data-rv="fade"><div class="thx__card-head"><h2>Récapitulatif</h2>' + (st ? '<span class="thx__status">' + st + '</span>' : '') + '</div>' + lines +
      '<div class="thx__rows"><div><span>Sous-total</span><span>' + fmt(cost) + '</span></div>' +
      '<div><span>Livraison</span><span' + (ship ? '>' + fmt(ship) : ' class="thx__free">Offerte') + '</span></div>' +
      '<div class="thx__total"><span>Total</span><span>' + fmt(total) + '</span></div>' +
      '<div><span>Paiement</span><span>' + (o.payment_method === 'cod' ? 'En espèces à la livraison' : esc(o.payment_method || '')) + '</span></div></div>' +
      '<div class="thx__ship"><h3>Livraison à</h3><p>' + esc(o.full_name || '') + '<br>' + esc(tel) + '<br>' + esc(o.address || '') + (o.government ? '<br>' + esc(o.government) : '') + '</p></div></section>';
    return '<section class="thx"><div class="wrap">' + head + '<div class="thx__grid">' + steps + card0 + '</div>' +
      '<div class="thx__cta"><a class="btn btn--light" href="/collections/bijoux">Continuer mes achats</a><a class="link-u" href="' + wa + '" target="_blank" rel="noopener">Une question&nbsp;? Écrivez-nous</a></div></div></section>';
  }
  function thanksFallback() { root.classList.remove('ov-view', 'ov-v-thanks', 'ov-page-ready'); if (page) page.hidden = true; }

  /* ---------- 10. Pied de page 5 colonnes et tiroirs ---------- */
  function linkList(items) { return '<ul>' + items.map(function (h) { return '<li><a href="' + h[1] + '"' + (/^https:/.test(h[1]) ? ' target="_blank" rel="noopener"' : '') + '>' + h[0] + '</a></li>'; }).join('') + '</ul>'; }
  function mountEnd() {
    if ($('#ov-footer')) return;
    var arrowLink = function (k, i) { return '<a href="/collections/' + k + '" style="--i:' + i + '">' + CATS[k].name + ' ' + I.arrow + '</a>'; };
    var end = el('<div class="ov ov-end"><div id="ov-after"></div>' +
      '<footer class="footer" id="ov-footer"><div class="wrap"><div class="footer__grid">' +
        '<div class="footer__brand"><img src="' + ASSETS + 'orvya-logo-gold-transparent-800.png" alt="ORVYA" width="101" height="34" loading="lazy">' +
          '<p>Bijoux en acier inoxydable 316L à finition dorée. Des créations élégantes et intemporelles, livrées partout au Maroc.</p><div class="socials">' +
          '<a href="https://www.instagram.com/orvya.ma/" target="_blank" rel="noopener" aria-label="Instagram">' + I.ig + '</a>' +
          '<a href="https://www.facebook.com/orvya.official" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a>' +
          '<a href="https://www.tiktok.com/@orvya.ma" target="_blank" rel="noopener" aria-label="TikTok">' + I.tt + '</a>' +
          '<a href="' + WA + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + I.wa + '</a></div></div>' +
        '<div><h4>Boutique</h4>' + linkList([['Tous les bijoux', '/collections/bijoux']].concat(ORDER.map(function (k) { return [CATS[k].name, '/collections/' + k]; }))) + '</div>' +
        '<div><h4>Aide</h4>' + linkList([['Livraison', PAGES.livraison], ['Retours &amp; échanges', PAGES.retours], ['Garantie', PAGES.garantie], ['Questions fréquentes', PAGES.faq], ['Suivre ma commande', WA_TRACK]]) + '</div>' +
        '<div><h4>À propos</h4>' + linkList([['Nous contacter', PAGES.contact], ['Conditions de vente', PAGES.conditions], ['Mentions légales', PAGES.mentions], ['Politique cookies', PAGES.cookies]]) +
          '<ul style="margin-top:10px"><li><button type="button" class="ov-linkbtn" data-ov-consent>Gérer mes cookies</button></li></ul></div>' +
        '<div class="footer__news"><h4>Soyez la première informée</h4><p>Nouveautés, offres exclusives et inspirations.</p>' +
          '<form class="footer__news-form" id="ov-footer-news" novalidate><label class="sr-only" for="ov-ft-mail">Votre adresse e-mail</label>' +
          '<input id="ov-ft-mail" type="email" placeholder="Votre adresse e-mail" autocomplete="email" required>' +
          '<button type="submit" aria-label="S’inscrire">' + I.arrow + '</button></form></div>' +
      '</div><div class="footer__base"><span>© ' + new Date().getFullYear() + ' ORVYA – Tous droits réservés.</span>' +
        '<div class="footer__legal"><a href="' + PAGES.conditions + '">Conditions générales de vente</a><span>|</span><a href="' + PAGES.confidentialite + '">Politique de confidentialité</a><span>|</span><a href="' + PAGES.mentions + '">Mentions légales</a></div>' +
      '</div></div></footer>' +
      '<div class="drawer drawer--left" id="ov-menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true"><div class="drawer__head">' +
        '<img src="' + LOGO + '" alt="ORVYA" style="height:24px;width:auto"><button class="icon-btn" data-close aria-label="Fermer le menu">' + I.close + '</button></div>' +
        '<div class="drawer__body"><nav class="mnav__main stagger" aria-label="Catégories"><a href="/collections/bijoux" style="--i:0">Tous les bijoux ' + I.arrow + '</a>' + ORDER.map(function (k, i) { return arrowLink(k, i + 1); }).join('') + '</nav>' +
        '<div class="mnav__sub stagger"><a href="/wishlist" style="--i:5">Mes favoris</a><a href="' + WA_TRACK + '" target="_blank" rel="noopener" style="--i:6">Suivre ma commande</a><a href="' + PAGES.livraison + '" style="--i:7">Livraison</a><a href="' + PAGES.retours + '" style="--i:8">Retours &amp; échanges</a><a href="' + PAGES.faq + '" style="--i:9">Questions fréquentes</a><a href="' + PAGES.garantie + '" style="--i:10">Garantie</a><a href="' + PAGES.conditions + '" style="--i:11">Conditions de vente</a><a href="' + PAGES.contact + '" style="--i:12">Nous contacter</a></div>' +
        '<div class="mnav__wa stagger"><a class="btn btn--ghost btn--full" style="--i:13" href="' + WA + '" target="_blank" rel="noopener">Écrivez-nous sur WhatsApp</a></div></div></div>' +
      '<div class="drawer drawer--right" id="ov-cart" role="dialog" aria-modal="true" aria-labelledby="ov-cart-title" aria-hidden="true"><div class="drawer__head"><h2 class="drawer__title" id="ov-cart-title">Votre panier</h2>' +
        '<button class="icon-btn" data-close aria-label="Fermer le panier">' + I.close + '</button></div><div class="drawer__body" id="ov-cart-body"></div><div class="drawer__foot" id="ov-cart-foot"></div></div>' +
      '<div class="drawer drawer--right" id="ov-filters" role="dialog" aria-modal="true" aria-labelledby="ov-filters-title" aria-hidden="true"><div class="drawer__head"><h2 class="drawer__title" id="ov-filters-title">Filtrer</h2>' +
        '<button class="icon-btn" data-close aria-label="Fermer les filtres">' + I.close + '</button></div><div class="drawer__body filters" id="ov-filters-body"></div>' +
        '<div class="drawer__foot" style="display:grid;grid-template-columns:1fr 1.6fr;gap:8px"><button class="btn btn--ghost" data-filter-reset>Effacer</button><button class="btn" data-close id="ov-filters-apply">Voir les résultats</button></div></div>' +
      '<div class="drawer drawer--right" id="ov-pick" role="dialog" aria-modal="true" aria-labelledby="ov-pick-title" aria-hidden="true"><div class="drawer__head"><h2 class="drawer__title" id="ov-pick-title">Choisir un bijou</h2>' +
        '<button class="icon-btn" data-close aria-label="Fermer le choix">' + I.close + '</button></div><div class="drawer__body" id="ov-pick-body"></div></div>' +
      '<div class="search" id="ov-search" role="dialog" aria-modal="true" aria-label="Recherche" aria-hidden="true"><div class="wrap"><form class="search__bar" id="ov-search-form" role="search" action="/search">' + I.search +
        '<label class="sr-only" for="ov-search-input">Rechercher un bijou</label><input class="search__input" id="ov-search-input" name="q" type="search" placeholder="Bague, collier, zircon…" autocomplete="off" enterkeyhint="search">' +
        '<button type="button" class="icon-btn" data-close aria-label="Fermer la recherche">' + I.close + '</button></form><div class="search__body" id="ov-search-body"></div></div></div>' +
      '<div class="veil" id="ov-veil"></div><div class="sticky-buy" id="ov-sticky" aria-hidden="true"></div><div class="toasts" id="ov-toasts" aria-live="polite" aria-atomic="false"></div></div>');
    d.body.appendChild(end);
    $('#ov-veil').addEventListener('click', function () { closeAll(); });
    $('#ov-search-input').addEventListener('input', function (e) { clearTimeout(sTimer); sTimer = setTimeout(function () { renderSearch(e.target.value); }, 120); });
    function onFilterInput(e) {
      var box = e.currentTarget, t = e.target;
      if (t.name === 'cat') filters.cats = $$('input[name=cat]:checked', box).map(function (i) { return i.value; });
      if (t.name === 'tag') filters.tags = $$('input[name=tag]:checked', box).map(function (i) { return i.value; });
      if (t.name === 'instock') filters.inStock = t.checked;
      if (t.classList.contains('ov-price-range')) {
        filters.maxPrice = +t.value;
        $$('.ov-price-val').forEach(function (v) { v.textContent = fmt(filters.maxPrice); });
      }
      curPage = 1; refreshGrid(); applyLabel();
    }
    $('#ov-filters-body').addEventListener('change', onFilterInput);
    $('#ov-filters-body').addEventListener('input', onFilterInput);
    syncCounts();
  }

  /* ---------- 11. Tiroirs ---------- */
  var openEl = null, lastFocus = null, sTimer;
  function open(id) {
    if (openEl) closeAll(true);
    var x = $('#' + id); if (!x) return;
    lastFocus = d.activeElement; openEl = x;
    if (id === 'ov-filters') renderFilters();
    if (id === 'ov-cart') { renderCart(); refreshCart(); }
    x.classList.add('was-open', 'is-open'); x.setAttribute('aria-hidden', 'false');
    $('#ov-veil').classList.add('is-on'); root.classList.add('ov-locked');
    $$('[aria-controls="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () { var f = id === 'ov-search' ? $('#ov-search-input') : x.querySelector('button,[href],input,select'); if (f) f.focus({ preventScroll: true }); }, id === 'ov-search' ? 60 : 120);
    if (id === 'ov-search') renderSearch($('#ov-search-input').value);
  }
  function closeAll(silent) {
    if (!openEl) return;
    var id = openEl.id;
    openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true');
    $$('[aria-controls="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    $('#ov-veil').classList.remove('is-on'); root.classList.remove('ov-locked');
    openEl = null;
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openEl) { closeAll(); return; }
    if (e.key === 'Tab' && openEl) {
      var f = $$('a[href],button:not([disabled]),input:not([type=hidden]),select,textarea,[tabindex="0"]', openEl).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  function toast(msg, action, act) {
    var box = $('#ov-toasts'); if (!box) return;
    var t = d.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
    t.innerHTML = I.check + '<span>' + msg + '</span>' + (action ? (typeof act === 'function' ? '<button>' + action + '</button>' : '<a href="' + act + '">' + action + '</a>') : '');
    function kill() { t.classList.add('out'); setTimeout(function () { t.remove(); }, 300); }
    if (typeof act === 'function') t.querySelector('button').onclick = function () { act(); kill(); };
    box.appendChild(t);
    setTimeout(kill, action ? 5000 : 3200);
  }

  /* ---------- 12. Recherche ---------- */
  function sItem(p, i, terms) {
    var name = esc(p.name);
    terms.forEach(function (t) { var k = norm(p.name).indexOf(t); if (k >= 0) { var raw = p.name.slice(k, k + t.length); name = name.replace(esc(raw), '<mark>' + esc(raw) + '</mark>'); } });
    return '<a class="s-item" style="--i:' + i + '" href="/products/' + p.slug + '">' + img(p.img, '') + '<span><span class="card__cat" style="display:block">' + esc(p.cat) + '</span><span style="font:500 1.15rem/1.2 var(--f-display)">' + name + '</span></span><span class="price" style="font-size:14px">' + fmt(p.price) + '</span></a>';
  }
  function renderSearch(q) {
    var body = $('#ov-search-body'); if (!body) return;
    data().then(function (list) {
      var terms = norm(q).split(/\s+/).filter(Boolean);
      if (!terms.length) {
        body.innerHTML = '<p class="eyebrow" style="margin-bottom:12px">Suggestions</p><div class="chips">' + ORDER.map(function (k) { return '<a class="chip" href="/collections/' + k + '">' + CATS[k].name + '</a>'; }).join('') +
          '<button class="chip" data-suggest="zircon">Zircon</button><button class="chip" data-suggest="perles">Perles</button></div>' +
          (list.length ? '<p class="eyebrow" style="margin:28px 0 4px">Pièces signature</p><div class="s-results">' + list.slice(0, 4).map(function (p, i) { return sItem(p, i, []); }).join('') + '</div>' : '');
        markLoaded(); return;
      }
      var res = searchBase(q, list);
      body.innerHTML = res.length
        ? '<p class="eyebrow" style="margin-bottom:4px">' + plural(res.length, 'résultat', 'résultats') + '</p><div class="s-results">' + res.map(function (p, i) { return sItem(p, i, terms); }).join('') + '</div><a class="link-arrow" style="margin-top:20px" href="/search?q=' + encodeURIComponent(q) + '">Voir tous les résultats ' + I.arrow + '</a>'
        : '<p style="padding:12px 0">Aucun bijou ne correspond à « ' + esc(q) + ' ». Essayez « collier », « zircon » ou « bague ».</p>';
      markLoaded();
    });
  }

  /* ---------- 13. Panier EasyOrders ---------- */
  var cart = null, cartP = null, queue = Promise.resolve(), pending = {};
  function hydrated() { return w.orvyaHydrated ? w.orvyaHydrated() : !!$('.ab-footer-grid'); }
  function goCheckout() {
    var r = w.next && w.next.router;
    if (r && r.push && hydrated()) { closeAll(true); r.push('/checkout'); }
    else location.href = '/checkout';
  }
  function whenApp(fn) {
    if (hydrated()) return fn();
    if (w.orvyaBoot) try { w.orvyaBoot(); } catch (e) {}
    var t0 = Date.now(), iv = setInterval(function () { if (hydrated() || Date.now() - t0 > 10000) { clearInterval(iv); fn(); } }, 80);
  }
  function app() { return new Promise(function (r) { whenApp(r); }); }
  /* Attend le demarrage du code EasyOrders sans le provoquer. */
  function whenBooted() { return waitFor(function () { return !w.orvyaBoot || w.__orvyaBootBy || hydrated(); }, 60000); }
  function guest() { try { return JSON.parse(localStorage.getItem('guest-id')).state.guestId; } catch (e) { return ''; } }
  function refreshCart() {
    var g = guest();
    if (!g) { cart = cart || []; renderCart(); return Promise.resolve(cart); }
    cartP = Promise.all([fetch(API + 'cart-items/guest?guest_id=' + encodeURIComponent(g) + '&limit=100&join=product', { credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : []; }), data()]).then(function (res) {
      var items = Array.isArray(res[0]) ? res[0] : (res[0].data || []), list = res[1];
      cart = items.filter(function (x) { return x.in_cart !== false && x.product; }).map(function (x) {
        var b = bySlug(list, x.product.slug) || {};
        return { slug: x.product.slug, id: x.product_id, name: x.product.name, price: x.price || x.product.price, qty: x.quantity, img: x.product.thumb, cat: b.cat || '' };
      }).filter(function (l) { return !pending[l.slug]; });
      renderCart(); return cart;
    }).catch(function () { cart = cart || []; renderCart(); return cart; });
    return cartP;
  }
  function cartQty() { return (cart || []).reduce(function (n, l) { return n + l.qty; }, 0); }
  function cartTotal() { return (cart || []).reduce(function (n, l) { return n + l.price * l.qty; }, 0); }
  function lineHTML(l) {
    var on = favOn(l.id);
    return '<div class="line" data-line="' + l.slug + '"><a class="line__img" href="/products/' + l.slug + '">' + img(l.img, l.name) + '</a><div><p class="line__cat">' + esc(l.cat) + '</p>' +
      '<a class="line__name" href="/products/' + l.slug + '">' + esc(l.name) + '</a><div class="line__row"><div class="qty qty--sm" role="group" aria-label="Quantité de ' + esc(l.name) + '">' +
      '<button data-qty="' + l.slug + '" data-d="-1" aria-label="Diminuer">' + I.minus + '</button><output>' + l.qty + '</output><button data-qty="' + l.slug + '" data-d="1" aria-label="Augmenter">' + I.plus + '</button></div>' +
      '<button class="line__rm" data-remove="' + l.slug + '">' + I.trash + ' Retirer</button></div></div>' +
      '<div class="line__right"><p class="line__price">' + fmt(l.price * l.qty) + '</p>' +
      '<button class="line__fav' + (on ? ' is-on' : '') + '" data-fav="' + l.id + '" aria-pressed="' + on + '" aria-label="Favoris">' + I.heart + '</button></div></div>';
  }
  function summaryRows() {
    var c = cut(), t = cartTotal(), n = cartQty();
    return '<div class="sum-row"><span>Sous-total (' + plural(n, 'article', 'articles') + ')</span><span>' + fmt(t) + '</span></div>' + (c ? '<div class="sum-row"><span>Bijou offert</span><span class="free">−' + fmt(c) + '</span></div>' : '') + '<div class="sum-row"><span>Livraison</span><span class="free">Offerte</span></div><div class="sum-row sum-row--total"><span>Total</span><span>' + fmt(t - c) + '</span></div>';
  }
  function miniAssure() { return '<div class="mini-assure"><span>' + I.cash + ' Paiement en espèces à la livraison</span><span>' + I.box + ' Ouvrez votre colis avant de payer</span><span>' + I.phone + ' Commande confirmée par téléphone</span></div>'; }
  function renderCart() {
    syncCut();
    var n = cartQty();
    countBadge('ov-cart-count', n);
    var title = $('#ov-cart-title'), body = $('#ov-cart-body'), foot = $('#ov-cart-foot');
    if (title) title.textContent = n ? 'Votre panier (' + n + ')' : 'Votre panier';
    if (body && cart) {
      body.innerHTML = n ? '<div class="free-bar">' + I.truck + ' Livraison offerte sur votre commande</div>' + cart.map(lineHTML).join('') : emptyCart();
      foot.style.display = n ? '' : 'none';
      foot.innerHTML = n ? (cut() ? '<div class="sum-row"><span>Bijou offert</span><span class="free">−' + fmt(cut()) + '</span></div>' : '') + '<div class="sum-row sum-row--total" style="margin:0"><span>Total</span><span>' + fmt(cartTotal() - cut()) + '</span></div>' +
        '<a class="btn btn--full" style="margin-top:12px" href="/checkout" data-checkout>' + I.lock + ' Passer la commande ' + I.arrow + '</a>' +
        '<p class="muted" style="display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:12.5px"><span>Paiement à la livraison</span><a class="link-u" href="/cart">Voir le panier</a></p>' : '';
    }
    var pageEl = $('#ov-cart-page'); if (pageEl) pageEl.innerHTML = cartPageInner();
    var cn = $('#ov-cart-n'); if (cn) cn.textContent = n ? '(' + n + ')' : '';
    var sum = $('#ov-co-sum'); if (sum) sum.outerHTML = coSummary(sum.classList.contains('is-open'));
    root.style.setProperty('--ov-total', '"' + fmt(cartTotal() - cut()) + '"');
    markLoaded();
  }
  function themeCart(slug, act) {
    queue = queue.then(function () {
      function line() { return $$('[data-cart="item"]').filter(function (li) { var a = li.querySelector('a[href]'); return a && a.getAttribute('href') === '/products/' + slug; })[0]; }
      return app().then(function () {
        if (line()) return line();
        var b = $('#__next .cart-btn'); if (b) b.click();
        return waitFor(line, 5000);
      }).then(function (li) {
        if (!li) return;
        var q = $('[data-cart="item-quantity"]', li), before = q ? q.textContent : '';
        var btn = $('[data-cart="item-' + act + '"]', li); if (btn) btn.click();
        return waitFor(function () { return !li.isConnected || (q && q.textContent !== before); }, 5000);
      }).then(function () { var r = themeCartOpen(), c = r && $('[data-cart="close-button"]', r); if (c) c.click(); return new Promise(function (ok) { setTimeout(ok, 250); }); });
    }).catch(function () {});
    return queue;
  }
  function setQty(slug, dlt) {
    var l = (cart || []).filter(function (x) { return x.slug === slug; })[0]; if (!l) return;
    var q = Math.max(1, Math.min(9, l.qty + dlt)); if (q === l.qty) return;
    l.qty = q; renderCart();
    themeCart(slug, dlt > 0 ? 'increase' : 'decrease').then(refreshCart);
  }
  function removeLine(slug) {
    var idx = -1; (cart || []).forEach(function (x, i) { if (x.slug === slug) idx = i; }); if (idx < 0) return;
    var removed = cart[idx], rows = $$('.ov [data-line="' + slug + '"]');
    function done() { cart = cart.filter(function (x) { return x.slug !== slug; }); renderCart(); }
    if (rows.length && !reduced()) { rows.forEach(function (r) { r.classList.add('is-leaving'); }); setTimeout(done, 280); } else done();
    var job = { timer: setTimeout(commit, 5000) };
    pending[slug] = job;
    function commit() { if (pending[slug] !== job) return; clearTimeout(job.timer); delete pending[slug]; job.p = themeCart(slug, 'remove').then(refreshCart); }
    job.commit = commit;
    toast(esc(removed.name) + ' retiré du panier', 'Annuler', function () {
      if (pending[slug] !== job) return; clearTimeout(job.timer); delete pending[slug];
      cart.splice(Math.min(idx, cart.length), 0, removed); renderCart();
    });
  }
  function flushRemovals() { Object.keys(pending).forEach(function (s) { pending[s].commit(); }); return queue; }
  function flyToCart(fromImg) {
    if (reduced() || !fromImg) return;
    var a = fromImg.getBoundingClientRect(), b = $('#ov-cart-btn').getBoundingClientRect();
    if (!a.width) return;
    var f = d.createElement('img'); f.src = fromImg.currentSrc || fromImg.src; f.className = 'flyer'; f.alt = '';
    var wd = Math.min(a.width, 160), h = wd * 1.15;
    f.style.left = (a.left + (a.width - wd) / 2) + 'px'; f.style.top = (a.top + (a.height - h) / 2) + 'px'; f.style.width = wd + 'px'; f.style.height = h + 'px';
    var holder = $('.ov-end'); holder.appendChild(f);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    f.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + dx * 0.55 + 'px,' + (dy * 0.35 - 60) + 'px) scale(.55)', opacity: 0.95, offset: 0.55 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12)', opacity: 0.2 }],
      { duration: 750, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = function () { f.remove(); };
  }
  function themeCartOpen() { var r = $('[data-cart="root"]'); return r && (next.inert || next.getAttribute('aria-hidden') === 'true') ? r : null; }
  function closeThemeCart() {
    queue = queue.then(function () {
      return waitFor(themeCartOpen, 2500).then(function (r) { var c = r && $('[data-cart="close-button"]', r); if (c) c.click(); return new Promise(function (ok) { setTimeout(ok, 250); }); });
    }).catch(function () {});
    return queue;
  }
  function themeQuick(slug) {
    var links = $$('#__next a[href="/products/' + slug + '"]');
    for (var i = 0; i < links.length; i++) {
      var c = links[i].matches('.ab-pgrid-card') ? links[i] : links[i].closest('.ab-pgrid-card, li, article, [class*="card"]');
      var b = c && c.querySelector('.ab-card-cart-btn, .ab-desktop-quick-btn');
      if (b) return b;
    }
    return null;
  }
  function setThemeQty(n) {
    var box = $('#__next #product-id .quantity_btn_container'); if (!box) return Promise.resolve();
    var btns = $$('button', box), inc = btns[0], dec = btns[btns.length - 1], tries = 0;
    function val() { var i = box.querySelector('input'); return +(i ? i.value : (box.textContent.match(/\d+/) || ['1'])[0]) || 1; }
    return new Promise(function (res) {
      (function step() {
        var cur = val(); if (cur === n || tries++ > 20) return res();
        (cur < n ? inc : dec).click();
        setTimeout(function () { if (tries === 1 && (val() - cur) * (n - cur) < 0) { var t = inc; inc = dec; dec = t; } step(); }, 40);
      })();
    });
  }
  function themePdpBtn(kind) {
    var root0 = $('#__next #product-id'); if (!root0) return null;
    if (kind === 'buy') return $('button.checkout_btn', root0);
    var q = $('.quantity_btn_container', root0);
    return $('button.add_to_cart_btn', root0) || (q && q.parentElement && q.parentElement.querySelector(':scope > button'));
  }
  function added(name) {
    toast(esc(name) + ' ajouté au panier', 'Voir', function () { open('ov-cart'); });
    return closeThemeCart().then(refreshCart);
  }

  /* ---------- 14. Favoris ---------- */
  function countBadge(id, n) { var c = $('#' + id); if (!c) return; var was = c.textContent; c.textContent = n; c.classList.toggle('is-on', n > 0); if (String(n) !== was && n > 0 && !reduced()) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } }
  function wish() { try { return (JSON.parse(localStorage.getItem('wish-list')) || {}).state.wishListProducts || []; } catch (e) { return []; } }
  function wishIds() { return wish().map(function (p) { return p && (p.id || p.product_id); }); }
  function syncCounts() { countBadge('ov-fav-count', wish().length); if (cart) countBadge('ov-cart-count', cartQty()); }
  function toggleFav(id, btn) {
    data().then(function (list) {
      var raw = null, p = list.filter(function (x) { return x.id === id; })[0];
      try { raw = JSON.parse(localStorage.getItem('wish-list')); } catch (e) {}
      if (!raw || !raw.state) raw = { state: { wishListProducts: [] }, version: 0 };
      var arr = raw.state.wishListProducts || [], at = -1;
      arr.forEach(function (x, i) { if (x && x.id === id) at = i; });
      var on = at < 0;
      if (on) { if (!p) return; arr.push({ id: p.id, slug: p.slug, name: p.name, price: p.price, thumb: p.img, images: [] }); } else arr.splice(at, 1);
      raw.state.wishListProducts = arr;
      try { localStorage.setItem('wish-list', JSON.stringify(raw)); } catch (e) { return; }
      syncFav(); syncCounts();
      btn.classList.remove('pop'); void btn.offsetWidth; if (on) btn.classList.add('pop');
      toast(on ? 'Ajouté à vos favoris' : 'Retiré de vos favoris', on ? 'Voir' : '', '/wishlist');
      if (!on && curView === 'favorites') { var c = btn.closest('.card'); if (c) { c.style.transition = 'opacity .3s, transform .3s'; c.style.opacity = 0; c.style.transform = 'scale(.96)'; } setTimeout(function () { render(true); }, 300); }
    });
  }
  function syncFav() {
    var ids = wishIds();
    $$('.ov [data-fav]').forEach(function (b) { var on = ids.indexOf(b.getAttribute('data-fav')) >= 0; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
  }

  /* ---------- 15. Clics ---------- */
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.ov button, .ov a');
    if (!t) return;
    var A = function (k) { return t.getAttribute(k); };
    if (t.tagName === 'A' && openEl && A('href') && !/^https?:/.test(A('href'))) closeAll(true);
    if (t.hasAttribute('data-checkout')) { e.preventDefault(); (Object.keys(pending).length ? flushRemovals() : Promise.resolve()).then(goCheckout); return; }
    if (A('data-fav')) { e.preventDefault(); toggleFav(A('data-fav'), t); return; }
    if (A('data-open')) { e.preventDefault(); open(A('data-open')); return; }
    if (t.hasAttribute('data-close')) { e.preventDefault(); closeAll(); return; }
    if (A('data-suggest')) { var si = $('#ov-search-input'); si.value = A('data-suggest'); renderSearch(si.value); return; }
    if (t.classList.contains('acc__btn')) { var a = t.parentElement, on = a.classList.toggle('is-open'); t.setAttribute('aria-expanded', on); return; }
    if (A('data-step')) { var o = $('#ov-qty'); o.textContent = Math.max(1, Math.min(9, +o.textContent + +A('data-step'))); return; }
    if (A('data-qty')) { setQty(A('data-qty'), +A('data-d')); return; }
    if (A('data-remove')) { removeLine(A('data-remove')); return; }
    if (A('data-view')) { viewMode = A('data-view'); $$('.ov .view-toggle button').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-view') === viewMode); }); refreshGrid(); return; }
    if (A('data-page')) { curPage = +A('data-page'); refreshGrid(); scrollTo({ top: 180, behavior: reduced() ? 'auto' : 'smooth' }); return; }
    if (t.hasAttribute('data-filter-reset')) {
      filters = { cats: [], maxPrice: null, tags: [], inStock: false, sort: filters.sort };
      curPage = 1;
      var sb = $('#ov-coll-sidebar'); if (sb && gridBase) sb.innerHTML = sidebarHTML(gridBase.slug || 'bijoux', currentBase());
      refreshGrid(); if (openEl && openEl.id === 'ov-filters') renderFilters(); return;
    }
    if (A('data-unfilter')) {
      var kv = A('data-unfilter').split(':'), f = filters;
      if (kv[0] === 'cat') f.cats = f.cats.filter(function (x) { return x !== kv[1]; });
      if (kv[0] === 'tag') f.tags = f.tags.filter(function (x) { return x !== kv[1]; });
      if (kv[0] === 'instock') f.inStock = false;
      if (kv[0] === 'price') f.maxPrice = null;
      curPage = 1;
      var sb2 = $('#ov-coll-sidebar'); if (sb2 && gridBase) sb2.innerHTML = sidebarHTML(gridBase.slug || 'bijoux', currentBase());
      refreshGrid(); return;
    }
    if (A('data-offer')) { offer.on = A('data-offer') === '3'; renderOffer(); var ob = $('[data-offer="' + A('data-offer') + '"]'); if (ob) ob.focus({ preventScroll: true }); return; }
    if (A('data-pick-open')) { openPick(+A('data-pick-open')); return; }
    if (A('data-pick-tab')) { offer.tab = A('data-pick-tab') === 'tout' ? '' : A('data-pick-tab'); renderPick(); return; }
    if (A('data-pick')) { pickItem(A('data-pick')); return; }
    if (offer.on && curView === 'product' && (A('data-padd') || A('data-buy'))) {
      e.preventDefault();
      if (offerMissing()) openPick(offerMissing()); else offerToCart(t, A('data-buy') ? '/checkout' : '/cart');
      return;
    }
    if (A('data-padd')) {
      e.preventDefault();
      if (t.classList.contains('is-loading')) return;
      var qty = +$('#ov-qty').textContent, src = $('.ov .pdp-main');
      t.classList.add('is-loading');
      app().then(function () { return setThemeQty(qty); }).then(function () {
        var b = themePdpBtn('add');
        if (!b) { t.classList.remove('is-loading'); location.reload(); return; }
        b.click();
        t.classList.remove('is-loading'); t.classList.add('is-done'); flyToCart(src);
        setTimeout(function () { t.classList.remove('is-done'); }, 1600);
        added($('.ov .pdp__title').textContent);
      });
      return;
    }
    if (A('data-buy')) {
      e.preventDefault();
      var q2 = $('#ov-qty') ? +$('#ov-qty').textContent : 1;
      t.classList.add('is-loading');
      app().then(function () { return setThemeQty(q2); }).then(function () {
        var b = themePdpBtn('buy');
        if (b) { b.click(); setTimeout(function () { t.classList.remove('is-loading'); }, 2500); return; }
        var add = themePdpBtn('add');
        if (!add) { t.classList.remove('is-loading'); location.reload(); return; }
        add.click(); closeThemeCart().then(refreshCart).then(goCheckout);
      });
      return;
    }
    if (A('data-add')) {
      e.preventDefault();
      var slug = A('data-add'), from = t.closest('[data-fly-root]'), fimg = from && from.querySelector('.card__img');
      app().then(function () {
        var b = themeQuick(slug);
        if (!b) { location.href = '/products/' + slug; return; }
        b.click(); flyToCart(fimg);
        t.classList.add('is-done'); var old = t.innerHTML; t.innerHTML = I.check;
        setTimeout(function () { t.classList.remove('is-done'); t.innerHTML = old; }, 1400);
        var nm = from && from.querySelector('.card__name'); added(nm ? nm.textContent : 'Article');
      });
    }
  });
  d.addEventListener('change', function (e) {
    if (e.target.id === 'ov-sort') { filters.sort = e.target.value; curPage = 1; refreshGrid(); }
    if (e.target.closest && e.target.closest('#ov-coll-sidebar')) {
      var box = $('#ov-coll-sidebar'), t = e.target;
      if (t.name === 'cat') filters.cats = $$('input[name=cat]:checked', box).map(function (i) { return i.value; });
      if (t.name === 'tag') filters.tags = $$('input[name=tag]:checked', box).map(function (i) { return i.value; });
      if (t.name === 'instock') filters.inStock = t.checked;
      if (t.classList.contains('ov-price-range')) { filters.maxPrice = +t.value; $$('.ov-price-val').forEach(function (v) { v.textContent = fmt(filters.maxPrice); }); }
      curPage = 1; refreshGrid();
    }
  });
  d.addEventListener('input', function (e) {
    if (e.target.classList && e.target.classList.contains('ov-price-range') && e.target.closest('#ov-coll-sidebar')) {
      filters.maxPrice = +e.target.value;
      $$('.ov-price-val').forEach(function (v) { v.textContent = fmt(filters.maxPrice); });
      curPage = 1; refreshGrid();
    }
  });
  d.addEventListener('submit', function (e) {
    if (e.target.id !== 'ov-news' && e.target.id !== 'ov-footer-news') return;
    e.preventDefault();
    var mailInp = e.target.querySelector('input[type="email"]');
    var mail = mailInp ? mailInp.value.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { if (mailInp) mailInp.focus(); return; }
    whenApp(function () {
      var f = $('#__next form.newsletter-luxe__form'), inp = f && $('input', f);
      if (!inp) { toast('Merci, vous êtes inscrite.'); if (mailInp) mailInp.value = ''; return; }
      var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(inp, mail); inp.dispatchEvent(new Event('input', { bubbles: true }));
      (f.requestSubmit ? f.requestSubmit() : $('button', f).click());
      if (mailInp) mailInp.value = ''; toast('Merci, vous êtes inscrite.');
    });
  });

  /* ---------- 16 bis. Cookies ---------- */
  function ccHTML(prefs) {
    var c = (w.orvyaConsent && w.orvyaConsent.get()) || {};
    var box = function (k, t, s) { return '<label class="check"><input type="checkbox" data-cc-k="' + k + '"' + (c[k] ? ' checked' : '') + '><span><strong>' + t + '</strong><br><span class="muted">' + s + '</span></span></label>'; };
    return '<div class="ov ov-cc" id="ov-cc" role="dialog" aria-modal="false" aria-labelledby="ov-cc-t"><div class="ov-cc__box">' +
      '<p class="ov-cc__t" id="ov-cc-t">Vos choix sur les cookies</p>' +
      '<p class="ov-cc__p">ORVYA utilise des cookies nécessaires au fonctionnement de la boutique (panier, favoris, sécurité). Avec votre accord, nous utilisons aussi des traceurs de mesure d’audience (Saleura) et de publicité (Meta Pixel), qui peuvent transférer des données hors du Maroc. Votre choix est conservé 6 mois et modifiable à tout moment. <a class="link-u" href="' + PAGES.cookies + '">Politique cookies</a></p>' +
      '<div class="ov-cc__prefs"' + (prefs ? '' : ' hidden') + '>' +
        '<label class="check is-off"><input type="checkbox" checked disabled><span><strong>Nécessaires</strong><br><span class="muted">Toujours actifs : la boutique ne fonctionne pas sans eux.</span></span></label>' +
        box('stats', 'Mesure d’audience', 'Saleura : d’où viennent les visiteurs et quelles pages les intéressent.') +
        box('ads', 'Publicité', 'Meta Pixel : mesure de nos publicités Facebook et Instagram.') + '</div>' +
      '<div class="ov-cc__btns"><button class="btn" type="button" data-cc="refuse">Tout refuser</button>' +
        (prefs ? '<button class="btn btn--ghost" type="button" data-cc="save">Enregistrer</button>' : '<button class="btn btn--ghost" type="button" data-cc="custom">Personnaliser</button>') +
        '<button class="btn" type="button" data-cc="accept">Tout accepter</button></div></div></div>';
  }
  function ccShow(prefs) {
    if (!w.orvyaConsent) return;
    var old = $('#ov-cc'); if (old) old.remove();
    d.body.appendChild(el(ccHTML(prefs)));
    root.classList.add('ov-cc-on');
    if (prefs) { var f = $('#ov-cc [data-cc-k]'); if (f) f.focus(); }
  }
  function ccClose() { var b = $('#ov-cc'); if (b) b.remove(); root.classList.remove('ov-cc-on'); }
  d.addEventListener('click', function (e) {
    var o = e.target.closest && e.target.closest('[data-ov-consent]');
    if (o) { e.preventDefault(); ccShow(true); return; }
    var b = e.target.closest && e.target.closest('#ov-cc [data-cc]'); if (!b) return;
    var a = b.getAttribute('data-cc'), C = w.orvyaConsent;
    if (a === 'custom') { $('#ov-cc .ov-cc__prefs').hidden = false; b.outerHTML = '<button class="btn btn--ghost" type="button" data-cc="save">Enregistrer</button>'; return; }
    var val = function (k) { var i = $('#ov-cc [data-cc-k="' + k + '"]'); return !!(i && i.checked); };
    ccClose();
    if (a === 'accept') C.set(true, true); else if (a === 'refuse') C.set(false, false); else C.set(val('ads'), val('stats'));
  });
  if (w.orvyaConsent && !w.orvyaConsent.get()) ccShow(false);

  /* ---------- 16 ter. Contact ---------- */
  d.addEventListener('submit', function (e) {
    if (e.target.id !== 'ov-contact') return;
    e.preventDefault();
    var f = e.target, ok = true;
    ['name', 'message'].forEach(function (n) { var i = f.elements[n], bad = !i.value.trim(); i.closest('.field').classList.toggle('has-error', bad); if (bad && ok) { ok = false; i.focus(); } });
    if (!ok) return;
    var txt = 'Bonjour ORVYA,\n' + f.elements.message.value.trim() + '\n\n— ' + f.elements.name.value.trim() + '\nSujet : ' + f.elements.subject.value +
      (f.elements.order.value.trim() ? '\nCommande n° ' + f.elements.order.value.trim() : '');
    w.open(WA + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  });

  /* ---------- 16. Mouvement ---------- */
  d.addEventListener('load', function (e) { if (e.target.tagName === 'IMG' && e.target.closest && e.target.closest('.ov')) e.target.classList.add('is-loaded'); }, true);
  d.addEventListener('error', function (e) { if (e.target.tagName === 'IMG' && e.target.closest && e.target.closest('.ov')) e.target.classList.add('is-loaded'); }, true);
  function markLoaded() { $$('.ov img.fade-img').forEach(function (i) { if (i.complete && i.naturalWidth) i.classList.add('is-loaded'); }); }
  var io;
  function initReveal() {
    var els = $$('.ov [data-rv]:not(.is-in)');
    if (reduced() || !('IntersectionObserver' in w)) { els.forEach(function (x) { x.classList.add('is-in'); }); return; }
    io = io || new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -6% 0px', threshold: .1 });
    els.forEach(function (x) { io.observe(x); });
  }
  addEventListener('scroll', function () {
    header.classList.toggle('is-scrolled', scrollY > 8);
    if (stickyBox && !stickyTick) { stickyTick = true; requestAnimationFrame(function () { stickyTick = false; updateSticky(); }); }
  }, { passive: true });
  function afterRender() { markLoaded(); initReveal(); syncFav(); }

  /* ---------- 17. Page de commande (/checkout) ---------- */
  function coSummary(isOpen) {
    var n = cartQty();
    return '<div class="ov ov-dc" id="ov-co-sum-wrap"><aside class="summary co-sum' + (isOpen ? ' is-open' : '') + '" id="ov-co-sum">' +
      '<button class="co-sum-toggle" type="button" aria-expanded="' + !!isOpen + '"><span>Votre commande · ' + plural(n, 'article', 'articles') + '</span>' + I.chev + '</button>' +
      '<div class="co-sum__panel"><div><h2>Votre commande <span class="muted" style="font-size:14px;font-family:var(--f-texte);font-weight:400">(' + plural(n, 'article', 'articles') + ')</span></h2>' +
      (cart || []).map(function (l) {
        return '<div class="co-line"><div class="co-line__img">' + img(l.img, l.name) + '<b>' + l.qty + '</b></div><div><p style="font:500 1.08rem/1.2 var(--f-display)">' + esc(l.name) + '</p><p class="muted" style="font-size:12px">' + esc(l.cat) + '</p></div><span style="font-weight:500;font-size:14.5px">' + fmt(l.price * l.qty) + '</span></div>';
      }).join('') +
      '<div style="margin-top:12px">' + summaryRows() + '</div>' +
      '<div class="co-pack"><div><strong>' + I.gift + ' Un emballage soigné ORVYA</strong><span>Votre bijou est livré dans un écrin élégant, prêt à offrir.</span></div><img src="' + GIFT_IMG + '" alt="Écrin ORVYA"></div>' +
      miniAssure() + '</div></div></aside></div>';
  }
  var coObs = null, coTotal = null;
  function coFields(form) {
    var ph = { full_name: 'Ex. : Fatima El Amrani', phone: '06 12 34 56 78', government: 'Ex. : Casablanca', address: 'Quartier, rue, numéro, résidence...' };
    Object.keys(ph).forEach(function (k) { var i = form.querySelector('[name="' + k + '"]'); if (i && !i.getAttribute('placeholder')) i.setAttribute('placeholder', ph[k]); });
    var b = form.querySelector('button.checkout_buy_now'), st = b && b.style;
    if (st && st.getPropertyValue('font-weight') !== '500') {
      st.setProperty('font-family', 'var(--f-texte)', 'important'); st.setProperty('font-weight', '500', 'important');
      st.setProperty('font-size', '14px', 'important'); st.setProperty('letter-spacing', '.03em', 'important'); st.setProperty('line-height', '1.3', 'important');
    }
  }
  function decorateCheckout() {
    if (curView !== 'checkout') return;
    var form = $('#__next form#checkout-form'), box = $('#__next .checkout_container');
    if (!form || !box) return;
    root.classList.add('ov-co-ready');
    if (!$('#ov-co-steps', box)) box.insertAdjacentHTML('afterbegin', '<div class="ov ov-dc" id="ov-co-steps"><div class="co-steps" aria-label="Étapes de commande">' +
      '<div class="co-steps__item is-done"><span class="co-steps__num">' + I.bag + '</span><span>Panier ✓</span></div><span class="co-steps__line" aria-hidden="true"></span>' +
      '<div class="co-steps__item is-active"><span class="co-steps__num">2</span><span>Coordonnées</span></div><span class="co-steps__line" aria-hidden="true"></span>' +
      '<div class="co-steps__item"><span class="co-steps__num">3</span><span>Confirmation</span></div></div></div>');
    if (!$('#ov-co-sum-wrap', box)) { var s = $('#ov-co-sum-wrap'); if (s) s.remove(); box.insertAdjacentHTML('beforeend', coSummary(false)); }
    if (!$('#ov-co-head', form)) form.insertAdjacentHTML('afterbegin', '<div class="ov ov-dc" id="ov-co-head"><div class="co ov-dc">' +
      '<h2>Vos coordonnées</h2><p class="muted" style="margin:0 0 22px;font-size:14px">Nous vous appelons pour confirmer la commande avant l’expédition.</p></div></div>');
    var btnBox = $('#checkout-button', form);
    if (btnBox && !$('#ov-co-pay', form)) btnBox.insertAdjacentHTML('beforebegin', '<div class="ov ov-dc" id="ov-co-pay"><div class="co ov-dc"><h2 style="margin-top:28px;margin-bottom:14px">Mode de paiement</h2>' +
      '<div class="pay-opt"><span class="dot" aria-hidden="true"></span><span class="pay-opt__ico">' + I.cash + '</span><div><strong>Paiement en espèces à la livraison</strong><span>Vous ouvrez le colis, vérifiez votre bijou, puis payez le livreur.</span></div></div>' +
      '<div class="ship-opt"><div class="ship-opt__left">' + I.truck + '<div><strong>Livraison</strong><span>' + I.clock.replace('<svg', '<svg style="width:13px;height:13px;display:inline;vertical-align:-2px;margin-right:4px"') + ' Délai estimé : 2 à 4 jours ouvrés</span></div></div><span class="pill-free">Offerte</span></div>' +
      '<label class="check ov-cgv"><input type="checkbox" id="ov-cgv"' + (cgvOk ? ' checked' : '') + '><span>J’ai lu et j’accepte les <a class="link-u" href="' + PAGES.conditions + '" target="_blank" rel="noopener">conditions générales de vente</a> et la <a class="link-u" href="' + PAGES.confidentialite + '" target="_blank" rel="noopener">politique de confidentialité</a>.</span></label>' +
      '<p class="ov-cgv__err" id="ov-cgv-err" role="alert" hidden>Cochez la case pour accepter les conditions générales de vente et confirmer votre commande.</p></div></div>');
    if (btnBox && !$('#ov-co-trust', form)) btnBox.insertAdjacentHTML('afterend', '<div class="ov ov-dc" id="ov-co-trust"><div class="co-trust-mini">' +
      '<div>' + I.shield + '<div><strong>Paiement sécurisé</strong><span>À la livraison</span></div></div>' +
      '<div>' + I.box + '<div><strong>Vérification du colis</strong><span>Ouvrez avant de payer</span></div></div>' +
      '<div>' + I.swap + '<div><strong>Retours faciles</strong><span>Sous 7 jours</span></div></div></div></div>');
    coFields(form);
    markLoaded();
    if (!coObs) { coObs = new MutationObserver(function () { var f = $('#__next form#checkout-form'); if (!$('#ov-co-head') || !$('#ov-co-pay') || !$('#ov-co-sum-wrap') || !$('#ov-co-steps')) decorateCheckout(); else if (f) { coFields(f); var pt = platformTotal(); if (pt !== coTotal) { coTotal = pt; renderCart(); } } }); coObs.observe(next, { childList: true, subtree: true }); }
  }
  var cgvOk = false;
  function cgvGuard(e) {
    if (curView !== 'checkout' || cgvOk) return;
    var box = $('#ov-cgv'), form = e.target.closest && e.target.closest('#checkout-form');
    if (!box || !form) return;
    if (e.type === 'click' && !e.target.closest('button.checkout_buy_now, button[type="submit"]')) return;
    e.preventDefault(); e.stopPropagation();
    var err = $('#ov-cgv-err'); if (err) err.hidden = false;
    box.closest('.ov-cgv').classList.add('has-error');
    box.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); box.focus({ preventScroll: true });
  }
  d.addEventListener('click', cgvGuard, true);
  d.addEventListener('submit', cgvGuard, true);
  d.addEventListener('change', function (e) {
    if (e.target.id !== 'ov-cgv') return;
    cgvOk = e.target.checked;
    if (cgvOk) { var err = $('#ov-cgv-err'); if (err) err.hidden = true; e.target.closest('.ov-cgv').classList.remove('has-error'); }
  });
  function initCheckout() {
    refreshCart().then(function (items) {
      if (curView !== 'checkout') return;
      if (!items.length) { root.classList.add('ov-co-empty'); mountPage('<div class="wrap">' + emptyCart() + '</div>'); return; }
      root.classList.remove('ov-co-empty');
      waitFor(function () { var f = $('#__next form#checkout-form'); return f && Object.keys(f).some(function (k) { return k.indexOf('__react') === 0; }) && f; }, 15000).then(decorateCheckout);
    });
  }
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#ov-co-sum .co-sum-toggle'); if (!t) return;
    var s = $('#ov-co-sum'); s.classList.toggle('is-open'); t.setAttribute('aria-expanded', s.classList.contains('is-open'));
  });

  /* ---------- 18. Routeur ---------- */
  var page = null, curView = '', curKey = '', VIEWS = ['collection', 'product', 'search', 'favorites', 'info', 'cart', '404', 'thanks'];
  function viewOf() {
    var p = path();
    if (p === '/') return 'home';
    if (p.indexOf('/checkout') === 0) return 'checkout';
    var v = OVS.view(p);
    var nd = nextData(), pg = (w.next && w.next.router && w.next.router.pathname) || (nd && nd.page);
    if (!v && pg === '/_error' && !/^\/(thanks|order)/.test(p)) return '404';
    return v || 'theme';
  }
  function mountPage(html, after) {
    if (!page) page = $('#ov-page'); /* photo deja posee par le code du head */
    if (!page) { page = el('<main class="ov-page" id="ov-page" tabindex="-1"></main>'); top.appendChild(page); }
    page.innerHTML = html; page.hidden = false; page.classList.remove('ov-pre');
    var af = $('#ov-after'); if (af) af.innerHTML = after || '';
    root.classList.add('ov-page-ready');
    afterRender();
  }
  function render(keepScroll) {
    var v = curView, p = path(), seg = decodeURIComponent(p.split('/')[2] || '');
    if (v === 'collection') { mountPage(vCollection(seg)); data().then(function (list) { if (curView === v) fillCollection(seg, list); }); }
    else if (v === 'search') { var q = new URLSearchParams(location.search).get('q') || ''; mountPage(vSearch(q)); data().then(function (list) { if (curView === v) fillSearch(q, list); }); }
    else if (v === 'favorites') { mountPage(vFavorites(favItems([]))); data().then(function (list) { if (curView === v) { page.innerHTML = vFavorites(favItems(list)); afterRender(); } }); }
    else if (v === 'cart') {
      mountPage(vCart()); refreshCart();
      data().then(function (list) {
        var u = $('#ov-cart-upsell'); if (u && curView === 'cart' && list.length) { u.innerHTML = list.slice(0, 4).map(function (x, i) { return card(x, i, false); }).join(''); afterRender(); }
      });
    }
    else if (v === 'info') {
      var showInfo = function () { var h = vInfo(seg); if (h) mountPage(h); else { curView = '404'; root.classList.add('ov-v-404'); mountPage(vNotFound()); } };
      if (LEGAL) showInfo();
      else { mountPage(vInfoWait()); loadLegal().then(function (L) { if (curView !== v || path() !== p) return; if (L) showInfo(); else { curView = '404'; mountPage(vNotFound()); } }); }
    }
    else if (v === '404') mountPage(vNotFound());
    else if (v === 'thanks') {
      cart = []; countBadge('ov-cart-count', 0);
      mountPage(vThanks(null));
      thanksOrder().then(function (o) { if (curView !== v) return; if (o && o.id) { page.innerHTML = vThanks(o); afterRender(); } else thanksFallback(); });
    }
    else if (v === 'product') {
      productOf(seg).then(function (pr) {
        if (curView !== v) return;
        if (!pr || pr.variants) { root.classList.remove('ov-view', 'ov-v-product'); if (page) page.hidden = true; return; }
        var pre = $('.ov .ov-pre img');
        mountPage(vProduct(pr));
        var main = $('.ov .pdp-main');
        if (pre && main && pre.src === main.src) { pre.className = 'pdp-main'; pre.alt = main.alt; main.replaceWith(pre); }
        initProduct(pr); initOffer(pr); seoProduct(pr);
        var key = path();
        data().then(function (list) { if (curView === v && path() === key) { var rl = $('#ov-related'); if (rl) rl.innerHTML = vRelated(list, pr); afterRender(); } });
        whenBooted().then(function () { return waitFor(function () { return $('#__next #ab-reviews'); }, 8000); }).then(function (has) {
          var after = $('#ov-after');
          if (has || !after || curView !== v || path() !== key || $('#ov-reviews')) return;
          after.insertAdjacentHTML('afterbegin', vReviewsFallback(pr)); afterRender();
        });
        whenBooted().then(function () { return waitFor(function () { return $('#__next #ab-reviews .ab-reviews-score-value'); }, 15000); }).then(syncReviews);
      });
    }
    if (!keepScroll) scrollTo(0, 0);
  }
  function syncView() {
    var v = viewOf(), key = v + '|' + path() + '|' + location.search;
    if (key === curKey) return;
    var first = !curKey;
    curKey = key; curView = v;
    VIEWS.forEach(function (x) { root.classList.toggle('ov-v-' + x, x === v); });
    root.classList.toggle('ov-view', VIEWS.indexOf(v) >= 0);
    root.classList.toggle('ov-is-checkout', v === 'checkout');
    root.classList.remove('ov-co-ready', 'ov-co-empty', 'ov-rev-empty', 'ov-page-ready');
    filters = { cats: [], maxPrice: null, tags: [], inStock: false, sort: 'reco' }; curPage = 1; gridBase = null;
    hideSticky();
    if (page) page.hidden = true;
    var af = $('#ov-after'); if (af) af.innerHTML = '';
    syncHome();
    seoView(v, path());
    if (VIEWS.indexOf(v) >= 0) render(first);
    if (v === 'checkout') initCheckout();
    var slug = (path().match(/^\/collections\/([^\/]+)/) || [])[1] || '';
    $$('.ov .nav a[data-nav]').forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === slug); });
  }

  /* ---------- 19. Suivi ---------- */
  var tick = 0, lastCount = null, started = false;
  function watch() {
    tick = 0;
    if (!started) return;
    syncView();
    var c = $('#__next #header-cart-count'), n = c ? c.getAttribute('data-count-value') || c.textContent : null;
    if (n !== lastCount) { if (lastCount !== null) refreshCart(); lastCount = n; }
    if (curView === 'product' && $('#__next #ab-reviews')) syncReviews();
    syncCounts();
  }
  new MutationObserver(function () { if (!tick) tick = setTimeout(watch, 120); }).observe(d.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-count-value'] });
  addEventListener('storage', function (e) { if (e.key === 'wish-list') { syncCounts(); syncFav(); } });
  addEventListener('popstate', function () { setTimeout(watch, 0); });
  function start() { if (started) return; started = true; mountEnd(); watch(); afterRender(); }
  if (/^(home|collection|product)$/.test(viewOf())) data(); /* la liste des bijoux est demandee tout de suite, sans attendre la fin de la page */
  if (d.getElementById('__NEXT_DATA__') || d.readyState !== 'loading') start();
  else (function wait() { if (d.getElementById('__NEXT_DATA__') || d.readyState !== 'loading') start(); else setTimeout(wait, 25); })();
  (w.requestIdleCallback || function (f) { setTimeout(f, 1200); })(function () { if (!cart) refreshCart(); }, { timeout: 2500 });
})();
