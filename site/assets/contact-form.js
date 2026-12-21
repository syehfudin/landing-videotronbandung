// assets/contact-form.js — form kontak tanpa backend.
// Mengubah isian form menjadi pesan WhatsApp yang sudah terisi, tanpa mengirim
// apa pun ke server pihak ketiga dan tanpa mengirim nilai input ke analytics.
(function () {
  'use strict';

  var form = document.querySelector('form[data-form-name]');
  if (!form) return;

  // Nomor tujuan (utama). Ganti di satu tempat bila nomor utama berubah.
  var WA = '6281910216679';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    var get = function (name) {
      var el = form.elements[name];
      return el && el.value ? String(el.value).trim() : '';
    };

    var nama = get('nama');
    var wa = get('whatsapp');
    var kebutuhan = get('kebutuhan');
    var pesan = get('pesan');

    var teks = 'Halo Videotron Bandung, saya ' + nama + '.'
      + ' Kebutuhan: ' + kebutuhan + '.'
      + ' WhatsApp saya: ' + wa + '.'
      + (pesan ? ' Pesan: ' + pesan : '');

    // Event analytics hanya membawa nama form + jenis kebutuhan (bukan PII).
    var svc = form.querySelector('[data-service]');
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'form_submit',
      form_name: form.getAttribute('data-form-name'),
      cta_service: svc ? svc.getAttribute('data-service') : 'kontak',
      page_path: location.pathname
    });

    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
})();
