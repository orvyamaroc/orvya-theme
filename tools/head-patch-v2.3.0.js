// Changements a faire dans le code du head EasyOrders : [avant, apres]. Utilise par la copie locale ET pour la publication.
module.exports=[
 ['if("/"===location.pathname&&!/[?&]orvya_nodefer','if(/^\\/($|products\\/|collections\\/)/.test(location.pathname)&&!/[?&]orvya_nodefer'],
 ['o.appendChild(e.getElementById("ov-hero-tpl").content.cloneNode(!0)))}}();',
  'o.appendChild(e.getElementById("ov-hero-tpl").content.cloneNode(!0)));var g=e.querySelector(\'meta[property="og:image"]\');g&&t.classList.contains("ov-v-product")&&o.insertAdjacentHTML("beforeend",\'<main class="ov-page ov-pre" id="ov-page" tabindex="-1"><div class="wrap"><div class="g-slide"><img src="\'+g.content+\'" alt="" fetchpriority="high"></div></div></main>\');if(/ov-(home|v-(product|collection))/.test(t.className))new MutationObserver(function(m,b){var l=e.querySelector(\'link[href$="style.css"]\'),c;if(l){b.disconnect();c=l.cloneNode();c.media="print";c.onload=function(){c.media="all"};l.replaceWith(c)}}).observe(t,{childList:!0,subtree:!0})}}();'],
 // ancien calcul de hauteur pour la fiche EasyOrders d'origine : inutile quand la notre est affichee
 ['function n(){if(0===location.pathname.indexOf("/products/")){var n=document.querySelector("button.checkout_btn")','function n(){if(0===location.pathname.indexOf("/products/")&&!document.documentElement.classList.contains("ov-v-product")){var n=document.querySelector("button.checkout_btn")'],
 // code sans effet (accueil EasyOrders d'origine, masque) retire : le code du head est limite en taille par EasyOrders
 ["<script>!function(){function t(){document.querySelectorAll(\".rnw-hero__inner .rnw-btn\").forEach(function(t){var e=t.getAttribute(\"href\");e&&\"#\"!==e&&\"/products\"!==e||t.setAttribute(\"href\",\"/collections/bijoux\")})}\"loading\"!==document.readyState&&t(),document.addEventListener(\"DOMContentLoaded\",t),window.orvyaWatch(t)}();</script>",''],
 ["<style>@media (min-width:769px){.rnw-hero__bg img{object-position:50% 40%!important}}</style>",''],
 ["m&&(f=m.content.firstElementChild.cloneNode(!0),e.body.appendChild(f));",''],
 ["var o=e.querySelector(\"#__next main\"),r=e.getElementById(\"eo-header\");if(!v&&o&&r&&f){v=!0;var n=Math.round(r.getBoundingClientRect().bottom+t.scrollY);Math.abs(n-f.offsetTop)>1&&(f.style.top=n+\"px\")}",''],
];
