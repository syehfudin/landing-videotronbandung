/* Google Tag Manager + Consent Mode v2 (default denied).
   Satu container untuk videotronbandung.com dan temankita.id: GTM-N2G3BBMV.
   Dimuat sebagai file lokal (bukan inline) agar kompatibel dengan CSP script-src 'self'. */
(function () {
  'use strict';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // Consent Mode v2 — default denied. Tidak ada data iklan/analitik yang disimpan
  // sebelum consent diberikan (GA4 berjalan cookieless).
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);

  // Hook untuk banner/CMP di masa depan. Tanpa pemanggilan ini, status tetap denied.
  window.tkConsent = function (granted) {
    var analytics = granted ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: analytics,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    try { localStorage.setItem('tk_consent_analytics', analytics); } catch (e) {}
  };
  try {
    if (localStorage.getItem('tk_consent_analytics') === 'granted') window.tkConsent(true);
  } catch (e) {}

  // Muat GTM setelah consent default terpasang.
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var f = d.getElementsByTagName(s)[0];
    var j = d.createElement(s);
    var dl = l !== 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, 'script', 'dataLayer', 'GTM-N2G3BBMV');
})();
