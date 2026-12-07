/* 실제 적용 웹시안 · 상품 상세페이지 동작 */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var smooth = reduce ? 'auto' : 'smooth';
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function won(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function pressGroup(bs, cb) {
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute(x.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', x === b ? 'true' : 'false'); });
        if (cb) cb(b, bs.indexOf(b));
      });
    });
  }

  /* 갤러리 */
  var main = $('#pdMain'), slides = $$('.sl', main), pth = $('#pdThumbs'), pno = $('#pdNo'), gi = -1, gb = [];
  slides.forEach(function (s, i) {
    var b = d.createElement('button'), im = d.createElement('img');
    b.type = 'button';
    b.setAttribute('aria-label', '상품 이미지 ' + (i + 1));
    im.src = $('img', s).getAttribute('src'); im.alt = ''; im.decoding = 'async';
    b.appendChild(im);
    b.addEventListener('click', function () { gGo(i); });
    b.addEventListener('mouseenter', function () { gGo(i); });
    pth.appendChild(b);
    gb.push(b);
  });
  function gGo(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    main.scrollTo({ left: i * main.clientWidth, behavior: smooth });
  }
  function gSync() {
    var i = Math.round(main.scrollLeft / Math.max(1, main.clientWidth));
    if (i === gi) return;
    gi = i;
    pno.textContent = i + 1;
    gb.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
  }
  var gt = false;
  main.addEventListener('scroll', function () {
    if (gt) return; gt = true;
    requestAnimationFrame(function () { gt = false; gSync(); });
  }, { passive: true });
  main.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); gGo(gi + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); gGo(gi - 1); }
  });
  gSync();

  /* 가로 목록 진행 막대 */
  var rows = $$('[data-prog]');
  function progSync(row) {
    var bar = d.getElementById(row.getAttribute('data-prog'));
    if (!bar) return;
    var track = bar.parentNode.clientWidth, sw = Math.max(1, row.scrollWidth), cw = row.clientWidth;
    var w = Math.min(1, cw / sw), max = sw - cw;
    bar.style.width = (w * 100).toFixed(2) + '%';
    bar.style.transform = 'translateX(' + ((max > 0 ? row.scrollLeft / max : 0) * (track - track * w)).toFixed(1) + 'px)';
  }
  rows.forEach(function (row) {
    var t = false;
    row.addEventListener('scroll', function () {
      if (t) return; t = true;
      requestAnimationFrame(function () { t = false; progSync(row); });
    }, { passive: true });
    progSync(row);
  });

  /* 같이 코디된 상품 · 연관 기획전 탭 */
  function swapTabs(tabs, row) {
    pressGroup($$('button', tabs), function () {
      row.classList.add('sw');
      setTimeout(function () {
        var items = $$(':scope > a', row);
        items.reverse().forEach(function (a) { row.appendChild(a); });
        row.scrollLeft = 0;
        progSync(row);
        row.classList.remove('sw');
      }, reduce ? 0 : 220);
    });
  }
  swapTabs($('#relTabs'), $('#relRow'));
  swapTabs($('#planTabs'), $('#planRow'));

  /* 찜 · 배송 · 컬러 · 사이즈 · 수량 */
  var heart = $('#pdHeart');
  heart.addEventListener('click', function () { heart.setAttribute('aria-pressed', heart.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
  pressGroup($$('#pdShip button'), function (b) {
    var k = b.getAttribute('data-k');
    $$('.shipmsg').forEach(function (m) { m.hidden = m.getAttribute('data-k') !== k; });
  });
  pressGroup($$('#pdSw button'), function (b) { $('#pdColor').textContent = b.getAttribute('data-n'); });
  pressGroup($$('#pdSz button:not([disabled])'));
  $$('#pdp .sel .qty').forEach(function (q) {
    var no = $('span', q), bs = $$('button', q), n = +no.textContent || 1;
    bs[0].addEventListener('click', function () { if (n > 1) no.textContent = --n; });
    bs[1].addEventListener('click', function () { if (n < 9) no.textContent = ++n; });
  });
  /* 회원 혜택가 · 상품문의 펼침 */
  function foldBtn(wrap, btn) {
    if (!wrap || !btn) return;
    btn.addEventListener('click', function () {
      var o = !wrap.classList.contains('open');
      wrap.classList.toggle('open', o);
      btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }
  foldBtn($('#pdBene'), $('#pdBene .benefit'));
  $$('#pdp .inq .iq').forEach(function (li) { foldBtn(li, $('button.q', li)); });
  var total = $('#pdTotal'), thd = $('.hd', total);
  thd.addEventListener('click', function () {
    var o = !total.classList.contains('open');
    total.classList.toggle('open', o);
    thd.setAttribute('aria-expanded', o ? 'true' : 'false');
  });

  /* 섹션 탭 */
  var TABS = [['상세정보', ''], ['상품정보 · 사이즈', ''], ['리뷰', '10'], ['상품문의', '10'], ['배송안내', '']];
  var tsec = ['secDetail', 'secSpec', 'secReview', 'secQna', 'secShip'].map(function (id) { return d.getElementById(id); });
  $$('.tabf').forEach(function (bar) {
    var cur = +bar.getAttribute('data-i');
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', '상품 정보 탭');
    TABS.forEach(function (t, i) {
      var b = d.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === cur ? 'true' : 'false');
      if (i === cur) b.className = 'on';
      b.textContent = t[0];
      if (t[1]) { var em = d.createElement('em'); em.className = 'en'; em.textContent = t[1]; b.appendChild(em); }
      b.addEventListener('click', function () {
        var y = tsec[i].getBoundingClientRect().top + window.pageYOffset + 1;
        window.scrollTo({ top: y, behavior: smooth });
      });
      bar.appendChild(b);
    });
    if (bar.scrollWidth > bar.clientWidth + 2) {
      var on = bar.children[cur];
      bar.scrollLeft = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2;
    }
  });

  /* 상세정보 더보기 */
  var clip = $('#pdClip'), more = $('#pdMore'), det = $('#secDetail');
  more.addEventListener('click', function () {
    var open = more.getAttribute('aria-expanded') === 'true';
    if (!open) {
      clip.style.maxHeight = clip.scrollHeight + 'px';
      det.classList.add('open');
      more.setAttribute('aria-expanded', 'true');
      more.textContent = '접기';
    } else {
      clip.style.maxHeight = clip.scrollHeight + 'px';
      void clip.offsetHeight;
      clip.style.maxHeight = '';
      det.classList.remove('open');
      more.setAttribute('aria-expanded', 'false');
      more.textContent = '더보기';
      var top = det.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.pageYOffset + top + 1, behavior: 'auto' });
    }
  });
  clip.addEventListener('transitionend', function (e) {
    if (e.target === clip && e.propertyName === 'max-height' && det.classList.contains('open')) clip.style.maxHeight = 'none';
  });

  /* 아코디언 */
  $$('.acc').forEach(function (acc) {
    var b = $('button', acc);
    b.addEventListener('click', function () {
      var o = !acc.classList.contains('open');
      acc.classList.toggle('open', o);
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  });

  /* 영상 자리 */
  var vid = $('#pdVideo'), play = $('#pdPlay');
  function setPlay(p) {
    vid.classList.toggle('playing', p);
    play.setAttribute('aria-pressed', p ? 'true' : 'false');
    play.setAttribute('aria-label', p ? '영상 자리 정지' : '영상 자리 재생');
  }
  play.addEventListener('click', function () { setPlay(!vid.classList.contains('playing')); });

  /* 엘리먼트 표시 */
  var sw = $('#tagSw');
  sw.addEventListener('click', function () {
    var on = sw.getAttribute('aria-pressed') !== 'true';
    sw.setAttribute('aria-pressed', on ? 'true' : 'false');
    d.body.classList.toggle('tags-off', !on);
  });
  var cells = $$('.cell');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.target === vid && !en.isIntersecting) setPlay(false);
        if (en.isIntersecting) en.target.classList.add('in');
      });
    }, { threshold: 0.2 });
    cells.forEach(function (c) { cio.observe(c); });
  } else {
    cells.forEach(function (c) { c.classList.add('in'); });
  }

  window.addEventListener('resize', function () { gi = -1; gSync(); rows.forEach(progSync); });
  window.addEventListener('load', function () { rows.forEach(progSync); });
})();
