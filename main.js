// Davetkar: WhatsApp bağlantıları, rezervasyon formu, üst barın görünümü
(function () {
  'use strict';
  var PHONE = '905057924683';
  var wa = function (text) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text); };

  // Her "sor" bağlantısı, kendi hazır mesajıyla WhatsApp'ı açar
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa'));
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Rezervasyon formu -> WhatsApp mesajı
  var form = document.getElementById('form');
  var name = document.getElementById('f-name');
  var err = document.getElementById('e-name');
  var date = document.getElementById('f-date');
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var now = new Date();
  date.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = name.value.trim();
    if (!n) {
      name.setAttribute('aria-invalid', 'true');
      name.setAttribute('aria-describedby', 'e-name');
      err.hidden = false;
      name.focus();
      return;
    }
    name.removeAttribute('aria-invalid');
    err.hidden = true;
    var f = new FormData(form);
    var lines = ['Merhaba, ben ' + n + '.', f.get('type') + ' için Davetkar\'da tarih sormak istiyorum.'];
    if (f.get('date')) {
      var d = new Date(f.get('date') + 'T12:00:00');
      lines.push('Tarih: ' + d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }));
    }
    if (f.get('guests')) lines.push('Kişi sayısı: ' + f.get('guests'));
    var note = String(f.get('note') || '').trim();
    if (note) lines.push('Not: ' + note);
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  });
  name.addEventListener('input', function () {
    if (name.value.trim()) { name.removeAttribute('aria-invalid'); err.hidden = true; }
  });

  // Üst bar: hero'dan çıkınca katı zemine geçer; mobil WhatsApp çubuğu görünür
  var top = document.getElementById('top');
  var dock = document.querySelector('.dock');
  var booking = document.getElementById('rezervasyon');
  var onScroll = function () {
    var y = window.scrollY, h = window.innerHeight;
    top.classList.toggle('solid', y > h * 0.75);
    var b = booking.getBoundingClientRect();
    var inBooking = b.top < h && b.bottom > 0;
    dock.classList.toggle('show', y > h * 0.6 && !inBooking);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();
})();
