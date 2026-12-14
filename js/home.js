/* HolzArt home v3 interactions (vanilla, no dependencies):
   1 pin-detail hotspots, 2 before/after reveal slider, 3 wood-lab tabs (arrow keys), 4 live rough estimate, 5 process line draw (IntersectionObserver). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // 1 hotspots
  var pins = $$('.hx-pin'), n0 = $('#hx-n0');
  function showNote(id) {
    $$('.hx-note').forEach(function (n) { n.hidden = n.id !== id; });
  }
  pins.forEach(function (p) {
    p.addEventListener('click', function () {
      var open = p.getAttribute('aria-expanded') === 'true';
      pins.forEach(function (q) { q.setAttribute('aria-expanded', 'false'); });
      if (open) { showNote('hx-n0'); return; }
      p.setAttribute('aria-expanded', 'true'); showNote(p.getAttribute('aria-controls'));
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { pins.forEach(function (q) { q.setAttribute('aria-expanded', 'false'); }); showNote('hx-n0'); } });

  // 2 compare
  var cmp = $('#hx-cmp'), r = cmp && $('.hx-cmp-r', cmp);
  if (r) {
    r.addEventListener('input', function () { cmp.style.setProperty('--p', r.value + '%'); });
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; io.disconnect();
        var t0 = performance.now(), from = 50, ease = function (t) { return 1 - Math.pow(1 - t, 3); };
        (function tick(t) {
          var k = Math.min(1, (t - t0) / 1800), v = k < .5 ? 50 - 38 * ease(k * 2) : 12 + 38 * ease((k - .5) * 2);
          if (r.dataset.touched) return; r.value = v; cmp.style.setProperty('--p', v + '%');
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      }, { threshold: .6 });
      io.observe(cmp);
      ['pointerdown', 'keydown'].forEach(function (ev) { r.addEventListener(ev, function () { r.dataset.touched = '1'; }); });
    }
  }

  // 3 wood tabs
  var tabs = $$('.hx-tabs [role=tab]'), wood = $('#hx-wood'), imgs = $$('.hx-wv');
  function pick(i, focus) {
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; $('#hxp-' + j).hidden = j !== i; if (imgs[j]) imgs[j].classList.toggle('on', j === i); });
    wood.style.setProperty('--wc', getComputedStyle(tabs[i]).getPropertyValue('--wc'));
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(i); });
    t.addEventListener('keydown', function (e) {
      var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); pick((i + k + tabs.length) % tabs.length, true); }
      if (e.key === 'Home') { e.preventDefault(); pick(0, true); } if (e.key === 'End') { e.preventDefault(); pick(tabs.length - 1, true); }
    });
  });
  if (tabs[0]) pick(0);

  // 4 estimate
  var H = window.HA, itemsEl = $('#hx-items');
  if (H && itemsEl) {
    var cur = 0, mat = 0, qty = $('#hx-qty'), fmt = new Intl.NumberFormat('de-DE');
    var chip = function (name, i, label, checked) { return '<label><input type="radio" name="' + name + '" value="' + i + '"' + (checked ? ' checked' : '') + '><span>' + label + '</span></label>'; };
    itemsEl.innerHTML = H.items.map(function (it, i) { return chip('hxi', i, it.label.replace(/ \/.*$/, '').replace('Einbauschrank bis Raumhöhe', 'Einbauschrank').replace('Sideboard, Regal oder Wandboard', 'Sideboard / Regal'), i === 0); }).join('');
    $('#hx-mats').innerHTML = H.materials.map(function (m, i) { return chip('hxm', i, m.label.replace(/ \(.*$/, ''), i === 0); }).join('');
    var upd = function () {
      var it = H.items[cur]; qty.max = it.max; if (+qty.value > it.max) qty.value = it.max;
      $('#hx-ql').textContent = it.unit; $('#hx-qv').textContent = qty.value;
      var f = H.materials[mat].f, q = +qty.value, rd = function (x) { return Math.round(x / 50) * 50; };
      $('#hx-res').textContent = 'ca. ' + fmt.format(rd(it.low * q * f)) + ' – ' + fmt.format(rd(it.high * q * f)) + ' €';
    };
    $('#hx-est-box').addEventListener('change', function (e) {
      if (e.target.name === 'hxi') { cur = +e.target.value; qty.value = Math.min(3, H.items[cur].max); }
      if (e.target.name === 'hxm') mat = +e.target.value; upd();
    });
    qty.addEventListener('input', upd); upd();
  }

  // 5 process line
  var st = $('#hx-steps');
  if (st) { if ('IntersectionObserver' in window) { new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { st.classList.add('in'); o.disconnect(); } }, { threshold: .3 }).observe(st); } else st.classList.add('in'); }
})();
