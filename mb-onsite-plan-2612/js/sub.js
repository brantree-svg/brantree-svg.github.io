/* 실제 적용 웹시안 · 에딧 예시 페이지 · 저널 예시 페이지 동작
   - 목록의 카드(에딧: 대표 컷 · 제목 · 기획전 카드, 저널: 배너 · 카드)를 누르면 같은 화면 안에서 예시 페이지로 바뀜
   - 예시 페이지의 경로 표시 · '목록으로' 를 누르거나 Esc 를 누르면 목록으로 돌아감 */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  function top(sec) {
    var y = sec.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: y, behavior: 'instant' });
  }
  function setup(sec, openers) {
    if (!sec) return;
    var view = $('.sv', sec);
    if (!view) return;
    function show(on) {
      if (sec.classList.contains('sub-on') === on) { if (on) top(sec); return; }
      sec.classList.toggle('sub-on', on);
      top(sec);
      /* 번호표 · 진행 표시가 새 높이에 맞게 다시 놓이도록 알림 */
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, reduce ? 0 : 520);
    }
    $$(openers, sec).forEach(function (a) {
      if (view.contains(a)) return;
      a.setAttribute('aria-controls', view.id);
      a.addEventListener('click', function (e) { e.preventDefault(); show(true); });
    });
    $$('[data-sub-back]', view).forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); show(false); });
    });
    $$('[data-sub-top]', view).forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); top(sec); });
    });
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !sec.classList.contains('sub-on')) return;
      var r = sec.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5) show(false);
    });

    /* 영상 자리: 누르면 스틸이 천천히 움직임(영상 소스가 들어오면 교체) */
    $$('.sv-video', view).forEach(function (v) {
      var p = $('.play', v);
      if (!p) return;
      p.addEventListener('click', function () {
        var on = !v.classList.contains('playing');
        v.classList.toggle('playing', on);
        p.setAttribute('aria-pressed', on ? 'true' : 'false');
        p.setAttribute('aria-label', on ? '영상 자리 멈춤' : '영상 자리 재생');
      });
    });

    /* 알약 탭: 누른 탭만 켜짐 */
    $$('.pill', view).forEach(function (g) {
      var bs = $$('button', g), grid = g.nextElementSibling;
      bs.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('on')) return;
          bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
          if (!grid) return;
          grid.style.transition = 'opacity .25s';
          grid.style.opacity = '0';
          setTimeout(function () {
            var cs = $$(':scope > a', grid), k = bs.indexOf(b);
            /* 시안용: 탭마다 카드 순서만 바꿔 전환을 보여 줌 */
            for (var i = 0; i < k % cs.length; i++) grid.appendChild(grid.firstElementChild);
            grid.style.opacity = '1';
          }, reduce ? 0 : 220);
        });
      });
    });

    /* 상품 넘김 1 / 2 */
    $$('.pr3', view).forEach(function (box) {
      var bs = $$('.pg button', box), no = $('.pg b', box), row = $('.ed-pr', box), page = 1;
      if (bs.length < 2 || !row) return;
      var orig = $$(':scope > a', row);
      function go(n) {
        if (n === page || n < 1 || n > 2) return;
        page = n;
        row.classList.add('sw');
        setTimeout(function () {
          /* 시안용: 2쪽은 같은 상품의 순서만 바꿔 넘김을 보여 줌 */
          (n === 1 ? orig : [orig[2], orig[0], orig[1]]).forEach(function (a) { row.appendChild(a); });
          no.textContent = n;
          bs[0].disabled = n === 1;
          bs[1].disabled = n === 2;
          row.classList.remove('sw');
        }, reduce ? 0 : 220);
      }
      bs[0].addEventListener('click', function () { go(page - 1); });
      bs[1].addEventListener('click', function () { go(page + 1); });
    });
  }

  setup($('#edit'), '.ed-kv, .ed-tx h4, .ex');
  setup($('#journal'), '.jn-bn, .jc');
})();
