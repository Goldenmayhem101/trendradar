/* TrendRadar: Trend Explorer filters and saved-stories page. */
(function () {
  var C = window.SiteCore;
  var list = document.getElementById('art-list');
  if (list) {
    var cards = [].slice.call(list.children), qs = new URLSearchParams(location.search);
    var sc = document.getElementById('xc'), sn = document.getElementById('xn'), sm = document.getElementById('xm'), sq = document.getElementById('xq'), cnt = document.getElementById('xcount');
    sc.value = qs.get('c') || ''; sq.value = qs.get('q') || ''; sn.value = qs.get('n') || '';
    function apply() {
      var n = 0, w = sq.value.toLowerCase().split(/\s+/).filter(Boolean);
      cards.forEach(function (el) {
        var ok = (!sc.value || el.dataset.cat === sc.value) && (!sn.value || el.dataset.country === sn.value) && (!sm.value || el.dataset.month === sm.value) && w.every(function (x) { return el.dataset.text.indexOf(x) >= 0; });
        el.classList.toggle('hidden', !ok); if (ok) n++;
      });
      cnt.textContent = n + (n === 1 ? ' story' : ' stories'); document.getElementById('xnone').classList.toggle('hidden', n > 0);
    }
    [sc, sn, sm].forEach(function (s) { s.onchange = apply; }); sq.oninput = apply; apply();
  }
  var fv = document.getElementById('favs');
  if (fv) {
    function draw() { C.fill(fv, C.favs().map(C.bySlug).filter(Boolean), 'No saved stories yet. Tap the heart on any story to keep it here.'); }
    C.onFavChange = draw; draw();
  }
})();
