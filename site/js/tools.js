/* Richtwert-Rechner (orientation range only). Ranges come from site.config.js (dummy values until the client confirms). */
(function () {
  'use strict';
  var f = document.getElementById('calc'); if (!f) return;
  var HA = window.HA, item = f.querySelector('#c-item'), qty = f.querySelector('#c-qty'), err = f.querySelector('#c-err'), out = f.querySelector('#c-out');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = function (n) { return Math.round(n).toLocaleString('de-DE'); };
  var cur = function () { return HA.items.filter(function (i) { return i.id === item.value; })[0]; };
  function unit() { var i = cur(); f.querySelector('#c-qty-l').textContent = 'Menge in ' + i.unit; qty.max = i.max; }
  item.addEventListener('change', unit); unit();
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var i = cur(), q = parseFloat(String(qty.value).replace(',', '.')), m = HA.materials.filter(function (x) { return x.id === f.elements.mat.value; })[0];
    var msg = '';
    if (!(q > 0)) msg = 'Bitte eine Menge größer als 0 eingeben.'; else if (q > i.max) msg = 'Für Mengen über ' + i.max + ' ' + i.unit + ' erstellen wir lieber direkt ein Angebot. Bitte nehmen Sie Kontakt auf.';
    err.textContent = msg; err.hidden = !msg; if (msg) { qty.setAttribute('aria-invalid', 'true'); out.hidden = true; qty.focus(); return; } qty.removeAttribute('aria-invalid');
    var lo = Math.floor(i.low * m.f * q / 50) * 50, hi = Math.ceil(i.high * m.f * q / 50) * 50;
    out.hidden = false;
    out.innerHTML = '<p class="out-l">Richtwert für ' + i.label + ', ' + String(q).replace('.', ',') + ' ' + i.unit + ', ' + m.label + '</p><p class="out-n"><span id="o-lo">' + fmt(lo) + '</span> bis <span id="o-hi">' + fmt(hi) + '</span> Euro</p><p class="out-s">Orientierung inklusive Aufmaß, Fertigung und Montage. Das verbindliche Angebot folgt nach dem Aufmaß vor Ort.</p><a class="btn" href="/kontakt/">Mit diesen Eckdaten anfragen</a>';
    if (window.gsap && !reduce) { // GSAP: price-count-up
      var o = { a: 0, b: 0 }, A = out.querySelector('#o-lo'), B = out.querySelector('#o-hi');
      window.gsap.to(o, { a: lo, b: hi, duration: 0.8, ease: 'power2.out', onUpdate: function () { A.textContent = fmt(o.a); B.textContent = fmt(o.b); } });
    }
  });
})();
