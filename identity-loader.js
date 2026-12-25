// Netlify Identity serve solo per i link di invito/recupero dell'admin:
// lo si carica unicamente quando l'indirizzo contiene uno di quei token.
(function () {
  if (!/(invite|recovery|confirmation|email_change|access)_token=/.test(location.hash)) return;
  var script = document.createElement('script');
  script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
  script.onload = function () {
    window.netlifyIdentity.on('init', function (user) {
      if (!user) {
        window.netlifyIdentity.on('login', function () { document.location.href = '/admin/'; });
      }
    });
    window.netlifyIdentity.init();
  };
  document.head.appendChild(script);
})();
