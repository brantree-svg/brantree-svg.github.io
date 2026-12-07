/* 실제 적용 웹시안 · TODAY'S EDIT · 저널 목록 동작 */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* 시안 안의 링크는 이동하지 않음 */
  $$('#edit a[href="#edit"], #journal a[href="#journal"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* 더보기: 숨겨 둔 카드 3장을 펼치고 접음 */
  function more(btn, grid) {
    if (!btn || !grid) return;
    var extra = $$(':scope > [hidden]', grid);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '접기' : '더보기';
      extra.forEach(function (c, i) {
        c.hidden = !open;
        c.classList.toggle('nw', open);
        c.style.animationDelay = open ? (i * 0.08) + 's' : '';
      });
      if (!open) grid.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    });
  }
  more($('#exMore'), $('#exGrid'));
  more($('#jnMore'), $('#jnGrid'));

  /* 기획전 알약 탭: 표시(신상품 · 베스트 등)에 맞는 카드를 앞으로 */
  var tabs = $('#exTabs'), grid = $('#exGrid');
  if (tabs && grid) {
    var bs = $$('button', tabs), orig = $$(':scope > a', grid), no = $('#exNo');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('on')) return;
        bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        var key = b.textContent, all = bs.indexOf(b) === 0;
        grid.classList.add('sw');
        setTimeout(function () {
          var open = $('#exMore').getAttribute('aria-expanded') === 'true', shown = 0;
          orig.forEach(function (a, i) {
            var hit = all || $('.fl', a).textContent === key;
            a.classList.remove('nw');
            a.hidden = !hit || (all && !open && i >= 6);
            if (hit) shown++;
          });
          $('#exMore').hidden = !all;
          if (no) no.textContent = shown;
          grid.classList.remove('sw');
        }, reduce ? 0 : 220);
      });
    });
  }
})();
