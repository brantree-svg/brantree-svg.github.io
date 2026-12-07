/* 이미지 · 영상 자리 번호
   - index.html 의 img[data-slot] 마다 번호표를 그 이미지의 왼쪽 위에 얹음 (웹시안 마크업 · 스타일은 건드리지 않고 겹쳐 놓기만 함)
   - 형식 표의 작은 컷(img[data-mirror])은 해당 번호 자리의 이미지를 그대로 따라감
   - 번호 보기 전환: 왼쪽 아래 버튼 또는 N 키 */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var imgs = [].slice.call(d.querySelectorAll('img[data-slot]'));
  if (!imgs.length) return;
  var bySlot = {};
  var tags = imgs.map(function (im) {
    var b = d.createElement('i');
    b.className = 'slot-no';
    b.textContent = im.getAttribute('data-slot');
    b.setAttribute('aria-hidden', 'true');
    bySlot[im.getAttribute('data-slot')] = im;
    return b;
  });
  [].forEach.call(d.querySelectorAll('img[data-mirror]'), function (m) {
    var s = bySlot[m.getAttribute('data-mirror')];
    if (s && m.getAttribute('src') !== s.getAttribute('src')) m.src = s.getAttribute('src');
  });

  /* 번호표 자리: 왼쪽 위가 기본. 그 자리에 시안의 글자 · 표시가 있으면 오른쪽 위 · 왼쪽 아래 · 오른쪽 아래 순으로 비켜 놓음 */
  function hit(a, b) { return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1; }
  function blockers(op, im, ir) {
    var out = [], area = ir.width * ir.height;
    [].forEach.call(op.querySelectorAll('*'), function (el) {
      if (el === im || el.tagName === 'IMG' || el.tagName === 'SOURCE' || el.tagName === 'PICTURE' || el.classList.contains('slot-no') || el.contains(im)) return;
      var own = el.tagName === 'svg' || el.tagName === 'BUTTON' || [].some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); });
      if (!own) return;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height || r.width * r.height > area * 0.6) return;
      if (hit(r, ir)) out.push(r);
    });
    return out;
  }
  function place() {
    imgs.forEach(function (im, k) {
      var b = tags[k], op = im.offsetParent;
      if (!op) { b.style.display = 'none'; return; }
      if (b.parentNode !== op) op.appendChild(b);
      b.style.display = '';
      var ir = im.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, bl = blockers(op, im, ir);
      var spots = [[0, 0], [im.offsetWidth - w, 0], [0, im.offsetHeight - h], [im.offsetWidth - w, im.offsetHeight - h]], pick = null, away = null;
      for (var i = 0; i < spots.length; i++) {
        var x = ir.left + spots[i][0], y = ir.top + spots[i][1], r = { left: x - 4, top: y - 4, right: x + w + 4, bottom: y + h + 4 };
        if (bl.some(function (o) { return hit(r, o); })) continue;
        /* 화면 가장자리에서 잘린 사진(마무리 화면 등): 화면 밖 모서리는 건너뜀. 빈 모서리가 화면 밖에만 있으면(옆으로 넘기는 줄) 그 자리를 씀 */
        if (x < 0 || x + w > d.documentElement.clientWidth) { away = away || spots[i]; continue; }
        pick = spots[i]; break;
      }
      pick = pick || away || spots[0];
      b.style.left = (im.offsetLeft + pick[0]) + 'px';
      b.style.top = (im.offsetTop + pick[1]) + 'px';
    });
  }
  var t = 0;
  function later() { clearTimeout(t); t = setTimeout(place, 80); }
  place();
  window.addEventListener('load', place);
  window.addEventListener('resize', later);
  d.addEventListener('click', later);
  if ('ResizeObserver' in window) new ResizeObserver(later).observe(d.body);

  var tg = d.createElement('button');
  tg.type = 'button';
  tg.className = 'tagsw slotsw';
  tg.innerHTML = '<i aria-hidden="true"></i>번호 표시';
  tg.setAttribute('aria-label', '이미지 자리 번호 보기');
  tg.setAttribute('aria-pressed', 'true');
  function toggle() {
    var off = root.classList.toggle('no-slots');
    tg.setAttribute('aria-pressed', off ? 'false' : 'true');
  }
  tg.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
  d.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ''))) return;
    if (e.key === 'n' || e.key === 'N') toggle();
  });
  d.body.appendChild(tg);
})();
