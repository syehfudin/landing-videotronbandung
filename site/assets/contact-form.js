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

    // Event form_submit TIDAK dikirim di sini — satu-satunya sumber adalah
    // listener submit di assets/tracking.js (kontrak 15), agar tidak dobel.
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
})();
