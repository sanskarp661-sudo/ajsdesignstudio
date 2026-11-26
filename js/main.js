// AJ's Design Studio — interactions
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Year
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  // Mobile menu
  var header = $('#header'), menuBtn = $('#menuBtn');
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('menu-open')); });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeLb(); } });

  // Scroll: header shadow, progress bar, back-to-top, active nav
  var progress = $('.progress'), toTop = $('#toTop');
  var navLinks = $$('[data-nav]');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  var ticking = false;
  function onScroll() {
    var st = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', st > 10);
    progress.style.transform = 'scaleX(' + (h > 0 ? st / h : 0) + ')';
    toTop.classList.toggle('show', st > 800);
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = i; });
    navLinks.forEach(function (a, i) {
      var on = i === current && st > 300;
      a.classList.toggle('active', on);
      a.classList.toggle('ul', !on);
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  // Count-up
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = target; return; }
    var start = null, dur = 1600;
    function step(t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(e * target);
      if (k < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }

  // Reveal on scroll
  var revealEls = $$('[data-reveal], [data-reveal-line]');
  var counters = $$('[data-count]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        countUp(en.target);
        co.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Works rail arrows
  var rail = $('#rail');
  function railBy(dir) { rail.scrollBy({ left: dir * Math.min(rail.clientWidth * 0.8, 424), behavior: reduce ? 'auto' : 'smooth' }); }
  $('#railPrev').addEventListener('click', function () { railBy(-1); });
  $('#railNext').addEventListener('click', function () { railBy(1); });

  // Lightbox
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lastFocus = null;
  function openLb(src, title, alt) {
    lastFocus = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || title; lbCap.textContent = title;
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function closeLb() {
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('open'); document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $$('.wk').forEach(function (b) {
    b.addEventListener('click', function () {
      var img = $('img', b);
      openLb(b.getAttribute('data-full'), b.getAttribute('data-title'), img && img.alt);
    });
  });
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  // Reasons slider
  var track = $('#track'), dots = $$('#dots button'), idx = 0, n = dots.length, timer = null;
  function go(i) {
    idx = (i + n) % n;
    track.style.transform = 'translateX(' + (-100 * idx) + '%)';
    dots.forEach(function (d, j) { d.classList.toggle('on', j === idx); d.setAttribute('aria-current', j === idx ? 'true' : 'false'); });
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(idx + 1); }, 6000); }
  $('#prev').addEventListener('click', function () { go(idx - 1); restart(); });
  $('#next').addEventListener('click', function () { go(idx + 1); restart(); });
  dots.forEach(function (d, j) { d.addEventListener('click', function () { go(j); restart(); }); });
  // swipe
  var sx = null;
  track.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
    sx = null;
  });
  go(0); restart();

  // Enquiry form -> WhatsApp
  var form = $('#enquiry'), err = $('#formErr');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var name = (d.get('name') || '').toString().trim();
    var phone = (d.get('phone') || '').toString().trim();
    if (!name || !phone) { err.textContent = 'Please add your name and phone number.'; return; }
    err.textContent = '';
    var msg = 'Hi Ajay, I found AJ\'s Design Studio online.\n\n' +
      'Name: ' + name + '\nPhone: ' + phone + '\nProject: ' + d.get('type') +
      ((d.get('message') || '').toString().trim() ? '\nDetails: ' + d.get('message').toString().trim() : '');
    window.open('https://wa.me/919669055073?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
