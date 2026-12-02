/* Midterms 2026 — idioma (es/en), compartido por el tablero en vivo y la previa.
   Prioridad: ?lang=es|en en la URL > localStorage (mt26_lang) > es. El castellano es el HTML original;
   el inglés se aplica encima con data-i (innerHTML) y data-ia (atributos "attr:clave;attr:clave"). */
(function () {
'use strict';
var KEY = 'mt26_lang';
var S = {lang: 'es'};
try { var saved = localStorage.getItem(KEY); if (saved === 'es' || saved === 'en') S.lang = saved; } catch (e) {}
var qp = new URLSearchParams(location.search).get('lang');
var urlLang = qp === 'es' || qp === 'en';
if (urlLang) S.lang = qp;   // ?lang=en para links y capturas

var STATE_ES = {AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'Distrito de Columbia',FL:'Florida',GA:'Georgia',HI:'Hawái',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Luisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Míchigan',MN:'Minnesota',MS:'Misisipi',MO:'Misuri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'Nuevo Hampshire',NJ:'Nueva Jersey',NM:'Nuevo México',NY:'Nueva York',NC:'Carolina del Norte',ND:'Dakota del Norte',OH:'Ohio',OK:'Oklahoma',OR:'Oregón',PA:'Pensilvania',RI:'Rhode Island',SC:'Carolina del Sur',SD:'Dakota del Sur',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'Virginia Occidental',WI:'Wisconsin',WY:'Wyoming'};
var STATE_EN = {DC:'District of Columbia',HI:'Hawaii',LA:'Louisiana',MI:'Michigan',MS:'Mississippi',MO:'Missouri',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OR:'Oregon',PA:'Pennsylvania',SC:'South Carolina',SD:'South Dakota',WV:'West Virginia'};

var D = {}, cbs = [];
function each(sel, f) { Array.prototype.forEach.call(document.querySelectorAll(sel), f); }
function tr(es, en) { return S.lang === 'en' ? en : es; }

/* Rutas internas: si la URL trae ?lang=, los links entre páginas lo conservan. */
function fixLinks() {
  each('a[href]', function (a) {
    var h = a._h || (a._h = a.getAttribute('href'));
    if (!/^(\.\/|previa\.html)/.test(h)) return;
    var i = h.indexOf('#'), base = i < 0 ? h : h.slice(0, i), hash = i < 0 ? '' : h.slice(i);
    a.setAttribute('href', base + (urlLang ? '?lang=' + S.lang : '') + hash);
  });
}

function apply() {
  var en = S.lang === 'en';
  document.documentElement.lang = S.lang;
  each('[data-i]', function (el) {
    if (el._es == null) el._es = el.innerHTML;
    var v = en ? D[el.getAttribute('data-i')] : null;
    el.innerHTML = v != null ? v : el._es;
  });
  each('[data-ia]', function (el) {
    el._esA = el._esA || {};
    el.getAttribute('data-ia').split(';').forEach(function (p) {
      var a = p.split(':'), at = a[0];
      if (!(at in el._esA)) el._esA[at] = el.getAttribute(at);
      var v = en ? D[a[1]] : null;
      el.setAttribute(at, v != null ? v : el._esA[at]);
    });
  });
  each('.lang button', function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === S.lang); });
  fixLinks();
}

function setLang(l) {
  if (l !== 'es' && l !== 'en' || l === S.lang) return;
  S.lang = l;
  try { localStorage.setItem(KEY, l); } catch (e) {}
  if (urlLang) { try { var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (e) {} }
  apply();
  cbs.forEach(function (f) { f(); });
}

document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.lang button');
  if (b) setLang(b.getAttribute('data-lang'));
});

window.MT = {
  S: S,
  tr: tr,
  loc: function () { return S.lang === 'en' ? 'en-US' : 'es-AR'; },
  pct: function () { return S.lang === 'en' ? '%' : ' %'; },
  stN: function (a) { return S.lang === 'en' && STATE_EN[a] ? STATE_EN[a] : STATE_ES[a]; },
  dict: function (d) { D = d; },
  apply: apply,
  fixLinks: fixLinks,
  onChange: function (f) { cbs.push(f); }
};
})();
