/* 실제 적용 웹시안 · 메인페이지 동작 */
(function () {
  'use strict';
  var d = document, root = d.getElementById('main');
  if (!root) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var smooth = reduce ? 'auto' : 'smooth';
  function $(s, c) { return (c || root).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); }
  function press(bs, cb) {
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('on')) return;
        bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        if (cb) cb(b, bs.indexOf(b));
      });
    });
  }

  /* 시안 안의 링크는 이동하지 않음 */
  $$('a[href="#main"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });

  /* 히어로 배너: 화살표 · 점 · 좌우 밀기 · 방향키 */
  var tr = $('#mhTrack'), sl = $$('.mh-sl', tr), dots = $('#mhDots'), db = [], hi = -1;
  sl.forEach(function (s, i) {
    var b = d.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', '배너 ' + (i + 1));
    b.addEventListener('click', function () { hGo(i); });
    dots.appendChild(b);
    db.push(b);
  });
  function hGo(i) {
    i = (i + sl.length) % sl.length;
    tr.scrollTo({ left: i * tr.clientWidth, behavior: smooth });
  }
  function hSync() {
    var i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
    if (i === hi) return;
    hi = i;
    sl.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    db.forEach(function (b, k) { b.classList.toggle('on', k === i); if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  var ht = false;
  tr.addEventListener('scroll', function () {
    if (ht) return; ht = true;
    requestAnimationFrame(function () { ht = false; hSync(); });
  }, { passive: true });
  tr.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); hGo(hi + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); hGo(hi - 1); }
  });
  $('#mhPrev').addEventListener('click', function () { hGo(hi - 1); });
  $('#mhNext').addEventListener('click', function () { hGo(hi + 1); });
  $('#mhTop').addEventListener('click', function () { root.scrollIntoView({ behavior: smooth, block: 'start' }); });
  hSync();

  /* 탭: 목록을 바꿔 끼우는 동작(시안에서는 순서만 변경) */
  function swap(tabs, row) {
    if (!tabs || !row) return;
    var orig = $$(':scope > a', row);
    press($$('button', tabs), function (b, i) {
      row.classList.add('sw');
      setTimeout(function () {
        var n = (i * 3) % orig.length;
        orig.slice(n).concat(orig.slice(0, n)).forEach(function (a) { row.appendChild(a); });
        row.scrollLeft = 0;
        row.dispatchEvent(new Event('scroll'));
        row.classList.remove('sw');
      }, reduce ? 0 : 220);
    });
  }
  swap($('#pickTabs'), $('#pickRow'));
  swap($('#cuTabs1'), $('#cuRow1'));
  swap($('#cuTabs2'), $('#cuRow2'));

  /* 큐레이션 상품 좌우 넘김 */
  $$('.cu-car').forEach(function (car) {
    var row = $('.cu-row', car);
    function step(dir) {
      var cs = $$(':scope > a', row);
      var w = cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : row.clientWidth;
      row.scrollBy({ left: dir * w, behavior: smooth });
    }
    $('.prev', car).addEventListener('click', function () { step(-1); });
    $('.next', car).addEventListener('click', function () { step(1); });
  });
})();
