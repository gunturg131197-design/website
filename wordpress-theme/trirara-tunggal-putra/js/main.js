(function () {
  'use strict';

  // Navbar scroll state
  var nav = document.getElementById('ttp-nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }, { passive: true });

  // Mobile menu
  var burger = document.getElementById('ttp-burger');
  var menu = document.getElementById('ttp-mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('is-open');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('is-open'); });
    });
  }

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
      }
    });
  });

  // Scroll reveals
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.ttp-reveal').forEach(function (el) { io.observe(el); });

  // Quote form
  var form = document.getElementById('ttp-quote-form');
  if (!form) return;
  var msg = document.getElementById('ttp-form-msg');
  var btn = document.getElementById('ttp-submit');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Mengirim...';
    msg.className = 'ttp-form-msg';

    var data = new FormData(form);
    data.append('action', 'ttp_quote');
    data.append('nonce', TTP.nonce);

    fetch(TTP.ajax_url, { method: 'POST', body: data, credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res.success) {
          msg.textContent = res.data.message;
          msg.classList.add('ok');
          form.reset();
        } else {
          msg.textContent = (res.data && res.data.message) || 'Gagal mengirim. Coba lagi.';
          msg.classList.add('err');
        }
      })
      .catch(function () {
        msg.textContent = 'Gagal mengirim. Silakan coba lagi atau hubungi kami via WhatsApp.';
        msg.classList.add('err');
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Kirim Permintaan Penawaran';
      });
  });
})();
