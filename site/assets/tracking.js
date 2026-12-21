// assets/tracking.js — kontrak event GA4 (A4).
// Aktifkan dengan menambahkan <script src="/assets/tracking.js" defer></script>
// SEKALIGUS saat GTM/GA4 terpasang (A4, butuh IN-5). Sebelum GTM ada,
// push ke dataLayer tidak mengirim apa pun, jadi file ini belum ditautkan.
//
// Enum data-cta     : wa | call | wa_sparepart | form
// Enum data-service : service | instalasi | maintenance | pengadaan | konsultasi |
//                     sparepart | harga | proyek | kontak | blog
// Enum data-location: hero | mid | footer | nav | sticky | faq
var CTA_EVENT = {
  wa: 'wa_click',
  call: 'call_click',
  wa_sparepart: 'wa_sparepart',
  form: 'form_submit'
};

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-cta]');
  if (!el) return;

  var type = el.getAttribute('data-cta');
  var payload = {
    event: CTA_EVENT[type] || 'cta_click',
    cta_service: el.getAttribute('data-service') || 'unknown',
    cta_location: el.getAttribute('data-location') || 'unknown',
    page_path: location.pathname
  };

  // sku hanya ada di halaman SKU sparepart
  var sku = el.getAttribute('data-sku');
  if (sku) payload.sku = sku;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
});

// <form data-form-name="kontak-penawaran"> -> form_submit + form_name
// Tidak mengirim nilai input apa pun (menghindari PII).
document.addEventListener('submit', function (e) {
  var form = e.target.closest('form[data-form-name]');
  if (!form) return;

  var svc = form.querySelector('[data-service]');
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'form_submit',
    form_name: form.getAttribute('data-form-name'),
    cta_service: (svc && svc.getAttribute('data-service')) || 'unknown',
    page_path: location.pathname
  });
});
