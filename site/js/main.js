/* HolzArt: navigation + GSAP. Named animations:
   1 hero-word-rise (CSS), 2 ring-draw (ScrollTrigger scrub), 3 species-pin-scroll (pinned horizontal),
   4 process-stack (sticky cards, ScrollTrigger scale), 5 fade-rise-stagger (reveal), 6 price-count-up (tools.js),
   8 arch-clip-reveal (clip-path). All skipped with prefers-reduced-motion; page is fully visible without JS. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var root = document.documentElement;
  setTimeout(function () { root.classList.add('rise-done'); }, 2600); // fail-safe for hero reveal and .rv

  var burger = $('#burger'), nav = $('#nav');
  function setMenu(o) { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); document.body.style.overflow = o ? 'hidden' : ''; }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); } });
    $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.matchMedia('(min-width:1021px)').addEventListener('change', function () { setMenu(false); });
  }
  var hd = $('#hd'), prog = $('#prog'), lastY = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    if (hd && !nav.classList.contains('open')) hd.classList.toggle('hide', y > lastY && y > 240);
    if (prog && h > 0) prog.style.transform = 'scaleX(' + Math.min(1, y / h) + ')';
    lastY = y;
  }, { passive: true });

  function onceIn(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting || e.boundingClientRect.top < 0; })) { io.disconnect(); fn(); } }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
  }
  function showAll() { $$('.rv,.clip').forEach(function (e) { e.classList.add('in'); }); }
  var ready = function (fn) { if (window.gsap) fn(); else window.addEventListener('load', function () { window.gsap ? fn() : showAll(); }); };

  ready(function () {
    var gsap = window.gsap; if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    if (reduce) { showAll(); return; }
    // 5 fade-rise-stagger
    $$('.rv').forEach(function (el) { onceIn(el, function () { gsap.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform', onComplete: function () { el.classList.add('in'); } }); }); });
    // 8 arch-clip-reveal
    $$('.clip').forEach(function (el) { onceIn(el, function () { gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power3.inOut', onComplete: function () { el.classList.add('in'); el.style.clipPath = 'none'; } }); }); });
    if (!window.ScrollTrigger) return;
    var ST = window.ScrollTrigger;
    // 2 ring-draw
    $$('.rings').forEach(function (svg) {
      var rs = $$('.ring', svg);
      rs.forEach(function (r) { var l = r.getTotalLength ? r.getTotalLength() : 1200; r.style.strokeDasharray = l; r.style.strokeDashoffset = l; });
      gsap.to(rs, { strokeDashoffset: 0, duration: 1.6, stagger: 0.06, ease: 'power2.out', delay: 0.2 });
      gsap.to(svg, { rotate: 14, ease: 'none', scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    var mm = gsap.matchMedia();
    // 3 species-pin-scroll (desktop only; swipe scroll on touch/narrow)
    mm.add('(min-width: 900px)', function () {
      var track = $('#woods-track'), sec = $('#woods'); if (!track) return;
      var dist = function () { return Math.max(0, track.scrollWidth - innerWidth + 80); };
      gsap.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: $('.woods-pin'), start: 'center center', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.5, invalidateOnRefresh: true } });
    });
    // 4 process-stack
    mm.add('(min-width: 900px)', function () {
      $$('.steps.stack .step').forEach(function (s, i, all) {
        if (i === all.length - 1) return;
        gsap.to($('.step-in', s), { scale: 0.94, opacity: 0.55, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 75%', end: 'top 25%', scrub: true } });
      });
    });
    // 9 hero-sequence scrub: empty shell -> oak fit-out -> furnished room, captions between (home only)
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      var seq = $('#seq'); if (!seq) return;
      var s1 = $('.s1', seq), s2 = $('.s2', seq), s3 = $('.s3', seq), copy = $('#seq-copy'), caps = $$('.cap', seq), dots = $$('.seq-dots i', seq), hint = $('.seq-hint', seq);
      gsap.set([s2, s3], { opacity: 0 });
      var tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: seq, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: function (st) {
        var i = st.progress < 0.17 ? 0 : st.progress < 0.5 ? 1 : st.progress < 0.78 ? 2 : 3;
        dots.forEach(function (d, k) { d.classList.toggle('on', k === Math.min(i, 2)); });
      } } });
      tl.to([s1, s2, s3], { scale: 1.12, duration: 1 }, 0)
        .to(hint, { opacity: 0, duration: 0.05 }, 0)
        .to(copy, { opacity: 0, y: -40, duration: 0.1 }, 0.1)
        .fromTo(caps[0], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, 0.2).to(caps[0], { opacity: 0, y: -30, duration: 0.07 }, 0.4)
        .to(s2, { opacity: 1, duration: 0.14 }, 0.4)
        .fromTo(caps[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, 0.52).to(caps[1], { opacity: 0, y: -30, duration: 0.07 }, 0.7)
        .to(s3, { opacity: 1, duration: 0.14 }, 0.7)
        .fromTo(caps[2], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.08 }, 0.82);
      return function () { gsap.set([s1, s2, s3, copy, hint].concat(caps), { clearProps: 'all' }); };
    });
    // 10 stat count-up
    $$('[data-count]').forEach(function (b) {
      var n = parseInt(b.getAttribute('data-count'), 10); if (!n || n < 2) return;
      var o = { v: 0 };
      onceIn(b, function () { gsap.to(o, { v: n, duration: 1.4, ease: 'power2.out', onUpdate: function () { b.textContent = Math.round(o.v); } }); });
    });
    window.addEventListener('load', function () { ST.refresh(); });
  });
})();
