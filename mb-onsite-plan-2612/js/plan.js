/* MB 온사이트 콘텐츠 구성 기획안 · 웹게시 틀 (드래프트 11)
   틀 화면(표지 · 엘리먼트 · 형식 표 · 마무리)과 화면 이동만 담당. 웹시안 동작은 site.js · main.js · list.js */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = (window.gsap && !reduce) ? window.gsap : null;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var smooth = reduce ? 'auto' : 'smooth';
  var mq = window.matchMedia ? matchMedia('(max-width:759px)') : { matches: false };
  root.classList.add('js');
  if (G) G.defaults({ duration: 0.6, ease: 'power2.out' });

  /* ── 화면 이동: 위쪽 틀 메뉴(틀 화면) + 오른쪽 선 표시(웹시안 구간) ── */
  var hud = $$('.hud a'), topNav = $$('.fr-nav a');
  var secs = hud.map(function (a) { return $(a.getAttribute('href')); });
  var frNo = $('#frNo'), frNav = $('.fr-nav');
  var elemActive = false;
  /* 웹시안 화면은 앞의 경계 띠부터 보이게 */
  function anchorOf(sec) { return (sec.classList.contains('site') && $('#g-' + sec.id)) || sec; }
  function goSec(i) { anchorOf(secs[i]).scrollIntoView({ behavior: smooth, block: 'start' }); }
  [hud, topNav].forEach(function (list) {
    list.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); goSec(i); });
    });
  });
  function setScreen(i) {
    [hud, topNav].forEach(function (list) {
      list.forEach(function (a, k) {
        a.classList.toggle('on', k === i);
        if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
    if (frNo) frNo.textContent = pad(i + 1);
    /* 좁은 화면: 현재 항목이 메뉴 줄 안에 보이게 */
    if (frNav && frNav.scrollWidth > frNav.clientWidth + 2) {
      var ta = topNav[i];
      frNav.scrollTo({ left: ta.offsetLeft - frNav.offsetLeft - (frNav.clientWidth - ta.offsetWidth) / 2, behavior: smooth });
    }
    d.body.classList.toggle('in-pdp', secs[i].classList.contains('site'));
    d.body.classList.toggle('on-cover', secs[i].id === 'cover');
    d.body.classList.toggle('on-end', secs[i].id === 'close');
    elemActive = secs[i].id === 'element';
  }
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) setScreen(secs.indexOf(en.target)); });
    }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
    secs.forEach(function (s) { sio.observe(s); });
  }

  /* ── 표지 ── */
  var cover = $('#cover');
  root.classList.remove('pre');
  $('.fr-brand').addEventListener('click', function (e) { e.preventDefault(); goSec(0); });
  if (G) {
    G.timeline({ delay: 0.1 })
      .from('.cv-wm span', { yPercent: 40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0)
      .from('.cv-lb', { autoAlpha: 0, duration: 0.6 }, 0.5);
  }

  /* ── 엘리먼트 4군 (해외 레퍼런스 + MB 컷). 연출컷과 제품 이미지는 한 군(S) ──
     no 자리 번호(고정) · s 출처 표기 · i 이미지 · a 대체문구 · v 영상 */
  var GROUPS = [
    { k: "V", n: "영상", sp: "MB 규격 16:9 · 1920×1080", items: [
      { no: 501, s: "IRENISA · 영상", i: "e_o_irenisa_homev01", a: "IRENISA 홈 영상. 넓은 공간을 걸어오는 가죽 재킷 차림 모델", v: "vid/e_o_irenisa_homev01.mp4" },
      { no: 502, s: "Filippa K · 영상", i: "e_o_filippak_homev01", a: "Filippa K 홈 영상. 소파에 앉아 잔을 든 남녀", v: "vid/e_o_filippak_homev01.mp4" },
      { no: 503, s: "Falconeri · 영상", i: "e_o_falconeri_homev02", a: "Falconeri 홈 영상. 눈밭에서 개와 함께 걷는 두 사람", v: "vid/e_o_falconeri_homev02.mp4" },
      { no: 504, s: "UNIQLO · 영상", i: "e_o_uniqlo_homev02", a: "UNIQLO 홈 영상. 거리에서 서로 끌어안는 두 사람", v: "vid/e_o_uniqlo_homev02.mp4" },
      { no: 505, s: "Sandro · 영상", i: "e_o_sandro_pdpv01", a: "Sandro 상세 영상. 니트를 입은 모델 전신에서 목선 · 어깨 · 소매 끝 클로즈업으로 이어짐", v: "vid/e_o_sandro_pdpv01.mp4" },
      { no: 506, s: "A Kind of Guise · 영상", i: "e_o_akog_pdpv01", a: "A Kind of Guise 상세 영상. 모헤어 카디건을 입은 남성 모델 상반신", v: "vid/e_o_akog_pdpv01.mp4" },
      { no: 507, s: "SOÉJU · 영상", i: "e_o_soeju_pdpv01", a: "SOÉJU 상세 영상. 터틀넥과 와이드 팬츠를 입은 여성 모델 전신", v: "vid/e_o_soeju_pdpv01.mp4" },
      { no: 508, s: "Falconeri · 영상", i: "e_o_falconeri_pdpv01", a: "Falconeri 상세 영상. 캐멀 캐시미어 조직 클로즈업", v: "vid/e_o_falconeri_pdpv01.mp4" },
      { no: 509, s: "MB · 스틸", i: "e_b_land2", a: "벤치에 앉은 남성 모델, 스웨이드 재킷" },
      { no: 510, s: "MB · 스틸", i: "e_b_land3", a: "소파에 앉은 남성 모델, 경량 패딩" }
    ] },
    { k: "S", n: "연출컷 · 제품 이미지", sp: "MB 규격 960×1120 · 454×580 · 866×1083", items: [
      { no: 511, s: "A Kind of Guise", i: "e_o_akog_home07", a: "카펫 위에 누운 남성 모델을 위에서 내려다본 컷" },
      { no: 512, s: "Asphalte", i: "e_o_asphalte_pdp03", a: "돌집 계단 앞에 선 남성 모델, 브라운 집업 니트 전신" },
      { no: 513, s: "Bourrienne Paris X", i: "e_o_bourrienne_home06", a: "계단을 내려오는 남성 모델, 흰 셔츠와 흰 팬츠" },
      { no: 514, s: "Falconeri", i: "e_o_falconeri_feature01", a: "숲을 배경으로 선 남녀, 그레이 니트 와이드 컷" },
      { no: 515, s: "Filippa K", i: "e_o_filippak_home06", a: "도심 차량에 기대선 여성 모델, 블랙 재킷" },
      { no: 516, s: "IRENISA", i: "e_o_irenisa_home03", a: "벽 앞에 나란히 선 모델 다섯 명" },
      { no: 517, s: "YOKE", i: "e_o_yoke_home01", a: "어두운 실내에서 의자에 기댄 모델, 차콜 코트" },
      { no: 518, s: "MB", i: "e_b_hero", a: "소파에 앉은 여성 모델, 플리스 재킷" },
      { no: 519, s: "MB", i: "e_b_pair2", a: "빈백에 앉은 여성 모델, 울 코트" },
      { no: 520, s: "MB", i: "e_b_pair1", a: "소파에 앉은 여성 모델, 플리스 재킷 세로 컷" },
      { no: 521, s: "MB", i: "e_b_w4", a: "창가에 선 여성 모델, 블랙 코트" },
      { no: 522, s: "MB", i: "e_b_kw_w2", a: "암체어에 앉은 여성 모델, 브이넥 니트" },
      { no: 537, s: "Asket", i: "e_o_asket_home03", a: "밝은 바탕 위 차콜 립 니트 단독 컷" },
      { no: 538, s: "Fortela", i: "e_o_fortela_pdp11", a: "밝은 바탕 위 체크 셔츠 단독 컷" },
      { no: 539, s: "A Kind of Guise", i: "e_o_akog_pdp05", a: "브라운 모헤어 조직 확대" },
      { no: 540, s: "Asphalte", i: "e_o_asphalte_pdp07", a: "브라운 립 니트의 지퍼 클로즈업" },
      { no: 541, s: "IRENISA", i: "e_o_irenisa_pdp03", a: "그레이 니트 어깨 봉제선 접사" },
      { no: 542, s: "Bourrienne Paris X", i: "e_o_bourrienne_pdp06", a: "흰 셔츠 프릴 커프스 클로즈업" },
      { no: 543, s: "Falconeri", i: "e_o_falconeri_pdp04", a: "오트밀 캐시미어 소매 립 클로즈업" },
      { no: 544, s: "SOÉJU", i: "e_o_soeju_pdp16", a: "아이보리 립 조직 확대" },
      { no: 545, s: "MB", i: "e_b_km_tex", a: "레드 니트 조직 클로즈업" },
      { no: 546, s: "MB", i: "e_b_kw_tex", a: "아이보리 니트 소매 클로즈업" }
    ] },
    { k: "M", n: "모델컷", sp: "MB 규격 4:5 · 866×1083", items: [
      { no: 523, s: "Asket", i: "e_o_asket_pdp01", a: "밝은 바탕 앞 남성 모델 정면 전신, 블랙 니트" },
      { no: 524, s: "A Kind of Guise", i: "e_o_akog_pdp09", a: "남성 모델 측면 전신, 브라운 카디건" },
      { no: 525, s: "Rise & Fall", i: "e_o_riseandfall_pdp34", a: "여성 모델 후면 전신, 캐멀 니트와 블랙 팬츠" },
      { no: 526, s: "Falconeri", i: "e_o_falconeri_pdp16", a: "여성 모델 얼굴과 목선 클로즈업, 캐멀 니트 안에 네이비 칼라" },
      { no: 527, s: "Filippa K", i: "e_o_filippak_feature03", a: "여성 모델 정면 상반신, 다크 브라운 니트" },
      { no: 528, s: "SOÉJU", i: "e_o_soeju_pdp11", a: "눈을 감고 팔을 감싼 여성 모델, 아이보리 터틀넥" },
      { no: 529, s: "MB", i: "e_b_m1", a: "남성 모델 전신, 네이비 코트" },
      { no: 530, s: "MB", i: "e_b_m2", a: "남성 모델 전신, 브라운 코트" },
      { no: 531, s: "MB", i: "e_b_m5", a: "남성 모델 상반신, 네이비 재킷" },
      { no: 532, s: "MB", i: "e_b_km_c1", a: "코트 안에 니트를 입은 남성 모델" },
      { no: 533, s: "MB", i: "e_b_w1", a: "여성 모델 전신, 시어링 재킷" },
      { no: 534, s: "MB", i: "e_b_w3", a: "여성 모델 상반신, 브라운 패딩" },
      { no: 535, s: "MB", i: "e_b_w5", a: "여성 모델 전신, 롱 코트" },
      { no: 536, s: "MB", i: "e_b_kw_c1", a: "패딩 안에 브이넥 니트를 입은 여성 모델" }
    ] },
    { k: "I", n: "정보 그래픽", sp: "MB 규격 폭 1280", items: [
      { no: 547, s: "UNFILO", i: "e_o_unfilo_featuret03", a: "매일 입고 싶은 이유 세 가지를 번호와 큰 글자로 나눈 설명 그래픽" },
      { no: 548, s: "MKDT Studio", i: "e_o_mkdt_pdp13", a: "인체 도해와 함께 놓은 사이즈 표" },
      { no: 549, s: "SOÉJU", i: "e_o_soeju_pdpt03", a: "키가 적힌 스타일링 스냅 여섯 컷과 그 아래 사이즈 표" },
      { no: 550, s: "Filippa K", i: "e_o_filippak_featuret02", a: "모델컷과 단독 컷 아래에 놓은 소재 · 인증 · 생산지 표" },
      { no: 551, s: "L'Estrange London", i: "e_o_lestrange_pdpt04", a: "원료 · 착용 · 조직 사진 세 장과 소재 · 중량 · 마감 설명 3열" },
      { no: 552, s: "Sézane", i: "e_o_sezane_pdpt01", a: "상품 설명 아래 인증 아이콘 다섯 개와 사이즈 선택" },
      { no: 553, s: "Rise & Fall", i: "e_o_riseandfall_pdpt03", a: "가격 구성을 막대로 비교한 표와 디자이너 노트 컷" },
      { no: 554, s: "A Kind of Guise", i: "e_o_akog_pdp16", a: "상의와 하의의 치수 재는 위치를 그린 도해" },
      { no: 555, s: "YOKE", i: "e_o_yoke_pdp17", a: "니트 치수 기호 A-D를 표시한 선화 도해" },
      { no: 556, s: "Bourrienne Paris X", i: "e_o_bourrienne_pdp31", a: "손글씨가 들어간 셔츠 소매 스케치" }
    ] }
  ];
  var elSec = $('#element'), stage = $('#elStage'), pic = $('#elPic'), front = $('#elA'), vid = $('#elV'), cap = $('#elCap');
  var elSrc = $('#elSrc'), elSp = $('#elSp'), elRef = $('#elRef'), elSlot = $('#elSlot');
  var elNo = $('#elNo'), elTot = $('#elTot'), elH = $('#el-h'), elDesc = $('#elDesc');
  var side = $('#elThumbs'), colA = $('#sdA'), colB = $('#sdB');
  var ili = $$('#elIdx li'), ibtn = $$('#elIdx button');
  var gi = 2, cur = 0, token = 0, elSeen = true, nat = [4, 5];
  /* 이미지 자리 번호: 컷마다 no 로 고정(501-556). no 가 없는 새 컷은 가장 큰 번호 다음부터 */
  var slotNo = 500;
  GROUPS.forEach(function (g) { g.items.forEach(function (r) { if (r.no > slotNo) slotNo = r.no; }); });
  GROUPS.forEach(function (g) { g.items.forEach(function (r) { if (!r.no) r.no = ++slotNo; }); });
  function items() { return GROUPS[gi].items; }
  function refSrc(r) { return 'img/' + r.i + '.jpg'; }

  /* 큰 컷: 원본 비율 그대로, 가운데 열 안에서 가장 크게(왼쪽 위 기준). 캡션 검정 띠는 컷 왼쪽 아래에 얹음 */
  function fitPic() {
    var aw = stage.clientWidth, ah;
    if (mq.matches) ah = Math.round(window.innerHeight * 0.64);
    else ah = stage.clientHeight;
    if (aw < 10 || ah < 10) return;
    var k = Math.min(aw / nat[0], ah / nat[1]), h = Math.floor(nat[1] * k);
    pic.style.width = Math.floor(nat[0] * k) + 'px';
    pic.style.height = h + 'px';
    cap.style.top = Math.max(0, h - cap.offsetHeight) + 'px';
    cap.style.left = pic.offsetLeft + 'px';
  }

  /* 영상 항목: 스틸 위에 같은 크기로 얹어 소리 없이 반복 재생 */
  function stopVid() { vid.pause(); vid.classList.remove('on'); }
  function playVid() {
    var r = items()[cur];
    if (!r.v || !elSeen) return;
    if (vid.getAttribute('src') !== r.v) { vid.poster = refSrc(r); vid.src = r.v; }
    vid.classList.add('on');
    if (reduce) { vid.controls = true; return; }
    var p = vid.play();
    if (p && p.catch) p.catch(function () {});
  }

  function show(now, dir) {
    var r = items()[cur], t = ++token, src = refSrc(r), im = new Image();
    stopVid();
    if (G && !now) G.to(pic, { autoAlpha: 0.25, duration: 0.18, overwrite: true });
    im.onload = im.onerror = function () {
      if (t !== token) return;
      nat = [im.naturalWidth || 4, im.naturalHeight || 5];
      front.src = src;
      front.alt = r.a;
      fitPic();
      if (G && !now) G.fromTo(pic, { autoAlpha: 0, x: (dir || 1) * 14 }, { autoAlpha: 1, x: 0, duration: 0.5, overwrite: true });
      playVid();
    };
    im.src = src;
  }

  /* 옆 열: 다음 컷들을 크기 다른 두 줄로. 높이에 들어가는 만큼만 */
  function sdNode(idx) {
    var r = items()[idx], b = d.createElement('button');
    b.type = 'button';
    b.className = r.v ? 'sd v' : 'sd';
    b.setAttribute('aria-label', r.no + '번 ' + r.s + (r.v ? ' 영상' : ''));
    var ph = d.createElement('span'), im = d.createElement('img'), cp = d.createElement('span');
    var no = d.createElement('i'), nm = d.createElement('b');
    ph.className = 'ph';
    im.src = refSrc(r); im.alt = ''; im.decoding = 'async'; im.draggable = false;
    ph.appendChild(im);
    cp.className = 'cp';
    no.className = 'sd-no'; no.setAttribute('aria-hidden', 'true'); no.textContent = r.no;
    nm.textContent = r.s;
    cp.appendChild(no); cp.appendChild(nm);
    b.appendChild(ph); b.appendChild(cp);
    b.addEventListener('click', function () { go(idx); });
    return b;
  }
  function buildSide(anim) {
    var len = items().length, made = [], k, node, col, limit;
    colA.textContent = ''; colB.textContent = '';
    var gk = GROUPS[gi].k;
    if (mq.matches) {
      for (k = 1; k < len; k++) { node = sdNode((cur + k) % len); colA.appendChild(node); made.push(node); }
      colA.scrollLeft = 0;
    } else if (gk === 'V' || gk === 'I') {
      /* 가로형 군: 아래 한 줄, 폭에 들어가는 만큼 */
      limit = side.getBoundingClientRect().right + 0.5;
      for (k = 1; k < len; k++) {
        node = sdNode((cur + k) % len);
        colA.appendChild(node);
        if (node.getBoundingClientRect().right > limit) { colA.removeChild(node); break; }
        made.push(node);
      }
    } else {
      limit = side.getBoundingClientRect().bottom + 0.5;
      for (k = 1; k < len && k <= 10; k++) {
        col = k % 2 ? colA : colB;
        node = sdNode((cur + k) % len);
        col.appendChild(node);
        if (node.getBoundingClientRect().bottom > limit) { col.removeChild(node); break; }
        made.push(node);
      }
    }
    fitPic();
    if (G && anim && made.length) G.fromTo(made, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.04, overwrite: true });
  }

  function paintGroup() {
    var g = GROUPS[gi];
    elSec.setAttribute('data-g', g.k);
    ibtn.forEach(function (b, k) { b.setAttribute('aria-pressed', k === gi ? 'true' : 'false'); });
    ili.forEach(function (li, k) { li.classList.toggle('on', k === gi); });
    elH.textContent = g.n;
    elSp.textContent = g.sp.replace(/^MB 규격\s*/, '');
    elTot.textContent = '/ ' + pad(g.items.length);
    var p = $('p', ili[gi]);
    if (elDesc && p) elDesc.textContent = p.textContent;
  }
  function paint() {
    var r = items()[cur];
    elNo.textContent = pad(cur + 1);
    elSrc.textContent = r.s;
    if (elSlot) elSlot.textContent = r.no;
    /* 타사 컷에만 내부 참고용 표시 */
    elRef.classList.toggle('on', r.i.indexOf('e_o_') === 0);
    cap.style.top = Math.max(0, pic.offsetHeight - cap.offsetHeight) + 'px';
  }
  /* n: 항목 번호, dir: 넘김 방향, g: 군 번호(군 전환 시) */
  function go(n, dir, g) {
    var grp = g !== undefined && g !== gi;
    if (g !== undefined && !grp) return;
    if (grp) { dir = g > gi ? 1 : -1; gi = g; n = 0; cur = -1; paintGroup(); }
    var len = items().length;
    n = ((n % len) + len) % len;
    if (n === cur) return;
    dir = dir || (n > cur ? 1 : -1);
    cur = n;
    paint();
    show(false, dir);
    buildSide(true);
    if (grp && G) G.fromTo(elH, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, overwrite: true });
  }
  paintGroup();
  paint();
  fitPic();
  show(true);
  buildSide(false);
  ibtn.forEach(function (b, k) { b.addEventListener('click', function () { go(0, 0, k); }); });
  $('#elPrev').addEventListener('click', function () { go(cur - 1, -1); });
  $('#elNext').addEventListener('click', function () { go(cur + 1, 1); });
  d.addEventListener('keydown', function (e) {
    if (!elemActive || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') { go(cur + 1, 1); }
    else if (e.key === 'ArrowLeft') { go(cur - 1, -1); }
  });
  var sx = null, sy = 0;
  stage.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointercancel', function () { sx = null; });
  stage.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  /* 창 크기 · 글자 로드 뒤 다시 맞춤 */
  var rz = 0;
  function refit() { fitPic(); buildSide(false); }
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(refit, 120); });
  window.addEventListener('load', refit);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(refit);
  /* 화면 밖에서는 영상 정지 */
  if ('IntersectionObserver' in window) {
    elSeen = false;
    new IntersectionObserver(function (es) {
      elSeen = es[0].isIntersecting;
      if (elSeen) playVid(); else vid.pause();
    }, { threshold: 0.25 }).observe(stage);
  }
  /* 화면 진입 시 1회: 큰 컷이 아래에서 열림 */
  if (G && 'IntersectionObserver' in window && elSec.getBoundingClientRect().top > window.innerHeight * 0.6) {
    G.set(front, { clipPath: 'inset(100% 0% 0% 0%)' });
    var once = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      once.disconnect();
      G.to(front, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, ease: 'power3.inOut', clearProps: 'clipPath' });
    }, { threshold: 0.3 });
    once.observe(elSec);
  }

  /* ── 엘리먼트 × 형식: 칸 · 머리글을 누르면 해당 화면으로 이동 ── */
  function jump(sel) {
    var t = $(sel);
    if (!t) return;
    var whole = t.classList.contains('site') || t.classList.contains('screen');
    (whole ? anchorOf(t) : t).scrollIntoView({ behavior: smooth, block: 'start' });
    if (!whole) {
      t.classList.remove('mx-hit');
      setTimeout(function () { t.classList.add('mx-hit'); }, 700);
      setTimeout(function () { t.classList.remove('mx-hit'); }, 2300);
    }
  }
  $$('#mxGrid [data-go]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); jump(el.getAttribute('data-go')); });
  });
  $$('#mxGrid .mx-el').forEach(function (b) {
    b.addEventListener('click', function () {
      go(0, 0, +b.getAttribute('data-g'));
      elSec.scrollIntoView({ behavior: smooth, block: 'start' });
    });
  });

  /* ── 마무리 ── */
  var endSec = $('#close');
  if (endSec) {
    $('#enTop').addEventListener('click', function () { goSec(0); });
    if (G && 'IntersectionObserver' in window) {
      var enOnce = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        enOnce.disconnect();
        G.from('.en-next li', { autoAlpha: 0, y: 8, stagger: 0.06, delay: 0.1 });
      }, { threshold: 0.35 });
      enOnce.observe(endSec);
    }
  }

})();
