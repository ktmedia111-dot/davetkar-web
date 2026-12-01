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

  // Mobil menü: açılır, bir bağlantıya dokunulunca ya da Esc ile kapanır
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');
  var setMenu = function (open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.querySelector('.menu-label').textContent = open ? 'Menüyü kapat' : 'Menü';
    document.documentElement.classList.toggle('menu-open', open);
    if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
  };
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  // İlk açılış: "davetkar" el yazısıyla yazılır, sonra kaybolur (oturumda bir kez)
  var root = document.documentElement;
  var splash = document.getElementById('splash');
  if (splash && !root.classList.contains('no-intro')) {
    root.classList.add('splashing');
    var started = false;
    var start = function () {
      if (started) return; started = true;
      splash.classList.add('go');
      setTimeout(function () {
        splash.classList.add('out');
        root.classList.remove('splashing');
        if (window.__dkPlay) window.__dkPlay();
        try { sessionStorage.setItem('dkIntro', '1'); } catch (e) {}
        setTimeout(function () { splash.remove(); }, 1000);
      }, 2900);
    };
    if (document.fonts && document.fonts.load) document.fonts.load('170px Allura').then(start, start);
    setTimeout(start, 1200);
  } else if (splash) { splash.remove(); }

  // Açılış slaytları: mekân görseli ve detay yazısı birlikte değişir
  var hero = document.querySelector('.hero');
  var slides = [].slice.call(document.querySelectorAll('#slides .slide'));
  var dots = [].slice.call(document.querySelectorAll('.dots .dot'));
  var titleEl = document.getElementById('slide-title');
  var textEl = document.getElementById('slide-text');
  var detail = document.querySelector('.hero-detail-text');
  var SLIDE_MS = 6500, cur = 0, timer = null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  hero.style.setProperty('--slide-ms', SLIDE_MS + 'ms');
  var show = function (n) {
    if (n === cur) return;
    var next = slides[n].querySelector('img'); if (next.loading === 'lazy') next.loading = 'eager';
    slides[cur].classList.remove('is-on'); slides[n].classList.add('is-on');
    dots.forEach(function (d, i) {
      d.classList.toggle('is-on', i === n); d.classList.toggle('is-done', i < n);
      d.setAttribute('aria-pressed', i === n ? 'true' : 'false');
      if (i === n) { var b = d.querySelector('i'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }
    });
    detail.classList.add('swap');
    setTimeout(function () {
      titleEl.textContent = slides[n].dataset.title; textEl.textContent = slides[n].dataset.text;
      detail.classList.remove('swap');
    }, 380);
    cur = n;
  };
  var tick = function () { show((cur + 1) % slides.length); };
  var play = function () { if (reduced || root.classList.contains('splashing')) { hero.classList.add('paused'); return; } clearInterval(timer); timer = setInterval(tick, SLIDE_MS); hero.classList.remove('paused'); };
  var pause = function () { clearInterval(timer); hero.classList.add('paused'); };
  window.__dkPlay = function () { var b = dots[cur].querySelector('i'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; play(); };
  dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); play(); }); });
  // ikinci görseli önceden yükle
  setTimeout(function () { slides.forEach(function (s) { var im = s.querySelector('img'); if (im.loading === 'lazy') im.loading = 'eager'; }); }, 2500);
  document.addEventListener('visibilitychange', function () { document.hidden ? pause() : play(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? play() : pause(); }).observe(hero);
  else play();
  if (reduced) dots.forEach(function (d) { d.classList.remove('is-on'); });
})();
