// Consenso cookie: Google Analytics e Google Ads partono solo dopo "Accetta".
// Va caricato nel <head> prima di ogni chiamata a gtag().
(function () {
  var STORAGE_KEY = 'sm-consent';
  var GTAG_SRC = 'https://www.googletagmanager.com/gtag/js?id=G-WEY5393Y7F';
  var SIGNALS = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
  var isLoaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  function signals(value) {
    return SIGNALS.reduce(function (acc, name) {
      var next = {};
      next[name] = value;
      return Object.assign({}, acc, next);
    }, {});
  }

  function readChoice() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveChoice(value) {
    // Con lo storage bloccato la scelta vale solo per questa pagina.
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { console.warn('consent: scelta non salvata', e); }
  }

  function loadGoogle() {
    if (isLoaded) return;
    isLoaded = true;
    var script = document.createElement('script');
    script.async = true;
    script.src = GTAG_SRC;
    document.head.appendChild(script);
  }

  function grant() {
    window.gtag('consent', 'update', signals('granted'));
    loadGoogle();
  }

  function deleteGoogleCookies() {
    var domain = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^(_ga|_gid|_gcl)/.test(name)) return;
      var expired = name + '=; Max-Age=0; path=/';
      document.cookie = expired;
      document.cookie = expired + '; domain=.' + domain;
    });
  }

  function choose(value, banner) {
    var wasGranted = isLoaded;
    saveChoice(value);
    banner.remove();
    if (value === 'granted') { grant(); return; }
    deleteGoogleCookies();
    if (wasGranted) location.reload();
  }

  function showBanner() {
    if (document.getElementById('sm-consent')) return;
    var banner = document.createElement('div');
    banner.id = 'sm-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Preferenze cookie');
    banner.innerHTML =
      '<p>Usiamo cookie di Google Analytics e Google Ads per capire come viene usato il sito e misurare la pubblicità, ' +
      'solo se accetti. <a href="/privacy.html">Informativa privacy</a></p>' +
      '<div><button type="button" data-choice="denied">Rifiuta</button>' +
      '<button type="button" data-choice="granted">Accetta</button></div>';
    banner.addEventListener('click', function (e) {
      var button = e.target.closest('button[data-choice]');
      if (button) choose(button.getAttribute('data-choice'), banner);
    });
    document.body.appendChild(banner);
  }

  function addStyles() {
    var style = document.createElement('style');
    style.textContent =
      '#sm-consent{position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:100000;' +
      'background:#fdf6ec;color:#0a3d5c;border:1px solid #00b5c8;border-radius:16px;padding:16px;' +
      'box-shadow:0 12px 48px rgba(6,31,46,.25);font:400 14px/1.5 system-ui,sans-serif}' +
      '#sm-consent p{margin:0 0 12px}#sm-consent a{color:#0a3d5c;text-decoration:underline}' +
      '#sm-consent div{display:flex;gap:8px}' +
      '#sm-consent button{flex:1;min-height:44px;border-radius:10px;border:2px solid #0a3d5c;background:#0a3d5c;' +
      'color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}' +
      '@media(max-width:768px){#sm-consent{bottom:76px}}';
    document.head.appendChild(style);
  }

  window.gtag('consent', 'default', signals('denied'));
  var choice = readChoice();
  if (choice === 'granted') grant();

  document.addEventListener('DOMContentLoaded', function () {
    addStyles();
    if (!choice) showBanner();
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-cookie-prefs]')) return;
      e.preventDefault();
      showBanner();
    });
  });
})();
