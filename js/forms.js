/* Three-step enquiry form. Validates in the browser. Posts to HA.formEndpoint when set (api/contact.php configured); without an endpoint the preview only forwards to /danke/ (documented in README: connect before go-live). */
(function () {
  'use strict';
  var f = document.getElementById('enq'); if (!f) return;
  var HA = window.HA || {};
  var steps = Array.prototype.slice.call(f.querySelectorAll('.enq-step'));
  var dots = Array.prototype.slice.call(f.querySelectorAll('.enq-prog li'));
  var cur = 0;
  var pre = new URLSearchParams(location.search).get('v');
  if (pre) { var r = f.querySelector('input[name=vorhaben][value="' + pre.replace(/[^a-z-]/g, '') + '"]'); if (r) r.checked = true; }
  function go(n) {
    cur = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    dots.forEach(function (d, i) { d.classList.toggle('on', i <= n); });
    var h = steps[n].querySelector('h2'); h.focus({ preventScroll: false });
  }
  var val = function (n) { var e = f.elements[n]; return e ? String(e.value).trim() : ''; };
  function setErr(name, msg) {
    var el = f.elements[name], out = f.querySelector('[data-for="' + name + '"]');
    if (el) { if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
    if (out) { out.textContent = msg || ''; out.hidden = !msg; }
    return !msg;
  }
  function check(n) {
    var ok = true, first = null;
    function t(name, cond, msg) { if (!setErr(name, cond ? '' : msg)) { ok = false; first = first || f.elements[name]; } }
    if (n === 1) t('plz', /^\d{5}$/.test(val('plz')), 'Bitte eine fünfstellige Postleitzahl eingeben.');
    if (n === 2) {
      t('name', val('name').length >= 2, 'Bitte Ihren Namen eingeben.');
      t('tel', /^[+()\d][\d\s\/()+\-]{5,}$/.test(val('tel')), 'Bitte eine Telefonnummer eingeben.');
      t('mail', !val('mail') || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val('mail')), 'Bitte eine gültige E-Mail-Adresse angeben oder das Feld leer lassen.');
      t('consent', f.elements.consent.checked, 'Bitte stimmen Sie der Verarbeitung zu.');
    }
    if (first) first.focus();
    return ok;
  }
  f.addEventListener('click', function (e) {
    if (e.target.closest('[data-next]') && check(cur)) go(cur + 1);
    if (e.target.closest('[data-prev]')) go(cur - 1);
  });
  f.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && cur < 2) { e.preventDefault(); if (check(cur)) go(cur + 1); } });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check(2)) return;
    var btn = f.querySelector('[type=submit]'), m = document.getElementById('enq-err');
    if (!HA.formEndpoint) { location.href = '/HolzArt/danke/'; return; }
    btn.disabled = true;
    fetch(HA.formEndpoint, { method: 'POST', body: new FormData(f) }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.ok) location.href = '/HolzArt/danke/'; else { btn.disabled = false; m.textContent = j.error || 'Senden fehlgeschlagen.'; m.hidden = false; }
    }).catch(function () { btn.disabled = false; m.textContent = 'Senden fehlgeschlagen. Bitte rufen Sie uns an.'; m.hidden = false; });
  });
})();
