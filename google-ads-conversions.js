// ============================================================
// Stella Marina – Google Ads Conversion Tracking
// barchefavignana.it
// ============================================================

var ADS_ID          = 'AW-18209845790';
var CONV_WHATSAPP   = 'AW-18209845790/aCvICKqLg9ocEJ7kkOtD'; // "Click WhatsApp"
var CONV_TELEFONO   = 'AW-18209845790/MYxQCK2Lg9ocEJ7kkOtD'; // "Chiamata Telefonica"

// Registra il tag Google Ads (si appoggia al gtag.js già caricato)
gtag('config', ADS_ID);

// ── Clic su WhatsApp e telefono ──────────────────────────────
// Un solo ascoltatore sul documento: conta anche i link il cui href viene
// inserito dopo il caricamento (quiz) e le schede che usano onclick.
var CLICK_TRACKING = [
  { selector: 'a[href*="wa.me"], [onclick*="wa.me"]', event: 'click_whatsapp', conversion: CONV_WHATSAPP },
  { selector: 'a[href^="tel:"]',                      event: 'click_telefono', conversion: CONV_TELEFONO }
];

document.addEventListener('click', function(e) {
  CLICK_TRACKING.forEach(function(rule) {
    if (!e.target.closest(rule.selector)) return;
    gtag('event', rule.event); // evento GA4
    gtag('event', 'conversion', {
      send_to: rule.conversion,
      value: 1.0,
      currency: 'EUR'
    });
  });
}, true);
