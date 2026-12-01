// seam-carving (2026-12-02 픽, 2026-12-02 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)만 씀. 사진은 scikit-image 예제 사진(로켓 = SpaceX 퍼블릭 도메인, 커피 = CC0)
// 그림: mkdata.py 가 seam-carving 1.1.0 으로 만든 결과(img/*.jpg). seam_NNN = 빠질 솔기 NNN개를 빨갛게 칠한 원본, carve_NNN = 솔기 NNN개를 뺀 사진
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '사진 수선집' — 무늬 없는 곳(빈 하늘)을 솔기 따라 덜어내고, 로고(로켓·잔)는 그대로 둠
// 이 편에서 새로 만든 연출: 솔기가 빨갛게 늘어나는 사진(seamSeq) · 사진 폭이 줄어드는 사진(carveSeq) · 사진 결과 카드(photo)
const { C, P, eOut, eIO, lerp, popIn, shake, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-02 클라우드 시연 결과(운영자 직접 검증 아님) · 사진은 scikit-image 예제 사진(퍼블릭 도메인·CC0)',
  '원본 사진은 따로 보관하고, 결과 사진에서 사람·물건이 찌그러지지 않았는지 꼭 확인'];
const STARS = 120;                                   // GitHub 별 (2026-12-02 검색 API 확인)
const f2 = v => Number(v).toFixed(2), f1 = v => Number(v).toFixed(1);
const SQ = f2(RES.square_s), WD = f1(RES.widen_s), RM = f2(RES.remove_s), RM2 = f2(RES.remove_keep_s), CK = f2(RES.coffee_keep_s),
  TL = f2(RES.tall_916_s), BG = f1(RES.big_1920_to_1280_s), BODY = RES.rocket_body_px;
const SCENES = {};

// ---------- 공통 도우미 ----------
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const slideIn = (e, t, a, dx = -300, o = 1) => { const k = popIn(t, a, .5); tf(e, (1 - k) * dx, 0, 1, 0, k > 0 ? Math.min(1, k * 2) * o : 0); return k; };
const upIn = (e, t, a, dy = 300, o = 1) => { const k = popIn(t, a, .5); tf(e, 0, (1 - k) * dy, 1, 0, k > 0 ? o : 0); return k; };
const chipAt = (s, x, y, css = {}, par) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), par || null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const out1 = (t, a) => 1 - eIO(P(t, a - .3, a));    // a 직전 0.3초 동안 흐려져 사라짐
const IMG = s => 'img/' + s;
const big = (x, y, s, size = 100, par) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', color: C.orange, textShadow: '5px 5px 0 #141414', whiteSpace: 'nowrap' }, par || null, s);
const pad3 = k => String(k).padStart(3, '0');

// 사진 카드: 위 사진 + 아래 이름 띠. srcs 가 여러 개면 겹쳐 두고 show(i)로 하나만 보임 (그림을 미리 다 불러 두어 렌더 중 빈 그림 없음)
function photo(x, y, w, h, srcs, label, o = {}) {
  srcs = [].concat(srcs); const lh = label ? 54 : 0;
  const b = box(x, y, w, h + lh, 'card', { padding: '0', overflow: 'hidden', background: o.bg || '#fff' }, o.par);
  const ims = srcs.map((s, i) => { const im = el('img', null, { position: 'absolute', left: '0', top: '0', width: w + 'px', height: h + 'px', display: 'block', opacity: i ? 0 : 1 }, b); im.src = IMG(s); return im; });
  const lb = label ? el('div', null, { position: 'absolute', left: '0', right: '0', top: h + 'px', height: lh + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: (o.fs || 26) + 'px', fontWeight: '900', background: o.lbg || '#fff', borderTop: '3px solid #141414', whiteSpace: 'nowrap' }, b, label) : null;
  return { b, ims, lb, show(i) { ims.forEach((m, j) => { m.style.opacity = j === i ? 1 : 0; }); } };
}
// 솔기 그림 차례: 빨간 솔기가 0개 → 213개로 늘어남 (STEPS 단계 그림을 시간에 따라 바꿈)
const seamSeq = (x, y, w, h, label, o) => photo(x, y, w, h, STEPS.map(k => `seam_${pad3(k)}.jpg`), label, o);
const stepAt = (t, t0, d) => { const p = P(t, t0, t0 + d); let i = 0; STEPS.forEach((k, j) => { if (k <= p * STEPS[STEPS.length - 1]) i = j; }); return i; };
// 솔기를 뺀 사진 차례: 폭이 640 → 427 로 줄어듦 (그림마다 실제 폭 비율로 그림 상자 폭도 줄임)
function carveSeq(x, y, h, scale, label, o = {}) {
  const W0 = RES.rocket_size[0], w = W0 * scale;
  const b = box(x, y, w, h + (label ? 54 : 0), 'card', { padding: '0', overflow: 'hidden' }, o.par);
  const ims = STEPS.map((k, i) => { const im = el('img', null, { position: 'absolute', left: '0', top: '0', width: ((W0 - k) * scale) + 'px', height: h + 'px', display: 'block', opacity: i ? 0 : 1 }, b); im.src = IMG(`carve_${pad3(k)}.jpg`); return im; });
  const lb = label ? el('div', null, { position: 'absolute', left: '0', right: '0', top: h + 'px', height: '54px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', fontWeight: '900', background: '#fff', borderTop: '3px solid #141414', whiteSpace: 'nowrap' }, b, label) : null;
  return { b, lb, show(i) { ims.forEach((m, j) => { m.style.opacity = j === i ? 1 : 0; }); b.style.width = ((W0 - STEPS[i]) * scale) + 'px'; } };
}
const sizeTag = (x, y, s, par) => el('div', 'chip mono', { left: x + 'px', top: y + 'px', fontSize: '26px', background: C.ink, color: '#fff' }, par || null, s);

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 로켓 사진 → 빨간 솔기 213개 → 폭이 줄어 정사각형 + 1.12초 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2), sc = 1.3, h = 427 * sc;
  const caps = [caption(c0 - .1, c1 - .3, [['로켓', '사진을'], ['*정사각형*으로']]), caption(c1 - .1, c2 - .3, [['빼도', '티', '안', '나는'], ['줄', '*213개*']]), caption(c2 - .06, null, [['로켓', '굵기', '*그대로*'], [SQ + '초']])];
  const sq = seamSeq(110, 330, 640 * sc, h, '원본 640×427 → 빨간 줄 = 뺄 솔기');
  const cv = carveSeq(110, 330, h, sc, '솔기를 뺀 사진');
  const sz = sizeTag(1010, 300, '640 × 427');
  const st = stamp(SQ + '초', 1200, 560, 70);
  const pl = pill('✓ 로켓 굵기 13px 그대로', true, 1010, 820, 560, 70);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const sw = t >= c2 + .2;
    dropIn(sq.b, t, c0 + .1, -500, -2, sw ? 0 : 1); sq.show(stepAt(t, c1 + .2, 3));
    cv.b.style.opacity = sw ? 1 : 0; const i = stepAt(t, c2 + .2, 2.2); cv.show(i);
    sz.style.opacity = fadeIn(t, c0 + .8); sz.textContent = `${640 - STEPS[sw ? i : 0]} × 427`; tf(sz, sw ? -(STEPS[i] * sc) : 0, 0);
    st.render(t, c2 + 2.6); pillRender(pl, t, c2 + 3.2, true);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + .6, a: 'point', dir: 'left' }, { at: c2 + 2.6 - .35, a: 'stamp' }]);
  };
};
// ---- 타이틀: 이름 + 별 수 + 별점 + 흐름(사진 → seam-carving → 비율만 바뀐 사진) ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.02');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', transformOrigin: 'left top', whiteSpace: 'nowrap' }, null, 'seam-carving<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/li-plus/seam-carving', 110, 'mono'], ['★ 0', 760, ''], ['MIT · 무료', 890, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '515px', fontSize: '25px' }, null, c[0]));
  const rc = box(1100, 190, 500, 300, 'card', { padding: '30px 40px', transformOrigin: 'right top' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 72, 3, 5, rc);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '196px', fontSize: '56px', fontWeight: '900', transformOrigin: 'left center' }, rc, '3 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 620, 1400, 290, 'card', { padding: '22px 30px', display: 'flex', alignItems: 'center', gap: '22px' });
  const ph = (s, w) => { const d = el('div', null, { width: w + 'px', height: '230px', border: '4px solid #141414', borderRadius: '12px', overflow: 'hidden', flex: 'none' }, fl); el('img', null, { width: w + 'px', height: '230px', display: 'block' }, d).src = IMG(s); return d; };
  const arr = () => el('div', null, { fontSize: '56px', fontWeight: '900', color: C.orange }, fl, '→');
  const mid = el('div', 'mono', { fontSize: '38px', fontWeight: '900', whiteSpace: 'nowrap', padding: '14px 22px', border: '4px dashed #141414', borderRadius: '16px', color: C.orange }, null, 'seam-carving');
  const parts = [ph('rocket.jpg', 345), arr(), fl.appendChild(mid), arr(), ph('rocket_square_seam.jpg', 230)];
  const lab = el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap', lineHeight: '1.4' }, fl, '주인공은 그대로<br><span style="color:#FF5A1F">비율만</span> 바뀜');
  parts.push(lab);
  const free = stamp('무료', 1450, 820, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); const top = eIO(P(t, c2 - .3, c2 + .3));
    tf(tag, 0, -top * 40, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, -top * 40 + (1 - wi) * 80, 1 - top * .2, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => { const a = popIn(t, c0 + 1.4 + i * .8); tf(c, 0, (1 - a) * 40 - top * 60, a, 0, Math.min(1, a * 2)); });
    count(chips[1], t, c0 + 2.2, STARS, 1.6, v => '★ ' + Math.round(v));
    const ri = popIn(t, c1 - .1, .55); tf(rc, 0, (1 - ri) * 300, 1, 0, ri > 0 ? 1 : 0);
    sr.render(t, c1 + .5); score.style.transform = `scale(${popIn(t, c1 + 1.9)})`;
    const li = popIn(t, c2 + .2, .55); tf(fl, 0, (1 - li) * 500, 1, 0, li > 0 ? 1 : 0);
    parts.forEach((e, i) => { e.style.opacity = fadeIn(t, c2 + .6 + Math.ceil(i / 2) * .8); });
    free.render(t, c2 + 4.2);
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + 1.9, a: 'nod' }, { at: c2 + 4.2 - .35, a: 'stamp' }]);
  };
};
// ---- 01 무엇인가: 수선집(옷 품 줄이기) → 중요도 지도 → 빈 하늘 솔기 → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['seam-carving', '='], ['*사진 수선집*']], [['무늬', '없는', '곳만'], ['*솔기* 따라', '덜어냄']], [['밝은', '곳', '='], ['*무늬·경계* 많음']], [['어두운', '줄을'], ['*한 줄씩* 뺌']], [['2020년', '공개', '·', '별'], ['*120개*']]]);
  // 셔츠 그림 (선 그림): 가슴 로고는 그대로, 옆구리 빨간 점선 = 줄일 곳
  const NS = 'http://www.w3.org/2000/svg';
  const shirt = box(110, 340, 620, 540, 'card', { padding: '0' });
  shirt.innerHTML = `<svg width="620" height="470" viewBox="0 0 620 470"><path d="M220 40 L150 70 L60 150 L120 220 L170 180 L170 440 L450 440 L450 180 L500 220 L560 150 L470 70 L400 40 Q310 100 220 40 Z" fill="#E3EDF8" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="370" cy="170" r="34" fill="#FF5A1F" stroke="#141414" stroke-width="4"/><text x="370" y="182" font-size="30" font-weight="900" text-anchor="middle" fill="#fff">★</text>
    <path id="sl" d="M200 200 L200 430" stroke="#E5482D" stroke-width="7" stroke-dasharray="14 10"/><path d="M420 230 L420 430" stroke="#E5482D" stroke-width="7" stroke-dasharray="14 10"/></svg>`;
  el('div', null, { position: 'absolute', left: '0', right: '0', top: '470px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '900', borderTop: '3px solid #141414' }, shirt, '로고(★)는 그대로 · 빨간 솔기만 덜어냄');
  const hn = hand('품 줄이기', 520, 760, 40, -4);
  const en = photo(780, 340, 384, 256, 'energy.jpg', '중요도 지도 (밝을수록 무늬·경계)', { fs: 22 });
  const sm = photo(1200, 340, 384, 256, 'seam_030.jpg', '빈 하늘만 지나는 솔기', { fs: 22 });
  const rk = photo(780, 340, 384, 256, 'rocket.jpg', '원본 사진', { fs: 22 });
  const ar = pen(arrowPath(1170, 470, 1196, 470, 0), 6);
  const lic = ['2020년 공개 · 파이썬', '별 ' + STARS, 'MIT · 무료', '1.1.0 · 2022-11-12'].map((s, i) => chipAt(s, 780 + (i % 2) * 400, 720 + Math.floor(i / 2) * 70, { fontSize: '26px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(shirt, t, c[0] + .1, 500, 2); hn.render(t, c[1] + 1.2, .6);
    slideIn(rk.b, t, c[0] + 1.2, 300, 1 - fadeIn(t, c[2] + .1)); slideIn(en.b, t, c[2] - .05, 300);
    ar.set(eOut(P(t, c[3] + .1, c[3] + .5))); upIn(sm.b, t, c[3] + .3);
    lic.forEach((k, i) => chipIn(k, t, c[4] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'pen' }, { at: c[2] + .6, a: 'point', dir: 'left' }, { at: c[3] + 1.2, a: 'nod' }]);
  };
};
// ---- 02 설치: 파이썬 카드 → pip 타이핑 → 시간 카운트 + 함께 설치 칩 → 예제 파일 위치 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(S.cue), I = RES.install;
  const caps = capsOf(S, [[['*파이썬*', '먼저'], ['설치']], [['*명령*', '한', '줄로'], ['설치']], [['시연', '설치'], ['*' + f1(I.seconds) + '초*']], [['예제', '파일은'], ['*GitHub 저장소*']]]);
  const py = box(110, 330, 760, 160, 'card', { padding: '22px 30px' });
  el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, py, '🐍 파이썬 3 (무료)');
  el('div', null, { fontSize: '23px', fontWeight: '700', color: '#555', marginTop: '10px', whiteSpace: 'nowrap' }, py, 'python.org · 설치 화면에서 Add python.exe to PATH 체크');
  const tm = term(920, 330, 680, 260, { fs: 22 });
  const num = big(920, 610, '0.0초');
  const pk = I.packages.slice(1).map((k, i) => chipAt(k, 920 + (i % 2) * 330, 750 + Math.floor(i / 2) * 60, { fontSize: '23px' }));
  const sz = chipAt(`함께 설치 ${I.packages.length - 1}개 · 약 ${I.size_mb}MB`, 1250, 650, { fontSize: '26px' });
  const lx = hand('리눅스 시연 · Windows 실행 안 함', 110, 520, 30, -3);
  const fl = box(110, 690, 760, 220, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '900', marginBottom: '8px' }, fl, '📁 codekimmy/daily-github-pick (GitHub 저장소)');
  const fls = ['2026-12-02-seam-carving / demo / tools_win /', '  ├ 사진비율바꾸기.py   (예제 파일)', '  └ 사진비율바꾸기.bat  (끌어다 놓기)'].map(s => el('div', 'mono', { fontSize: '24px', fontWeight: '800', whiteSpace: 'pre', opacity: 0 }, fl, M.esc(s)));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    slideIn(py, t, c[0] + .2, -500);
    const a = popIn(t, c[1] - .1, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[1] + .3, text: 'py -m pip install seam-carving pillow', dur: 1.4 }, { at: c[1] + 2.2, kind: 'out', text: 'Successfully installed … seam-carving-1.1.0' }]);
    num.style.opacity = fadeIn(t, c[2] - .1); count(num, t, c[2], I.seconds, 1.6, v => v.toFixed(1) + '초');
    pk.forEach((k, i) => chipIn(k, t, c[2] + 1.8 + i * .8)); chipIn(sz, t, c[2] + 5.8);
    lx.render(t, c[2] + 6.8, .6);
    upIn(fl, t, c[3] - .1); fls.forEach((e, i) => { e.style.opacity = fadeIn(t, c[3] + .5 + i * .8); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.2, a: 'nod' }, { at: c[2] + .2, a: 'point', dir: 'left' }, { at: c[3] + 1.4, a: 'happy' }]);
  };
};
// ---- 03 시연 ①: 원본 → 솔기 213줄 → 자르기 ✗ / 눌러 줄이기 ✗ / 솔기 ✓ (로켓 굵기 카운트) ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue), s3 = 400 / 427;
  const caps = capsOf(S, [[['640×427', '→'], ['*427×427*']], [['솔기', '213줄', '→'], ['*' + SQ + '초*']], [['가운데', '자르기'], ['→', '*철탑 잘림*']], [['눌러', '줄이기'], ['→', '로켓 *홀쭉*']], [['솔기', '빼기'], ['→', '*그대로*']]]);
  const org = seamSeq(110, 340, 640 * 1.2, 427 * 1.2, '원본 640×427');
  const crop = photo(110, 340, 400, 400, 'rocket_square_crop.jpg', '가운데 자르기');
  const squ = photo(590, 340, 400, 400, 'rocket_square_squash.jpg', '눌러 줄이기');
  const seam = photo(1070, 340, 400, 400, 'rocket_square_seam.jpg', '솔기 빼기 (seam-carving)', { lbg: '#FFF5DC' });
  const p1 = pill('✗ 양쪽 106px씩 잘림', false, 110, 812, 400, 64), p2 = pill(`✗ 로켓 ${BODY.orig} → ${BODY.squash}px`, false, 590, 812, 400, 64), p3 = pill(`✓ 로켓 ${BODY.seam}px · 철탑 4개`, true, 1070, 812, 400, 64);
  [p1, p2, p3].forEach(p => { p.style.fontSize = '27px'; });
  const n1 = big(1000, 400, '0줄', 90);
  const st = stamp(SQ + '초', 1150, 560, 64);
  const ring = pen(ellipsePath(110 + 30, 340 + 200, 60, 230), 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const o0 = out1(t, c[2]);
    dropIn(org.b, t, c[0] + .2, -500, -2, o0); org.show(stepAt(t, c[1] + .3, 2.6));
    n1.style.opacity = fadeIn(t, c[1] + .2) * o0; count(n1, t, c[1] + .3, RES.square_seams, 2.6, v => Math.round(v) + '줄');
    st.render(t, c[1] + 3.2, c[2] - .3);
    upIn(crop.b, t, c[2] + .1); pillRender(p1, t, c[2] + 1.2, false); ring.set(eOut(P(t, c[2] + 1.6, c[2] + 2.3)));
    upIn(squ.b, t, c[3] + .1); pillRender(p2, t, c[3] + 1.2, false);
    upIn(seam.b, t, c[4] + .1); pillRender(p3, t, c[4] + 1.2, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 3.2 - .35, a: 'stamp' }, { at: c[2] + 1.6, a: 'oops' }, { at: c[4] + 1.2, a: 'nod' }]);
  };
};
// ---- 04 시연 ②: 늘리기 640 → 760 (잡아 늘리기 ✗ / 솔기 끼워 넣기 ✓) ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(S.cue), sc = .95;
  const caps = capsOf(S, [[['가로', '640', '→'], ['*760*']], [['빈', '하늘', '줄을'], ['*120줄* 더', '·', WD + '초']], [['잡아', '늘리기', 'vs'], ['*솔기* 늘리기']]]);
  const org = photo(110, 340, 640 * sc, 427 * sc, 'rocket.jpg', '원본 640×427');
  const str = photo(110, 340, 760 * .95, 427 * .95, 'rocket_wide_stretch.jpg', '잡아 늘리기 760×427');
  const wid = photo(840, 340, 760 * .95, 427 * .95, 'rocket_wide_seam.jpg', '솔기 늘리기 760×427', { lbg: '#FFF5DC' });
  const n = big(1130, 560, '640', 96);
  const pa = pill(`✗ 로켓 ${BODY.orig} → ${BODY.wide_stretch}px (뚱뚱)`, false, 110, 820, 722, 64), pb = pill(`✓ 로켓 ${BODY.wide_seam}px 그대로`, true, 840, 820, 722, 64);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const o0 = out1(t, c[2]);
    dropIn(org.b, t, c[0] + .2, -500, -2, o0); n.style.opacity = fadeIn(t, c[0] + .8) * o0 * (1 - fadeIn(t, c[1] + 2.6)); count(n, t, c[1] + .2, 760, 1.6, v => Math.round(v) + 'px', 640);
    tf(n, 0, 0); upIn(wid.b, t, c[1] + .4);
    if (t > c[2] - .3) { wid.b.style.opacity = 1; }
    upIn(str.b, t, c[2] + .1); pillRender(pa, t, c[2] + 1.0, false); pillRender(pb, t, c[2] + 1.8, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.8, a: 'point', dir: 'left' }, { at: c[2] + 1.8, a: 'nod' }]);
  };
};
// ---- 05 시연 ③: 지울 곳(빨간 네모) → 피뢰탑이 사라진 사진 → 원래 크기로 다시 채움 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2].map(S.cue), sc = 1.12;
  const caps = capsOf(S, [[['지울', '곳', '='], ['*왼쪽 피뢰탑*']], [['네모', '속', '줄만'], ['→', '*' + RM + '초*']], [['원래', '크기로'], ['다시 채움', '*' + RM2 + '초*']]]);
  const bx = photo(110, 340, 640 * sc * .75, 427 * sc * .75, 'rocket_drop_box.jpg', '지울 곳 = 빨간 네모', { fs: 24 });
  const rm = photo(110 + 640 * sc * .75 + 40, 340, 584 * sc * .75, 427 * sc * .75, 'rocket_removed.jpg', `지운 결과 ${RES.remove_size[0]}×427`, { fs: 24 });
  const rs = photo(110 + 640 * sc * .75 + 40, 340, 640 * sc * .75, 427 * sc * .75, 'rocket_removed_samesize.jpg', '다시 채움 640×427', { fs: 24, lbg: '#FFF5DC' });
  const cmd = chipAt('--지울곳 160,115,216,427  (왼쪽,위,오른쪽,아래)', 110, 820, { fontSize: '25px', fontFamily: 'DejaVu Sans Mono, monospace' });
  const pl = pill('✓ 피뢰탑만 사라짐', true, 1070, 820, 520, 64);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(bx.b, t, c[0] + .2, -500, -2); chipIn(cmd, t, c[0] + 1.4);
    slideIn(rm.b, t, c[1] + .3, 400, 1 - fadeIn(t, c[2] + .2)); pillRender(pl, t, c[1] + 1.4, true);
    rs.b.style.opacity = fadeIn(t, c[2] + .2); upIn(rs.b, t, c[2] + .2, 60);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.4, a: 'point', dir: 'left' }, { at: c[1] + 1.4, a: 'nod' }, { at: c[2] + 1.4, a: 'happy' }]);
  };
};
// ---- 06 시연 ④: 커피잔 → 그냥 솔기 ✗(찌그러짐, 빨간 펜) → 지킬 곳 타원 → ✓ ----
SCENES.demo4 = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['커피잔', '600×400'], ['→', '*정사각형*']], [['그냥', '빼면'], ['잔이', '*찌그러짐*']], [['잔·접시에'], ['*지킬 곳* 타원']], [['지킬', '곳', '→'], ['잔 *그대로*']]]);
  const org = photo(110, 340, 540, 360, 'coffee.jpg', '원본 600×400');
  const bad = photo(690, 340, 400, 400, 'coffee_square_seam.jpg', '그냥 솔기 빼기');
  const kb = photo(110, 340, 540, 360, 'coffee_keep_box.jpg', `지킬 곳 = 초록 타원 (${RES.coffee_keep_area_pct}%)`, { fs: 23 });
  const good = photo(1130, 340, 400, 400, 'coffee_square_keep.jpg', '지킬 곳을 정한 결과', { lbg: '#FFF5DC' });
  const p1 = pill('✗ 테두리 찌그러짐', false, 690, 812, 400, 64), p2 = pill(`✓ 잔 모양 그대로 · ${CK}초`, true, 1130, 812, 400, 64);
  const ring = pen(ellipsePath(800, 470, 120, 110), 6);
  const hn = hand('주인공이 크면 지킬 곳!', 110, 790, 36, -3);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(org.b, t, c[0] + .2, -500, -2, 1 - fadeIn(t, c[2] + .1));
    upIn(bad.b, t, c[1] + .1); pillRender(p1, t, c[1] + 1.0, false); ring.set(eOut(P(t, c[1] + 1.4, c[1] + 2.1)));
    kb.b.style.opacity = fadeIn(t, c[2] + .1); hn.render(t, c[2] + 1.6, .6);
    upIn(good.b, t, c[3] + .1); pillRender(p2, t, c[3] + 1.0, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.4, a: 'oops' }, { at: c[2] + 1.6, a: 'pen' }, { at: c[3] + 1.0, a: 'nod' }]);
  };
};
// ---- 07 시연 ⑤: 9:16 (400줄) → 철탑 겹침 ✗ + 큰 사진 시간 카운트 29.2초 도장 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(S.cue), sc = 1.1;
  const caps = capsOf(S, [[['로켓', '→', '세로'], ['쇼츠 *9:16*']], [['*62.5%*', '빼면'], ['철탑이', '겹침']], [['큰', '사진은'], ['*' + BG + '초*']]]);
  const crop = photo(110, 340, 240 * sc, 427 * sc, 'rocket_916_crop.jpg', '가운데 자르기', { fs: 22 });
  const tall = photo(110 + 240 * sc + 40, 340, 240 * sc, 427 * sc, 'rocket_916_seam.jpg', '솔기 400줄', { fs: 22 });
  const pl = pill('✗ 철탑 겹치고 휨', false, 110 + 240 * sc + 40, 340 + 427 * sc + 70, 300, 60);
  const ring = pen(ellipsePath(110 + 240 * sc + 40 + 132, 560, 150, 160), 6);
  const bigc = box(1000, 340, 600, 420, 'card', { padding: '30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap' }, bigc, '큰 사진 1920 → 1280px');
  const num = big(30, 110, '0.0초', 120, bigc);
  el('div', null, { position: 'absolute', left: '30px', top: '300px', fontSize: '25px', fontWeight: '700', color: '#666', whiteSpace: 'nowrap' }, bigc, `640px 정사각형은 ${SQ}초 (CPU 4개 작업 공간)`);
  const st = stamp(BG + '초', 1350, 820, 60);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(crop.b, t, c[0] + .2); upIn(tall.b, t, c[0] + 1.0);
    pillRender(pl, t, c[1] + .8, false); ring.set(eOut(P(t, c[1] + 1.2, c[1] + 1.9)));
    slideIn(bigc, t, c[2] + .1, 400); count(num, t, c[2] + .6, RES.big_1920_to_1280_s, 1.8, v => v.toFixed(1) + '초');
    st.render(t, c[2] + 3.0);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'oops' }, { at: c[2] + 3.0 - .35, a: 'stamp' }]);
  };
};
// ---- 08 옵션: 명령 창에 옵션 줄이 하나씩 + 설명 칩 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['예제', '파일', '*옵션*']], [['*--비율*', '1:1', '·', '4:5']], [['가로', '세로', '*숫자*'], ['→', '늘리기도', '됨']], [['*--지킬곳*', '·'], ['*--지울곳*']]]);
  const tm = term(110, 340, 1480, 330, { fs: 28 });
  const K = [['비율', '긴 쪽만 줄여 1:1 · 4:5 · 16:9 · 9:16로'], ['가로 세로', '그 크기로 줄이거나 늘림 (예: 760 427)'], ['지킬곳·지울곳', '네모 좌표(왼쪽,위,오른쪽,아래) 또는 흰색 가림 그림']];
  const ch = K.map((k, i) => chipAt(`<b>${k[0]}</b> · ${k[1]}`, 110, 700 + i * 70, { fontSize: '27px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1);
    tm.render(t, [{ at: c[1] + .2, text: 'py 사진비율바꾸기.py 사진.jpg --비율 1:1', dur: 1.2 }, { at: c[2] + .2, text: 'py 사진비율바꾸기.py 사진.jpg 760 427', dur: 1.0 }, { at: c[3] + .2, text: 'py 사진비율바꾸기.py 사진.jpg --비율 1:1 --지킬곳 75,15,485,390', dur: 1.6 }]);
    ch.forEach((k, i) => chipIn(k, t, c[i + 1] + 1.6));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.6, a: 'point', dir: 'left' }, { at: c[3] + 1.8, a: 'nod' }]);
  };
};
// ---- 09 쓸 곳: 타일 카드 3장 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['①', '풍경', '사진'], ['→', '*정사각형·4:5*']], [['②', '발표', '자료'], ['*16:9* 배경']], [['③', '작은', '전봇대'], ['*지우기*']]]);
  const U = [['image', '풍경 → 1:1 · 4:5', 'rocket_square_seam.jpg', '인스타그램 · 프로필 사진'], ['file', '사진 → 16:9 배경', 'rocket_wide_seam.jpg', '발표 자료 · 바탕 화면'], ['check', '작은 물건 지우기', 'rocket_removed_samesize.jpg', '전봇대 · 표지판 · 작은 간판']];
  const cards = U.map((u, i) => { const b = box(110 + i * 500, 340, 460, 560, 'card', { padding: '26px' });
    const hd = el('div', null, { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }, b, iconTile(u[0], 72)); el('div', null, { fontSize: '31px', fontWeight: '900', whiteSpace: 'nowrap' }, hd, u[1]);
    const fr = el('div', null, { height: '250px', border: '3px solid #141414', borderRadius: '14px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#141414', marginBottom: '22px' }, b);
    el('img', null, { height: '250px', display: 'block' }, fr).src = IMG(u[2]);
    const ln = el('div', null, { background: '#F4EFE6', border: '3px dashed #c9bd9c', borderRadius: '14px', padding: '16px', fontSize: '27px', fontWeight: '800', whiteSpace: 'nowrap', overflow: 'hidden' }, b, u[3]); return { b, ln }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => { dropIn(k.b, t, c[i] - .05 + (i === 0 ? .6 : 0), 500, i % 2 ? 5 : -5); const a = P(t, c[i] + 1.0, c[i] + 1.8); k.ln.style.clipPath = `inset(0 ${100 - a * 100}% 0 0)`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[1] + 1.2, a: 'nod' }, { at: c[2] + 1.8, a: 'happy' }]);
  };
};
// ---- 10 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(①) + 밑줄(②) ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['아쉬운', '점도'], ['*짚어*', '보겠습니다']], [['①', '명령어·화면'], ['*없음*']], [['②', '빈', '곳이', '적으면'], ['*찌그러짐*']], [['③', '큰', '사진은'], ['*느림*']], [['④', '마지막', '버전'], ['*2022년 11월*']]]);
  const K = [['명령어·화면 없음 · 파이썬 예제 파일 필요', 'seam-carving은 다른 파이썬 코드가 불러 쓰는 도구 (이 채널 예제: 사진비율바꾸기.py · .bat)'], ['빈 곳이 적으면 주인공이 찌그러짐 · 지킬 곳 정하기', `커피잔 그냥 빼기 → 테두리 찌그러짐 · 9:16(가로의 ${RES.tall_916_pct}% 빼기) → 철탑 겹침`],
    [`큰 사진은 느림 · 1920 → 1280px ${BG}초`, `640px 사진 정사각형은 ${SQ}초 (CPU 4개 작업 공간) · 사진 크기를 먼저 줄이면 빨라짐`], ['마지막 버전 1.1.0 (2022-11-12)', '그 뒤로 새 버전 없음 (2026-12-02 PyPI 확인)']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 150, 1480, 132, 'card', { display: 'flex', alignItems: 'center', gap: '26px', padding: '0 30px' });
    el('div', null, { minWidth: '68px', height: '68px', borderRadius: '16px', background: C.red, color: '#fff', fontWeight: '900', fontSize: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }, b, String(i + 1));
    const tx = el('div', null, {}, b); const sp = k[0].split(' · '); const h = el('div', null, { fontSize: '33px', fontWeight: '900', whiteSpace: 'nowrap' }, tx, `<span>${M.esc(sp[0])}</span>` + (sp.length > 1 ? ' · ' + M.esc(sp.slice(1).join(' · ')) : '')); el('div', null, { fontSize: '23px', fontWeight: '700', color: '#666', whiteSpace: 'nowrap' }, tx, M.esc(k[1])); return { b, h }; });
  const r0 = cards[0].h.firstChild.getBoundingClientRect(), r1 = cards[1].h.firstChild.getBoundingClientRect(), s = M.parent.getBoundingClientRect();
  const ring = pen(ellipsePath((r0.left + r0.right) / 2 - s.left, (r0.top + r0.bottom) / 2 - s.top + 2, r0.width / 2 + 26, r0.height / 2 + 6), 6);
  const ul = pen(`M${r1.left - s.left - 6} ${r1.bottom - s.top + 2} C ${r1.left - s.left + r1.width * .4} ${r1.bottom - s.top - 4}, ${r1.left - s.left + r1.width * .7} ${r1.bottom - s.top + 6}, ${r1.right - s.left + 8} ${r1.bottom - s.top}`, 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => slideIn(k.b, t, c[i + 1] - .1, -500));
    ring.set(eOut(P(t, c[1] + .6, c[1] + 1.3))); ul.set(eOut(P(t, c[2] + .6, c[2] + 1.2)));
    nb.render(t, [{ at: c[1] + .4, a: 'enter' }, { at: c[1] + .6, a: 'pen' }, { at: c[2] + .6, a: 'oops' }, { at: c[4] + .8, a: 'look' }]);
  };
};
// ---- 정리: 체크리스트 3줄 + 결과 사진 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['seam-carving', '='], ['*사진 수선집*']], [['정사각형', '*' + SQ + '초*'], ['로켓', '그대로']], [['주인공이', '크면'], ['*지킬 곳*']]]);
  const L = ['seam-carving = 빈 곳의 줄(솔기)만 빼는 사진 수선집', `로켓 640×427 → 정사각형 ${SQ}초 · 로켓 ${BODY.seam}px 그대로`, '주인공이 큰 사진은 지킬 곳 정하기 · 결과 사진 확인'];
  const cd = box(110, 340, 1100, 540, 'card', { padding: '40px 44px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '26px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '72px', height: '72px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '54px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: '32px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b }; });
  const ph = photo(1250, 400, 340, 340, 'rocket_square_seam.jpg', '427×427');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .2, 400); upIn(ph.b, t, c[2] + .2);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? '✓' : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'seam-carving · 사진 수선집', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S), sc = S.V ? 940 / 640 : 1.3;
  const cap = caption(c0 - .1, null, S.V ? [['정사각형', '인데'], ['로켓은 *그대로*?']] : [['사진을', '*정사각형*으로'], ['로켓은 *그대로*?']]);
  const sq = seamSeq(L.x, S.V ? 560 : 330, 640 * sc, 427 * sc, '빨간 줄 = 뺄 솔기');
  const cv = carveSeq(S.V ? 70 + (940 - 427 * sc) / 2 : 1000, S.V ? 1270 : 330, 427 * sc * (S.V ? .62 : 1) , S.V ? sc * .62 : sc, null);
  const st = stamp(SQ + '초', S.V ? 640 : 1350, S.V ? 1450 : 820, 64);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    dropIn(sq.b, t, c0 + .1, -500, -2, S.V ? 1 : 1 - fadeIn(t, c0 + 3.4)); sq.show(stepAt(t, c0 + .6, 2.4));
    cv.b.style.opacity = S.V ? fadeIn(t, c0 + 2.8) : fadeIn(t, c0 + 3.4); cv.show(stepAt(t, S.V ? c0 + 3.0 : c0 + 3.6, 2.0));
    st.render(t, c0 + 5.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c0 + 5.0 - .35, a: 'stamp' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['*seam-carving*'], ['빈 하늘 줄만']] : [['*seam-carving*', '='], ['빈', '하늘', '줄만', '쏙쏙']]), caption(c1 - .1, null, S.V ? [['213줄', '→'], ['*' + SQ + '초*']] : [['줄', '213개', '→'], ['*' + SQ + '초*']])];
  const en = photo(L.x, S.V ? 520 : 340, S.V ? 940 : 720, S.V ? 627 : 480, 'energy.jpg', '중요도 지도 (밝을수록 남김)', { fs: 26 });
  const sq = photo(S.V ? 70 : 870, S.V ? 1230 : 340, S.V ? 427 * .7 * 640 / 427 : 720, S.V ? 427 * .7 : 480, 'seam_213.jpg', '뺄 솔기 213줄', { fs: 22 });
  const rs = photo(S.V ? 580 : 870, S.V ? 1230 : 340, S.V ? 300 : 480, S.V ? 300 : 480, 'rocket_square_seam.jpg', '427×427', { fs: 24, lbg: '#FFF5DC' });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(en.b, t, c0 + .1, -500, -2, S.V ? 1 : out1(t, c1 + 2.4));
    upIn(sq.b, t, S.V ? c0 + 2.6 : c1 + .1, 300, S.V ? 1 : out1(t, c1 + 2.4)); upIn(rs.b, t, c1 + 2.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.6, a: 'point', dir: S.V ? 'left' : 'left' }, { at: c1 + 2.6, a: 'nod' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['눌러', '줄이기', 'vs'], ['*솔기* 빼기']] : [['눌러', '줄이기', 'vs'], ['*솔기* 빼기']]), caption(c1 - .1, null, S.V ? [['피뢰탑', '지우기'], ['*' + RM + '초*']] : [['피뢰탑', '지우기'], ['*' + RM + '초*']])];
  const s = S.V ? 455 : 430;
  const a = photo(L.x, S.V ? 520 : 340, s, s, 'rocket_square_squash.jpg', `눌러 줄이기 · 로켓 ${BODY.squash}px`, { fs: 22 });
  const b = photo(L.x + s + 30, S.V ? 520 : 340, s, s, 'rocket_square_seam.jpg', `솔기 · 로켓 ${BODY.seam}px`, { fs: 22, lbg: '#FFF5DC' });
  const p1 = pill('✗ 홀쭉', false, L.x, (S.V ? 520 : 340) + s + 70, s, 60), p2 = pill('✓ 그대로', true, L.x + s + 30, (S.V ? 520 : 340) + s + 70, s, 60);
  const bx = photo(S.V ? 70 : 1040, S.V ? 1140 : 340, S.V ? 450 : 540, S.V ? 300 : 360, 'rocket_drop_box.jpg', '지울 곳', { fs: 22 });
  const rm = photo(S.V ? 560 : 1040, S.V ? 1140 : 340, S.V ? 450 : 540, S.V ? 300 : 360, 'rocket_removed_samesize.jpg', '지운 결과', { fs: 22, lbg: '#FFF5DC' });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const o = S.V ? 1 : out1(t, c1);
    upIn(a.b, t, c0 + .1, 300, o); upIn(b.b, t, c0 + .9, 300, o); pillRender(p1, t, c0 + 1.8, false, 0); pillRender(p2, t, c0 + 2.6, true, 0);
    if (!S.V) { p1.style.opacity = Math.min(+p1.style.opacity, o); p2.style.opacity = Math.min(+p2.style.opacity, o); }
    upIn(bx.b, t, c1 + .1, 300, S.V ? 1 : 1 - fadeIn(t, c1 + 1.6)); upIn(rm.b, t, S.V ? c1 + 1.2 : c1 + 1.6, S.V ? 300 : 0);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 1.8, a: 'oops' }, { at: c0 + 2.6, a: 'nod' }, { at: c1 + 1.6, a: 'happy' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S), s = S.V ? 455 : 470;
  const cap = caption(c0 - .1, null, S.V ? [['빈', '곳이', '적으면'], ['*지킬 곳* 정하기']] : [['빈', '곳이', '적으면', '찌그러짐'], ['→', '*지킬 곳* 정하기']]);
  const a = photo(L.x, S.V ? 560 : 340, s, s, 'coffee_square_seam.jpg', '그냥 솔기 빼기', { fs: 24 });
  const b = photo(L.x + s + 30, S.V ? 560 : 340, s, s, 'coffee_square_keep.jpg', '지킬 곳 정함', { fs: 24, lbg: '#FFF5DC' });
  const p1 = pill('✗ 잔 찌그러짐', false, L.x, (S.V ? 560 : 340) + s + 70, s, 60), p2 = pill('✓ 잔 그대로', true, L.x + s + 30, (S.V ? 560 : 340) + s + 70, s, 60);
  const ring = pen(ellipsePath(L.x + s / 2 - 20, (S.V ? 560 : 340) + s * .4, s * .36, s * .32), 6);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(a.b, t, c0 + .1); pillRender(p1, t, c0 + .9, false); ring.set(eOut(P(t, c0 + 1.2, c0 + 1.9)));
    upIn(b.b, t, c0 + 2.2); pillRender(p2, t, c0 + 3.0, true);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 1.2, a: 'oops' }, { at: c0 + 3.0, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['명령', '한', '줄', '설치'], ['별점', '*★3*']] : [['명령', '한', '줄로', '설치'], ['일반인', '쓸모', '*★3*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? L.w : 1000, 200, { fs: S.V ? 25 : 28 });
  const rc = box(L.x, S.V ? 820 : 600, S.V ? L.w : 700, 260, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 76, 3, 5, rc);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1); tm.render(t, [{ at: c0 + .5, text: 'py -m pip install seam-carving pillow', dur: 1.4 }, { at: c0 + 2.2, kind: 'out', text: 'Successfully installed seam-carving-1.1.0' }]);
    upIn(rc, t, c0 + 1.2); sr.render(t, c0 + 1.8);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c0 + 3.6, a: 'happy' }]);
  };
};
