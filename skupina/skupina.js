/* skupina.js — izriše povezavo BTINOX + BTS iz skupina-data.js.
   Ne urejaj besedil tukaj: vse je v skupina/skupina-data.js. */
(function () {
  'use strict';
  var D = window.SKUPINA; if (!D) return;
  var htmlLang = (document.documentElement.lang || 'sl').toLowerCase();
  var L = htmlLang.indexOf('en') === 0 ? 'en' : htmlLang.indexOf('de') === 0 ? 'de' : 'sl';
  var T = D.text[L];
  var home = { sl: 'index.html', en: 'index-eng.html', de: 'index-de.html' }[L];
  var onHome = !!document.querySelector('[data-skupina]');
  var anchor = (onHome ? '' : home) + '#skupina';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* diagram: BTINOX (ustanovitelj) → BTS Engineering (inženiring podjetje) */
  function vezHTML() {
    return '<div class="skupina-vez">' +
      '<div class="skupina-vez__kartica">' +
        '<img src="' + esc(D.logos.btinox) + '" alt="BTINOX" width="180" height="48" loading="lazy">' +
        '<p class="skupina-vez__vloga">' + esc(T.founder) + '</p>' +
        '<p class="skupina-vez__opis">' + esc(D.btinox.sub[L]) + '</p>' +
      '</div>' +
      '<div class="skupina-vez__puscica" aria-hidden="true"><span>' + esc(T.created) + '</span><i></i></div>' +
      '<div class="skupina-vez__kartica skupina-vez__kartica--bts">' +
        '<img src="' + esc(D.logos.bts) + '" alt="BTS Engineering" width="110" height="86" loading="lazy">' +
        '<p class="skupina-vez__vloga">' + esc(T.child) + '</p>' +
        '<p class="skupina-vez__opis">' + esc(T.childSub) + '</p>' +
      '</div>' +
    '</div>';
  }

  /* vse povezave za BTS vodijo na spletno stran BTS (v ustreznem jeziku), v novem zavihku */
  function btsHref(u) { return D.btsUrl ? D.btsUrl.replace(/\/?$/, '/') + ((D.btsLang || {})[L] || '') + (u || '') : null; }
  var btsHome = btsHref('') || anchor;
  var btsContact = btsHref('kontakt.html') || ((onHome ? '' : home) + '#kontakt_noga');
  var ext = D.btsUrl ? ' target="_blank" rel="noopener"' : '';

  /* 0. second logo in the header, like on the BTS site: BTINOX | BTS */
  var logoBox = document.getElementById('logo');
  if (logoBox && !logoBox.querySelector('.logo-bts')) {
    var bHref = btsHome;
    logoBox.classList.add('logo--skupina');
    logoBox.insertAdjacentHTML('beforeend',
      '<span class="logo-crta" aria-hidden="true"></span>' +
      '<a class="logo-bts" href="' + esc(bHref) + '"' + ext +
      ' aria-label="' + esc(T.nav) + '">' +
      '<img class="logo-bts__w" src="' + esc(D.logos.btsWhite || D.logos.bts) + '" alt="BTS" width="430" height="170">' +
      '<img class="logo-bts__c" src="' + esc(D.logos.bts) + '" alt="" width="430" height="170"></a>');
  }

  /* 1. side menu link (all pages) */
  var nav = document.querySelector('.navlist');
  if (nav && !nav.querySelector('.nav_link--skupina')) {
    var li = document.createElement('li');
    li.innerHTML = '<a class="nav_link nav_link--skupina" href="' + esc(btsHome) + '"' + ext + '>' + esc(T.nav) + '</a>';
    var last = nav.lastElementChild; nav.insertBefore(li, last);   // before "Kontakt"
  }

  /* 2. footer group strip (all pages) */
  var foot = document.querySelector('footer .avtorske');
  if (foot && !document.querySelector('.skupina-noga')) {
    var strip = document.createElement('div');
    strip.className = 'skupina-noga';
    strip.innerHTML = '<a href="' + esc(btsHome) + '"' + ext + ' class="skupina-noga__in">' +
      '<span class="skupina-noga__logos"><img src="' + esc(D.logos.btinox) + '" alt="BTINOX" width="110" height="28"><i>+</i><img src="' + esc(D.logos.bts) + '" alt="BTS Engineering" width="54" height="42"></span>' +
      '<span class="skupina-noga__txt">' + esc(T.footer) + '</span>' +
      '<span class="skupina-noga__go">' + esc(T.footerLink) + ' →</span></a>';
    foot.parentNode.insertBefore(strip, foot);
  }

  /* izdelki BTS: besedilne kartice (ograje, vrata, …) */
  var contactHref = btsContact;
  function izdelkiHTML() {
    var items = D.bts.services.map(function (x) {
      var href = btsHref(x.url);
      var tag = href ? 'a' : 'div';
      return '<' + tag + ' class="izdelek"' + (href ? ' href="' + esc(href) + '" target="_blank" rel="noopener"' : '') + '>' +
        '<h3>' + esc(x[L]) + '</h3>' +
        '<p>' + esc(x.desc[L]) + '</p>' +
      '</' + tag + '>';
    }).join('');
    return '<div class="izdelki-blok"><div class="izdelki-mreza">' + items + '</div>' +
      '<div class="gumb izdelki-gumb"><a href="' + esc(contactHref) + '"' + ext + '><button tabindex="-1" aria-hidden="true"><p id="vec_gumb">+</p></button></a>' +
      '<a href="' + esc(contactHref) + '"' + ext + '><p class="vec">' + esc(T.contact) + '</p></a></div></div>';
  }


  /* 2b. značka v uvodni sliki (domače strani) */
  var hero = document.querySelector('.hero');
  if (hero && onHome && !hero.querySelector('.skupina-znacka')) {
    hero.insertAdjacentHTML('beforeend',
      '<a class="skupina-znacka" href="' + esc(btsHome) + '"' + ext + ' aria-label="' + esc(T.hero) + '">' +
        '<span class="skupina-znacka__logo"><img src="' + esc(D.logos.bts) + '" alt="" width="220" height="171"></span>' +
        '<span class="skupina-znacka__txt">' +
          '<span class="skupina-znacka__tag">' + esc(T.tag) + '</span>' +
          '<span class="skupina-znacka__ime">BTS Engineering</span>' +
          '<span class="skupina-znacka__sub">' + esc(T.heroSub) + '</span>' +
        '</span>' +
        '<span class="skupina-znacka__go" aria-hidden="true"><i></i></span>' +
      '</a>');
  }

  /* 2d. pas izdelkov BTS pod uvodno sliko (domače strani) */
  if (hero && onHome && !document.querySelector('.skupina-izdelki')) {
    var show = document.createElement('section');
    show.className = 'skupina-izdelki';
    show.innerHTML =
      '<div class="skupina-izdelki__glava">' +
        '<img class="skupina-izdelki__logo" src="' + esc(D.logos.bts) + '" alt="BTS Engineering" width="220" height="171">' +
        '<h2>' + esc(T.showTitle) + '</h2>' +
        '<p class="skupina-izdelki__lead">' + esc(T.showLead) + '</p>' +
      '</div>' + izdelkiHTML();
    hero.parentNode.insertBefore(show, hero.nextSibling);
  }

  /* 2c. pas »BTINOX je ustvaril BTS« pred nogo (podstrani) */
  var footer = document.querySelector('footer');
  if (!onHome && footer && !document.querySelector('.skupina-pas')) {
    var band = document.createElement('section');
    band.className = 'skupina-pas';
    band.innerHTML =
      '<div class="skupina-pas__besedilo">' +
        '<p class="skupina-tag">' + esc(T.tag) + '</p>' +
        '<h2>' + esc(T.bandTitle) + '</h2>' +
        '<p>' + esc(T.bandLead) + '</p>' +
        '<div class="gumb"><a href="' + esc(btsHome) + '"' + ext + '><button tabindex="-1" aria-hidden="true"><p id="vec_gumb">+</p></button></a><a href="' + esc(btsHome) + '"' + ext + '><p class="vec">' + esc(T.footerLink) + '</p></a></div>' +
      '</div>' + vezHTML() + izdelkiHTML();
    footer.parentNode.insertBefore(band, footer);
  }

  /* 3. combined services section (home pages) */
  var sec = document.querySelector('[data-skupina]');
  if (!sec) return;
  function list(items, isBts) {
    return items.map(function (s) {
      var href = isBts ? btsHref(s.url) : null;
      var inner = '<span class="skupina-list__dot">+</span><span>' + esc(s[L]) + '</span>';
      return '<li>' + (href ? '<a class="skupina-list__row" href="' + esc(href) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<span class="skupina-list__row">' + inner + '</span>') + '</li>';
    }).join('');
  }
  var btsMore = D.btsUrl ? btsHome : (home + '#kontakt_noga');
  var btsLabel = D.btsUrl ? T.more : T.contact;
  sec.id = 'skupina';
  sec.className = 'skupina';
  sec.innerHTML =
    '<div class="skupina-uvod">' +
      '<p class="skupina-tag">' + esc(T.tag) + '</p>' +
      '<h2>' + esc(T.title) + '</h2>' +
      '<p>' + esc(T.lead) + '</p>' +
      '<p>' + esc(T.lead2) + '</p>' +
    '</div>' + vezHTML() +
    '<h3 class="skupina-naslov">' + esc(T.allTitle) + '</h3>' +
    '<div class="skupina-stolpci">' +
      '<div class="skupina-stolpec">' +
        '<img class="skupina-logo" src="' + esc(D.logos.btinox) + '" alt="BTINOX" width="180" height="46" loading="lazy">' +
        '<h3>' + esc(D.btinox.sub[L]) + '</h3>' +
        '<ul class="skupina-list">' + list(D.btinox.services, false) + '</ul>' +
        '<div class="gumb"><a href="' + esc(D.btinox.link[L]) + '"><button tabindex="-1" aria-hidden="true"><p id="vec_gumb">+</p></button></a><a href="' + esc(D.btinox.link[L]) + '"><p class="vec">' + esc(T.more) + '</p></a></div>' +
      '</div>' +
      '<div class="crta"></div>' +
      '<div class="skupina-stolpec">' +
        '<img class="skupina-logo skupina-logo--bts" src="' + esc(D.logos.bts) + '" alt="BTS Engineering" width="110" height="86" loading="lazy">' +
        '<h3>' + esc(D.bts.sub[L]) + '</h3>' +
        '<ul class="skupina-list">' + list(D.bts.services, true) + '</ul>' +
        '<div class="gumb"><a href="' + esc(btsMore) + '"' + (D.btsUrl ? ' target="_blank" rel="noopener"' : '') + '><button tabindex="-1" aria-hidden="true"><p id="vec_gumb">+</p></button></a><a href="' + esc(btsMore) + '"' + (D.btsUrl ? ' target="_blank" rel="noopener"' : '') + '><p class="vec">' + esc(btsLabel) + '</p></a></div>' +
      '</div>' +
    '</div>';
})();
