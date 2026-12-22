// Gjestebok-arkivet: søk og hover-tips. Gjør ingenting på andre sider.
(function () {
  function init() {
    var q = document.getElementById('gb-q'); if (!q) return;
    var posts = Array.prototype.slice.call(document.querySelectorAll('.gb-year > .vb'));
    var hits = document.getElementById('gb-hits');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(), n = 0;
      posts.forEach(function (a) {
        var hit = !v || [a].concat(Array.prototype.slice.call(a.querySelectorAll('[data-s]'))).some(function (x) { return x.dataset.s.indexOf(v) >= 0; });
        a.hidden = !hit; if (hit) n++;
      });
      document.querySelectorAll('.gb-year').forEach(function (y) {
        var any = Array.prototype.some.call(y.children, function (c) { return !c.hidden; });
        y.hidden = !any; var h = y.previousElementSibling; if (h && h.tagName === 'H2') h.hidden = !any;
      });
      hits.textContent = v ? n + ' treff' : '';
    });
  }
  function initTip() {
    var t = document.createElement('div'); t.id = 'gb-tip'; t.hidden = true; document.body.appendChild(t);
    document.addEventListener('mouseover', function (e) {
      var el = e.target.closest && e.target.closest('.gjestebok [data-tip]');
      if (!el) { t.hidden = true; return; } t.textContent = el.dataset.tip; t.hidden = false;
    });
    document.addEventListener('mousemove', function (e) {
      t.style.left = Math.min(e.clientX + 12, innerWidth - t.offsetWidth - 8) + 'px'; t.style.top = (e.clientY + 14) + 'px';
    });
  }
  function start() { initTip(); if (window.document$) window.document$.subscribe(init); else init(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
