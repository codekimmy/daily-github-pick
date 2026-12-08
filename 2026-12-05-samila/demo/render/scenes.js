// samila (2026-12-05 픽, 2026-12-05 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)만 씀 · PTS = 예제 파일 수식으로 samila가 실제로 계산한 점 일부(각도, 거리)
// 그림: mkdata.py 가 만든 img/*.jpg — samila 실제 결과 그림을 줄인 것 (ex_* = 예제 파일, rnd* = 명령어 무작위 수식, seed_* = 시드 번호 시연)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '수학 그림 자판기' — 시드 번호를 넣으면 수식이 점을 찍어 그림을 뽑아 줌, 같은 번호 = 같은 그림
// 이 편에서 새로 만든 연출: 점 찍기(grow — samila가 계산한 점을 계산 순서대로 찍어 그림이 완성되는 모습, 원 모양)
//   · 결과 그림 격자(gallery — 작은 그림 20장이 잔물결로 깔리고, 채운 비율 % 표시, 기준 아래는 회색 + ✗)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-05 클라우드 시연 결과(운영자 직접 검증 아님) · 그림은 samila가 만든 실제 결과',
  '수식을 무작위로 맡기면 빈 그림이 자주 나옴 · 명령어 옵션 일부(--function1·--load-config·--size)는 시연에서 작동 안 함'];
const f1 = v => Number(v).toFixed(1);
const secOf = k => Number((RES[k].out.match(/\(([\d.]+)초/) || [0, 0])[1]);   // 예제 파일이 찍은 '(4.0초)'
const EX = secOf('ex_1018');                          // 예제 파일 1018 한 장
const RS = RES.rnd_summary, XS = RES.ex_summary, INS = RES.install;
const NPT = PTS[1018].n;                              // 수식이 계산한 점 수 (629×629)
const SCENES = {};

// ---------- 공통 도우미 ----------
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const upIn = (e, t, a, dy = 300, o = 1) => { const k = popIn(t, a, .5); tf(e, 0, (1 - k) * dy, 1, 0, k > 0 ? o : 0); return k; };
const slideIn = (e, t, a, dx = -300, o = 1) => { const k = popIn(t, a, .5); tf(e, (1 - k) * dx, 0, 1, 0, k > 0 ? Math.min(1, k * 2) * o : 0); return k; };
const chipAt = (s, x, y, css = {}, par) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), par || null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const big = (x, y, s, size = 100, par) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', color: C.orange, textShadow: '5px 5px 0 #141414', whiteSpace: 'nowrap' }, par || null, s);
const label = (x, y, s, size = 30, par, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, css), par || null, s);
const IMG = s => 'img/' + s;

// 그림 카드: 위 이름 띠 + samila 결과 그림 (그림 비율 그대로). w·h = 그림 칸 크기
function art(x, y, w, h, src, name, o = {}) {
  const bh = o.bh ?? 46;
  const b = box(x, y, w, h + bh, 'card', { padding: '0', overflow: 'hidden', background: o.bg || '#111' }, o.par);
  const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: bh + 'px', display: 'flex', alignItems: 'center', gap: '10px', padding: '0 16px', borderBottom: '3px solid #141414', background: o.barBg || '#ECE6F7', fontSize: (o.fs || 22) + 'px', fontWeight: '900', whiteSpace: 'nowrap', overflow: 'hidden' }, b);
  bar.innerHTML = M.esc(name);
  const im = el('img', null, { position: 'absolute', left: '0', top: bh + 'px', width: w + 'px', height: h + 'px', objectFit: 'contain', display: 'block' }, b); if (src) im.src = IMG(src);
  return { b, im, bar, h: h + bh };
}
// 점 찍기: samila가 계산한 점(PTS)을 계산 순서대로 찍음. 원 모양(각도, 거리) — 거리는 가장 작은 값~가장 큰 값을 0~반지름으로 (matplotlib 원 모양과 같은 방식)
function grow(x, y, size, key, o = {}) {
  const cv = el('canvas', null, { position: 'absolute', left: x + 'px', top: y + 'px', borderRadius: '18px', border: '4px solid #141414', boxShadow: '9px 9px 0 #141414' }, o.par); cv.width = size; cv.height = size;
  const g = cv.getContext('2d'), p = PTS[key].p, n = p.length / 2;
  let lo = 1e9, hi = -1e9; for (let i = 1; i < p.length; i += 2) { lo = Math.min(lo, p[i]); hi = Math.max(hi, p[i]); }
  const R = size * .46, cx = size / 2, cy = size / 2, XY = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const r = (p[2 * i + 1] - lo) / (hi - lo) * R; XY[2 * i] = cx + Math.cos(p[2 * i]) * r; XY[2 * i + 1] = cy - Math.sin(p[2 * i]) * r; }
  return { el: cv, draw(k) {   // k = 0~1 찍힌 비율
    g.globalAlpha = 1; g.fillStyle = o.bg || '#000'; g.fillRect(0, 0, size, size);
    const m = Math.floor(n * Math.max(0, Math.min(1, k))); g.fillStyle = o.color || '#fff'; g.globalAlpha = o.alpha || .35; const s = o.dot || 1.6;
    for (let i = 0; i < m; i++) g.fillRect(XY[2 * i], XY[2 * i + 1], s, s);
    if (k > 0 && k < 1) { g.globalAlpha = 1; g.fillStyle = C.orange; const i = m - 1; if (i >= 0) { g.beginPath(); g.arc(XY[2 * i], XY[2 * i + 1], 7, 0, 7); g.fill(); } }
    g.globalAlpha = 1;
  } };
}
// 결과 그림 격자: srcs 20장, covers = 채운 비율(%), bad = 기준(%) 아래면 회색 + ✗
function gallery(x, y, cols, cell, srcs, covers, o = {}) {
  const gap = o.gap ?? 14, items = srcs.map((s, i) => {
    const X = x + (i % cols) * (cell + gap), Y = y + Math.floor(i / cols) * (cell + gap + 30);
    const b = box(X, Y, cell, cell, 'card', { padding: '0', overflow: 'hidden', borderWidth: '3px', boxShadow: '5px 5px 0 #141414', background: o.bg || '#fff' }, o.par);
    const im = el('img', null, { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }, b); im.src = IMG(s);
    const lab = el('div', null, { position: 'absolute', left: X + 'px', top: (Y + cell + 4) + 'px', width: cell + 'px', textAlign: 'center', fontSize: (o.fs || 22) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, o.par || null, covers[i].toFixed(1) + '%');
    const x2 = el('div', null, { position: 'absolute', left: (X + cell - 40) + 'px', top: (Y - 8) + 'px', fontSize: '40px', fontWeight: '900', color: C.red, textShadow: '2px 2px 0 #fff' }, o.par || null, '✗');
    return { b, lab, x2, bad: covers[i] < (o.th ?? 5) };
  });
  return { items, render(t, t0, mark = 1e9) {   // t0 부터 잔물결(0.06초 간격)로 깔림, mark 부터 기준 아래 그림을 회색 + ✗
    items.forEach((k, i) => { const a = popIn(t, t0 + i * .06, .4); tf(k.b, 0, (1 - a) * 40, a, 0, a > 0 ? 1 : 0); k.lab.style.opacity = P(t, t0 + .5 + i * .06, t0 + .8 + i * .06);
      const on = k.bad ? P(t, mark, mark + .5) : 0; k.b.style.filter = `grayscale(${on}) opacity(${1 - on * .55})`; k.lab.style.color = on > .5 ? C.red : C.ink;
      const z = k.bad ? popIn(t, mark + .2 + i * .02, .35) : 0; tf(k.x2, 0, 0, z, 0, z > 0 ? 1 : 0); });
  } };
}
const N20 = n => Array.from({ length: 20 }, (_, i) => n + String(i + 1).padStart(2, '0') + '.jpg');

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 시드 1018 → 점이 찍히며 그림이 완성됨 + 점 수 카운터 → 약 4초 도장 → 같은 번호 다시 = 같은 그림 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['시드', '번호', '*1018*'], ['점을', '찍기', '시작']]), caption(c1 - .1, c2 - .3, [['*' + f1(EX) + '초*', '만에'], ['하나뿐인', '그림']]), caption(c2 - .06, null, [['같은', '번호'], ['→', '*같은 그림*']])];
  const seed = chipAt('시드 1018', 110, 340, { fontSize: '40px', background: C.yellow });
  const gw = grow(110, 430, 480, 1018);
  const cn = big(640, 460, '0', 92); const cl = label(640, 590, '개 점의 자리 계산', 30);
  const st = stamp(f1(EX) + '초', 720, 680, 64);
  const a2 = art(1120, 330, 470, 470, 'ex_1018.jpg', '다시 1018 → 수학그림_1018….png');
  const pl = pill('✓ 파일 내용까지 같음', true, 1120, 870, 470, 56);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    chipIn(seed, t, c0 + .1); upIn(gw.el, t, c0 + .3);
    const k = eIO(P(t, c0 + .8, c1 + 1.2)); gw.draw(k);
    cn.style.opacity = fadeIn(t, c0 + .8); cn.textContent = Math.round(NPT * k).toLocaleString('en-US'); cl.style.opacity = fadeIn(t, c0 + 1.2);
    st.render(t, c1 + 1.6);
    dropIn(a2.b, t, c2 + .2, -500, 3); pillRender(pl, t, c2 + 1.4, true);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.6, a: 'point', dir: 'left' }, { at: c1 + 1.6 - .35, a: 'stamp' }, { at: c2 + 1.6, a: 'nod' }]);
  };
};
// ---- 타이틀: 이름 + 별점 + 흐름(시드 번호 → samila → 그림) ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.05');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', whiteSpace: 'nowrap' }, null, 'samila<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/sepandhaghighi/samila', 110, 'mono'], ['MIT · 무료', 760, ''], ['1.6', 960, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '440px', fontSize: '25px' }, null, c[0]));
  const rc = box(1100, 190, 500, 300, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 72, 2, 5, rc);
  const half = el('div', null, { position: 'absolute', left: (40 + 2 * 84) + 'px', top: '96px', width: '36px', height: '72px', overflow: 'hidden', opacity: 0 }, rc, '<svg width="72" height="72" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#FFC531" stroke="#141414" stroke-width="1.6"/></svg>');
  const score = el('div', null, { position: 'absolute', left: '40px', top: '196px', fontSize: '56px', fontWeight: '900' }, rc, '2.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 560, 1480, 330, 'card', { padding: '22px 34px', display: 'flex', alignItems: 'center', gap: '30px' });
  const sd = el('div', 'chip', { position: 'relative', fontSize: '44px', background: C.yellow }, fl, '시드 1018');
  const ar = () => el('div', null, { fontSize: '60px', fontWeight: '900', color: C.orange }, fl, '→');
  const a1 = ar();
  const mid = el('div', 'mono', { fontSize: '40px', fontWeight: '900', padding: '14px 22px', border: '4px dashed #141414', borderRadius: '16px', color: C.orange, lineHeight: '1.3', textAlign: 'center' }, fl, 'samila<br><span style="font-size:24px;color:#141414">수식 2개 · 점 약 40만 개</span>');
  const a2 = ar();
  const pic = el('img', null, { width: '270px', height: '270px', borderRadius: '14px', border: '4px solid #141414', flex: 'none' }, fl); pic.src = IMG('ex_1018.jpg');
  const parts = [sd, a1, mid, a2, pic];
  const free = stamp('무료', 1460, 800, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); tf(tag, 0, 0, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => chipIn(c, t, c0 + 1.2 + i * .8));
    dropIn(rc, t, c1 - .1, -400, 4); sr.render ? sr.render(t, c1 + .3) : null;
    half.style.opacity = P(t, c1 + 2.2, c1 + 2.5); score.style.opacity = fadeIn(t, c1 + 2.6);
    upIn(fl, t, c2 - .1); parts.forEach((p, i) => { const a = popIn(t, c2 + .3 + i * .8); p.style.transform = `scale(${a})`; p.style.opacity = a > 0 ? 1 : 0; });
    free.render(t, c2 + 3.6);
    nb.render(t, [{ at: c0 + .6, a: 'enter' }, { at: c0 + 1.2, a: 'wave' }, { at: c1 + 2.5, a: 'nod' }, { at: c2 + 3.6 - .35, a: 'stamp' }]);
  };
};
// ---- 01 무엇인가: 시드 번호가 자판기에 쏙 → 수식 카드 + 점 카운트 → 같은 시드 = 같은 그림 / 1만 바꿔도 다른 그림 → 정보 알약 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['samila', '='], ['*수학 그림 자판기*']], [['수식', '2개가'], ['점', '*약 40만 개*']], [['같은', '시드', '→'], ['*같은 그림*']], [['2021년', '공개'], ['*MIT*', '무료']]]);
  const seed = chipAt('시드 번호', 250, 330, { fontSize: '34px', background: C.yellow });
  const pot = box(140, 560, 420, 300, 'card', { background: '#FBE4D6', padding: '28px', borderRadius: '22px' });
  el('div', null, { fontSize: '38px', fontWeight: '900', textAlign: 'center', marginTop: '60px' }, pot, '그림 자판기');
  el('div', 'mono', { fontSize: '26px', fontWeight: '800', textAlign: 'center', color: '#555', marginTop: '14px' }, pot, 'f1(x, y) · f2(x, y)');
  const gw = grow(640, 330, 460, 77, { color: '#FFD700', bg: '#191970', alpha: .35 });
  const fc = box(1150, 330, 450, 250, 'card dark', { padding: '22px 26px' });
  el('div', 'mono', { fontSize: '19px', lineHeight: '1.6', color: '#EDEDED', wordBreak: 'break-all' }, fc, 'f1 = random.uniform(-1,1)*x**2<br>&nbsp;&nbsp;&nbsp;&nbsp; - math.sin(y**2) + abs(y-x)<br>f2 = random.uniform(-1,1)*y**3<br>&nbsp;&nbsp;&nbsp;&nbsp; - math.cos(x**2) + 2*x');
  const cn = big(1160, 600, '0', 64); const cl = label(1160, 690, '개의 점 자리 계산', 28);
  const sa = art(1150, 330, 210, 210, 'seed_a.jpg', '1004', { bg: '#fff', fs: 20, bh: 40 }), sb = art(1390, 330, 210, 210, 'seed_b.jpg', '1004 다시', { bg: '#fff', fs: 20, bh: 40 });
  const sc = art(1390, 620, 210, 210, 'seed_c.jpg', '1005', { bg: '#fff', fs: 20, bh: 40 });
  const eq = label(1180, 640, '= 같음', 44, null, { color: C.green }), ne = label(1180, 720, '≠ 다름', 44, null, { color: C.red });
  const ps = [pill('2021년 공개', true, 140, 880, 250, 54), pill('MIT · 무료', true, 410, 880, 230, 54), pill('최신 1.6 (2025-07)', true, 660, 880, 340, 54)];
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const fall = P(t, c[0] + .3, c[0] + 1.3); tf(seed, 0, eIO(fall) * 250, 1 - fall * .3, fall * 20, t < c[0] + .2 ? 0 : (fall < 1 ? 1 : 1 - P(t, c[0] + 1.3, c[0] + 1.6)));
    upIn(pot, t, c[0] + .1); upIn(gw.el, t, c[0] + 1.4); gw.draw(eIO(P(t, c[0] + 1.6, c[1] + 2.5)));
    const ff = 1 - P(t, c[2] - .4, c[2]);
    fc.style.opacity = fadeIn(t, c[1]) * ff; cn.style.opacity = fadeIn(t, c[1] + .3) * ff; cl.style.opacity = fadeIn(t, c[1] + .5) * ff;
    count(cn, t, c[1] + .4, NPT, 2.0);
    dropIn(sa.b, t, c[2] + .1, -400); dropIn(sb.b, t, c[2] + .9, -400); eq.style.opacity = fadeIn(t, c[2] + 1.6);
    dropIn(sc.b, t, c[2] + 2.6, -400); ne.style.opacity = fadeIn(t, c[2] + 3.2);
    ps.forEach((p, i) => pillRender(p, t, c[3] + .3 + i * .8, true));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 1.7, a: 'nod' }, { at: c[3] + 1.5, a: 'happy' }]);
  };
};
// ---- 02 설치 (Windows): 명령 창 타이핑 → 함께 설치되는 프로그램 12개 잔물결 → 예제 파일 카드 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['준비물은'], ['*파이썬*', '하나']], [['명령', '*한 줄*로'], ['설치']], [['함께', '설치'], ['*' + INS.deps + '개*', '· 약', INS.size_mb + 'MB']], [['예제', '파일'], ['*수학그림.py*']]]);
  const tm = term(110, 330, 860, 400, { fs: 26 });
  const py = box(1010, 330, 590, 180, 'card', { padding: '24px 30px', display: 'flex', alignItems: 'center', gap: '24px' });
  el('div', null, {}, py, iconTile('file', 100)); el('div', null, { fontSize: '30px', fontWeight: '900', lineHeight: '1.4' }, py, 'python.org 또는<br><span class="mono" style="font-size:26px">winget install Python.Python.3.13</span>');
  const deps = INS.deps_list.split(', ').map(s => s.split(' ')[0]);
  const dc = deps.map((s, i) => chipAt(s, 1010 + (i % 3) * 205, 540 + Math.floor(i / 3) * 66, { fontSize: '20px', padding: '6px 14px' }));
  const mb = stamp('약 ' + INS.size_mb + 'MB', 1250, 820, 50);
  const note = pill('화면은 리눅스 실행 결과 · Windows 실행 확인 전', false, 110, 760, 860, 56); note.style.background = '#fff'; note.style.color = '#444';
  const ex = box(110, 330, 860, 400, 'card', { padding: '34px 40px', background: '#FFF6CC' });
  el('div', null, { fontSize: '40px', fontWeight: '900' }, ex, '📄 수학그림.py (예제 파일)');
  el('div', 'mono', { fontSize: '28px', lineHeight: '1.8', marginTop: '20px' }, ex, 'py 수학그림.py 1018<br>py 수학그림.py 1018 --색 금빛<br>py 수학그림.py 2026 --크기 휴대폰');
  el('div', null, { fontSize: '26px', fontWeight: '800', color: '#555', marginTop: '16px' }, ex, '저희 GitHub 저장소 · demo/tools_win/');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(py, t, c[0] + .2);
    const tf1 = 1 - P(t, c[3] - .3, c[3]); tm.el.style.opacity = (t > c[1] - .3 ? 1 : 0) * tf1; slideIn(tm.el, t, c[1] - .3, -300, tf1);
    tm.render(t, [{ at: c[1] + .2, text: 'py --version', dur: .6 }, { at: c[1] + 1.0, kind: 'out', text: 'Python 3.13.…' }, { at: c[1] + 1.6, text: 'py -m pip install samila', dur: 1.0 }, { at: c[1] + 3.0, kind: 'out', text: 'Successfully installed … samila-1.6 …' }]);
    py.style.opacity = t < c[2] - .2 ? py.style.opacity : 1 - P(t, c[2] - .2, c[2] + .2);
    dc.forEach((d, i) => chipIn(d, t, c[2] + .2 + i * .15)); mb.render(t, c[2] + 2.6); pillRender(note, t, c[2] + 4.0, false);
    dropIn(ex, t, c[3] + .1, -500, -2);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 3.0, a: 'nod' }, { at: c[2] + 2.6 - .35, a: 'stamp' }, { at: c[3] + 1.0, a: 'point', dir: 'left' }]);
  };
};
// ---- 03 시연 ① 명령 한 줄: 명령 창 → 평균 7.3초 카운트 → 무작위 수식 그림 20장 격자, 5% 아래 9장 회색 ✗ → 최고 20.1% 손글씨 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['명령', '*한 줄*로'], ['그냥', '그리기']], [['수식도', '*무작위*'], ['평균', f1(RS.avg_sec) + '초']], [['20장', '중', '*' + RS.under5 + '장*'], ['화면 5%도', '못 채움']], [['가장', '많이', '채워도'], ['*' + Math.max(...RS.cover).toFixed(1) + '%*']]]);
  const tm = term(110, 330, 560, 330, { fs: 22 });
  const avg = big(130, 700, '0초', 90); const al = label(130, 820, '한 장 평균 (20장)', 28);
  const gl = gallery(720, 340, 7, 110, N20('rnd'), RS.cover, { th: 5, fs: 18, gap: 12 });
  const st = stamp(RS.under5 + ' / 20', 1380, 820, 58);
  const hn = hand('최고 ' + Math.max(...RS.cover).toFixed(1) + '%', 160, 880, 44);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1);
    tm.render(t, [{ at: c[0] + .5, text: 'samila --save-image 그림.png', dur: 1.2 }, { at: c[1] + .2, kind: 'out', text: '그림.png (2000×2000)' }]);
    avg.style.opacity = fadeIn(t, c[1] + .2); al.style.opacity = fadeIn(t, c[1] + .4); count(avg, t, c[1] + .3, RS.avg_sec, 1.6, v => f1(v) + '초');
    gl.render(t, c[1] + .8, c[2] + .4); st.render(t, c[2] + 1.6);
    hn.render(t, c[3] + .3, .7);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.4, a: 'look' }, { at: c[2] + .6, a: 'oops' }, { at: c[3] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 04 시연 ② 같은 시드: 1004 두 장 = 같음 → 1005 다름 → 명령에 시드 두 개 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['시드', '1004', '두 번'], ['→', '*똑같음*']], [['그림', '시드만'], ['*1005*', '→', '다름']], [['명령어는'], ['*시드 두 개*', '함께']]]);
  const A = art(110, 330, 400, 400, 'seed_a.jpg', '시드 1004 · 첫 번째 (가운데 확대)', { bg: '#fff' }), B = art(560, 330, 400, 400, 'seed_b.jpg', '시드 1004 · 두 번째 (가운데 확대)', { bg: '#fff' });
  const Cc = art(1100, 330, 400, 400, 'seed_c.jpg', '그림 시드만 1005 (가운데 확대)', { bg: '#fff', barBg: '#FBE4D6' });
  const p1 = pill('✓ 파일 내용까지 같음 (' + RES.seed_a.md5.slice(0, 6) + '…)', true, 110, 800, 850, 56), p2 = pill('✗ 다른 그림', false, 1100, 800, 446, 56);
  const tm = term(110, 330, 1490, 300, { fs: 30 });
  const k1 = chipAt('수식 시드', 560, 680, { fontSize: '30px', background: C.yellow }), k2 = chipAt('그림 시드', 1000, 680, { fontSize: '30px', background: '#E2F3EA' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const f = 1 - P(t, c[2] - .3, c[2] + .1);
    dropIn(A.b, t, c[0] + .2, -500, -3, f); dropIn(B.b, t, c[0] + 1.4, -500, 3, f); pillRender(p1, t, c[0] + 2.4, true); p1.style.opacity *= f;
    dropIn(Cc.b, t, c[1] + .2, -500, 4, f); pillRender(p2, t, c[1] + 1.2, false); p2.style.opacity *= f;
    tm.el.style.opacity = P(t, c[2], c[2] + .3);
    tm.render(t, [{ at: c[2] + .3, text: 'samila --function-seed 1004 --seed 1004 --save-image 그림.png', dur: 1.6 }]);
    chipIn(k1, t, c[2] + 2.2); chipIn(k2, t, c[2] + 3.0);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 2.4, a: 'nod' }, { at: c[1] + 1.2, a: 'look' }, { at: c[2] + 2.4, a: 'point', dir: 'left' }]);
  };
};
// ---- 05 시연 ③ 예제 파일: 명령 → 1018 그림이 완성됨 + 4초 도장 → 시드 1~20 격자(모두 20% 넘음) → 설정 파일로 다시 = 같음 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['예제', '파일에'], ['시드', '*1018*']], [['원', '모양', '밤하늘'], ['약', '*' + f1(EX) + '초*']], [['시드', '1~20'], ['*20장 모두*', '20%', '넘게']], [['설정', '파일로'], ['다시', '→', '*같은 그림*']]]);
  const tm = term(110, 330, 700, 230, { fs: 24 });
  const gw = grow(860, 330, 520, 1018);
  const st = stamp(f1(EX) + '초', 1250, 780, 60);
  const gl = gallery(110, 340, 7, 110, N20('ex'), XS.cover, { th: 5, fs: 18, gap: 12, bg: '#000' });
  const ok = pill('✓ 20 / 20 · ' + XS.min.toFixed(1) + '~' + XS.max.toFixed(1) + '%', true, 110, 830, 560, 60);
  const js = box(110, 330, 560, 330, 'card dark', { padding: '24px 28px' });
  el('div', 'mono', { fontSize: '22px', lineHeight: '1.55', color: '#EDEDED', whiteSpace: 'pre' }, js, '수학그림_1018_….json\n{\n  "f1": "random.uniform(-1,1)*…",\n  "f2": "random.uniform(-1,1)*…",\n  "generate": { "seed": 1018, … },\n  "plot": { "projection": "polar", … }\n}');
  const A = art(1140, 330, 400, 400, 'ex_1018.jpg', '…_다시.png');
  const arr = pen(arrowPath(700, 500, 1110, 520, -60)); const p = pill('✓ 처음 그림과 파일 내용까지 같음', true, 110, 700, 560, 56);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const f1o = 1 - P(t, c[2] - .3, c[2] + .1);
    upIn(tm.el, t, c[0] + .1, 300, f1o); tm.render(t, [{ at: c[0] + .5, text: 'py 수학그림.py 1018', dur: .9 }, { at: c[1] + .2, kind: 'out', text: '시드 1018 → 수학그림_1018_밤하늘_원_정사각.png' }, { at: c[1] + .6, kind: 'out', text: '(' + f1(EX) + '초)' }]);
    upIn(gw.el, t, c[0] + 1.2, 300, f1o); gw.draw(eIO(P(t, c[1] - .3, c[1] + 2.4))); st.render(t, c[1] + 2.8, c[2] - .2);
    const f2o = 1 - P(t, c[3] - .3, c[3] + .1);
    gl.render(t, c[2] + .2); gl.items.forEach(k => { k.b.style.opacity = (k.b.style.opacity || 1) * f2o; k.lab.style.opacity *= f2o; });
    pillRender(ok, t, c[2] + 2.2, true); ok.style.opacity *= f2o;
    upIn(js, t, c[3] + .1); arr.set(P(t, c[3] + 1.0, c[3] + 1.6)); dropIn(A.b, t, c[3] + 1.5, -400, 3); pillRender(p, t, c[3] + 2.6, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.8 - .35, a: 'stamp' }, { at: c[2] + 2.3, a: 'nod' }, { at: c[3] + 2.7, a: 'happy' }]);
  };
};
// ---- 06 시연 ④ 색·크기: 금빛·노을(휴대폰)·연필(바탕화면) 카드가 차례로 → 크기 알약 → 결과 파일 이름 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['색', '바꾸기'], ['금빛·*노을*·연필']], [['휴대폰', '배경'], ['*1080×1920*']], [['바탕화면'], ['*1920×1080*']], [['결과', '이름에'], ['*번호·색*', '붙음']]]);
  const G = art(110, 330, 380, 380, 'ex_77.jpg', '--색 금빛 · 시드 77');
  const N = art(530, 330, 300, 533, 'ex_2026_phone.jpg', '--색 노을 --크기 휴대폰', { fs: 18 });
  const W = art(870, 330, 730, 411, 'ex_wall.jpg', '--색 연필 --모양 네모 --크기 바탕화면', { bg: '#fff', fs: 20 });
  const pN = pill('1080×1920', true, 530, 880, 300, 54), pW = pill('1920×1080', true, 870, 800, 300, 54);
  const fn = box(110, 800, 1490, 110, 'card', { padding: '14px 26px' });
  el('div', 'mono', { fontSize: '22px', lineHeight: '1.6', whiteSpace: 'pre' }, fn, '수학그림_1018_밤하늘_원_정사각.png\n수학그림_1018_밤하늘_원_정사각(2).png  ← 같은 이름이 있으면 (2)를 붙임 · 덮어쓰지 않음');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(G.b, t, c[0] + .5, -500, -3); dropIn(N.b, t, c[0] + 1.4, -500, 2); dropIn(W.b, t, c[0] + 2.3, -500, -2);
    const hi = (a, on) => { a.b.style.outline = on ? '8px solid #FFD84D' : 'none'; };
    hi(N, t > c[1] && t < c[2]); hi(W, t > c[2] && t < c[3]);
    pillRender(pN, t, c[1] + .6, true); pillRender(pW, t, c[2] + .6, true);
    if (t > c[3]) { const d = 1 - P(t, c[3], c[3] + .3) * .8; [G.b, N.b, W.b, pN, pW].forEach(e => { e.style.opacity = Math.min(Number(e.style.opacity || 1), d); }); }
    upIn(fn, t, c[3] + .2);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'point', dir: 'left' }, { at: c[2] + .8, a: 'nod' }, { at: c[3] + 1.0, a: 'happy' }]);
  };
};
// ---- 07 시연 ⑤ 막힌 점: 옵션 3줄 — 빈 그림(빨간 펜) · 오류 문장 · 크기 무시 → 예제 파일 알약 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['--function1'], ['→', '*빈 그림*']], [['--load-config'], ['→', '*오류*']], [['--size'], ['→', '*무시됨*']]]);
  const row = (y, cmd) => { const b = box(110, y, 980, 150, 'card', { padding: '16px 26px' }); el('div', 'mono', { fontSize: '24px', fontWeight: '800', lineHeight: '1.5', wordBreak: 'break-all' }, b, cmd); return b; };
  const r1 = row(330, 'samila --function1 "random.uniform(-1,1)*x**2-…"<br>&nbsp;&nbsp;--function2 "…" --seed 1018');
  const r2 = row(510, 'samila --load-config 공식예시.json --seed 1018<br><span style="color:#E5482D">[ERROR] Provided config file is not supported.</span>');
  const r3 = row(690, 'samila --seed 1 --size 19,10 --save-image 그림.png<br><span style="color:#555">→ 그림 크기 2000×2000 그대로</span>');
  const A = art(1130, 330, 300, 300, 'cli_func.jpg', '결과 · 채운 비율 ' + RES.cli_func.cover + '%', { bg: '#fff', fs: 18 });
  const pc = pen(ellipsePath(1280, 520, 190, 180));
  const x1 = pill('✗ 빈 그림 (점 0%)', false, 1130, 380, 340, 56), x2 = pill('✗ 그림 없음 · 끝 코드 0', false, 1130, 560, 420, 56), x3 = pill('✗ 크기 그대로', false, 1130, 740, 300, 56);
  const ok = pill('✓ 예제 파일은 파이썬 기능을 직접 부름', true, 110, 870, 980, 56);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    slideIn(r1, t, c[0] + .2); dropIn(A.b, t, c[0] + 1.6, -400, 3); pc.set(P(t, c[0] + 2.6, c[0] + 3.3));
    const fa = 1 - P(t, c[1] - .3, c[1]); A.b.style.opacity *= fa; pc.set(P(t, c[0] + 2.6, c[0] + 3.3) * (fa > 0 ? 1 : 0)); if (fa < 1) pc.el.style.opacity = fa;
    pillRender(x1, t, c[1] + .1, false); slideIn(r2, t, c[1] + .1); pillRender(x2, t, c[1] + 1.4, false);
    slideIn(r3, t, c[2] + .1); pillRender(x3, t, c[2] + 1.4, false); pillRender(ok, t, c[2] + 4.2, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 2.4, a: 'oops' }, { at: c[1] + 1.4, a: 'oops' }, { at: c[2] + 4.3, a: 'nod' }]);
  };
};
// ---- 08 자주 쓰는 옵션: 옵션 표가 줄마다 + 원 모양 그림 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['자주', '쓰는'], ['*옵션*']], [['같은', '그림', '다시'], ['*시드 두 개*']], [['*polar*'], ['→', '원', '모양']], [['점 색·바탕색'], ['*--color*']]]);
  const R = [['--function-seed 숫자 · --seed 숫자', '수식 시드 · 그림 시드 (둘 다 적으면 같은 그림)'], ['--projection polar', '원 모양 (기본은 네모)'], ['--color 색 · --bgcolor 색', '점 색 · 바탕색 (white, black, gold …)']];
  const cd = box(110, 330, 1000, 560, 'card', { padding: '28px 34px' });
  const rows = R.map((r, i) => { const d = el('div', null, { padding: '22px 0', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    el('div', 'mono', { fontSize: '28px', fontWeight: '900', color: C.orange }, d, M.esc(r[0])); el('div', null, { fontSize: '28px', fontWeight: '800', marginTop: '8px' }, d, M.esc(r[1])); return d; });
  const A = art(1160, 330, 430, 430, 'cli_night.jpg', '--projection polar --color white --bgcolor black', { fs: 15 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(cd, t, c[0] + .2); rows.forEach((r, i) => { r.style.opacity = fadeIn(t, c[i + 1]); r.style.background = t > c[i + 1] && (i === 2 || t < c[i + 2]) ? '#FFF6CC' : 'transparent'; });
    dropIn(A.b, t, c[2] + .6, -400, 3);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'point', dir: 'left' }, { at: c[2] + 1.2, a: 'nod' }, { at: c[3] + 1.0, a: 'happy' }]);
  };
};
// ---- 09 쓸 곳: 아이콘 카드 3장 + 실제 그림 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['휴대폰·컴퓨터'], ['*바탕화면*']], [['블로그·발표', '자료'], ['*표지*', '그림']], [['기념일', '숫자로'], ['*하나뿐인 그림*']]]);
  const T = [['image', '바탕화면', '휴대폰 1080×1920', '컴퓨터 1920×1080', 'ex_2026_phone.jpg'], ['file', '표지 그림', '블로그 글 · 발표 자료', '맨 앞 장', 'ex_77.jpg'], ['person', '기념일 선물', '생일 0521 → 시드 521', '같은 번호면 다시 만들 수 있음', 'ex_1018.jpg']];
  const cards = T.map((k, i) => { const b = box(110 + i * 505, 340, 470, 560, 'card', { padding: '30px 32px' });
    el('div', null, {}, b, iconTile(k[0], 96)); el('div', null, { fontSize: '36px', fontWeight: '900', marginTop: '20px' }, b, k[1]);
    el('div', null, { fontSize: '25px', fontWeight: '800', marginTop: '12px', color: '#444', lineHeight: '1.5' }, b, k[2] + '<br>' + k[3]);
    const im = el('img', null, { position: 'absolute', left: '32px', bottom: '28px', width: '200px', height: '200px', objectFit: 'cover', borderRadius: '12px', border: '3px solid #141414' }, b); im.src = IMG(k[4]); return b; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => { upIn(b, t, c[i] + .1); b.style.background = (t >= c[i] && (i === 2 || t < c[i + 1])) ? '#FFF6CC' : '#fff'; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'nod' }, { at: c[2] + .6, a: 'happy' }]);
  };
};
// ---- 10 아쉬운 점: 카드 3장 + 빨간 펜 동그라미(①) + 손글씨 ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['아쉬운', '점도'], ['*짚어 봄*']], [['무작위', '수식'], ['→', '*빈 그림*', '자주']], [['명령어', '옵션'], ['*일부 작동 안 함*']], [['어떤', '그림일지'], ['*미리 모름*']]]);
  const T = [['①', '무작위 수식 → 빈 그림', '20장 중 ' + RS.under5 + '장이 화면 5% 미만'], ['②', '명령어 옵션 일부 작동 안 함', '--function1 · --load-config · --size'], ['③', '어떤 그림일지 미리 모름', '여러 번호를 넣어 보고 고르기']];
  const cards = T.map((k, i) => { const b = box(110, 330 + i * 190, 1060, 165, 'card', { padding: '22px 30px', display: 'flex', alignItems: 'center', gap: '28px' });
    el('div', null, { fontSize: '60px', fontWeight: '900', color: C.red }, b, k[0]); const d = el('div', null, {}, b);
    el('div', null, { fontSize: '36px', fontWeight: '900' }, d, M.esc(k[1])); el('div', null, { fontSize: '26px', fontWeight: '800', color: '#555', marginTop: '6px' }, d, M.esc(k[2])); return b; });
  const gl = gallery(1220, 330, 2, 170, ['rnd01.jpg', 'rnd17.jpg', 'rnd16.jpg', 'rnd03.jpg'], [RS.cover[0], RS.cover[16], RS.cover[15], RS.cover[2]], { th: 5, fs: 20 });
  const pc = pen(ellipsePath(640, 412, 560, 100)); const hn = hand('번호 여러 개로', 1230, 820, 40);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => slideIn(b, t, c[i + 1] + .1));
    gl.render(t, c[1] + .6, c[1] + 1.6); pc.set(P(t, c[1] + 2.4, c[1] + 3.1)); hn.render(t, c[3] + .6, .7);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.3, a: 'pen' }, { at: c[2] + .8, a: 'oops' }, { at: c[3] + 1.0, a: 'look' }]);
  };
};
// ---- 정리: ✓ 3줄 + 그림 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['samila', '='], ['*수학 그림 자판기*']], [['같은', '시드'], ['*같은 그림*', '· 약 ' + f1(EX) + '초']], [['명령어보다'], ['*예제 파일*']]]);
  const L = ['samila = 시드 번호로 그림을 뽑는 수학 그림 자판기', `같은 번호 → 같은 그림 · 예제 파일 한 장 약 ${f1(EX)}초`, '명령어 옵션 일부 작동 안 함 → 예제 파일 수학그림.py'];
  const cd = box(110, 340, 1060, 540, 'card', { padding: '40px 44px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '26px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '72px', height: '72px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '54px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: '29px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b }; });
  const A = art(1210, 400, 380, 380, 'ex_77.jpg', '수학그림_77_금빛_원_정사각.png', { fs: 16 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .2, 400); upIn(A.b, t, c[2] + .2);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? '✓' : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'samila · 시드 번호로 그림을 뽑는 수학 그림 자판기', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
SCENES.s_hook = S => {
  const c0 = S.cue(0);
  const cap = caption(c0 - .1, null, S.V ? [['숫자', '*하나*로'], ['그림을?']] : [['숫자', '*하나*로'], ['그림을', '그린다면?']]);
  const n = big(S.V ? 90 : 110, S.V ? 560 : 360, '1018', S.V ? 220 : 200);
  const q = box(S.V ? 190 : 900, S.V ? 900 : 330, S.V ? 700 : 600, S.V ? 520 : 560, 'card', { background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }); el('div', null, { fontSize: '220px', fontWeight: '900', color: C.yellow }, q, '?');
  const ar = label(S.V ? 470 : 640, S.V ? 800 : 520, '↓', 90, null, { color: C.orange, transform: S.V ? 'none' : 'rotate(-90deg)' });
  const nb = NBX(S);
  return t => {
    cap.render(t); n.style.opacity = fadeIn(t, c0 + .2); count(n, t, c0 + .2, 1018, 1.5, v => String(Math.round(v)));
    ar.style.opacity = fadeIn(t, c0 + 1.8); dropIn(q, t, c0 + 2.2, -400, 3);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.3, a: 'look' }, { at: c0 + 3.0, a: 'point', dir: S.V ? 'left' : 'left' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['*samila*'], ['시드로 그림']] : [['*samila*', '='], ['시드', '번호로', '그림']]), caption(c1 - .1, null, S.V ? [['점 약 40만 개'], ['*' + f1(EX) + '초*', '만에']] : [['점', '약', '40만', '개'], ['*' + f1(EX) + '초*', '만에']])];
  const sz = S.V ? 860 : 560;
  const gw = grow(S.V ? 110 : 110, S.V ? 520 : 330, sz, 1018);
  const tm = term(S.V ? 110 : 740, S.V ? 1410 : 330, S.V ? 860 : 860, 150, { fs: 26 });
  const cn = big(S.V ? 130 : 760, S.V ? 1420 : 540, '0', S.V ? 80 : 90); cn.style.opacity = 0;
  const st = stamp(f1(EX) + '초', S.V ? 680 : 1220, S.V ? 1250 : 700, 68);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    upIn(gw.el, t, c0 + .2); const k = eIO(P(t, c1 - .4, c1 + 2.6)); gw.draw(k);
    const tf0 = S.V ? 1 - P(t, c1 - .5, c1 - .2) : 1; tm.el.style.opacity = P(t, c0 + .4, c0 + .7) * tf0; tm.render(t, [{ at: c0 + .8, text: 'py 수학그림.py 1018', dur: .9 }]);
    cn.style.opacity = fadeIn(t, c1 - .3); cn.textContent = Math.round(NPT * k).toLocaleString('en-US') + '개';
    st.render(t, c1 + 2.9);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c1 + .4, a: 'point', dir: 'left' }, { at: c1 + 2.9 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['같은', '번호'], ['→', '*같은 그림*']] : [['같은', '번호', '→'], ['*점 하나까지*', '같음']]), caption(c1 - .1, null, S.V ? [['*휴대폰*', '배경도'], ['1080×1920']] : [['*휴대폰*', '배경'], ['1080×1920']])];
  const w = S.V ? 440 : 440;
  const A = art(S.V ? 70 : 110, S.V ? 520 : 330, w, w, 'ex_1018.jpg', '1018 · 첫 번째'), B = art(S.V ? 570 : 590, S.V ? 520 : 330, w, w, 'ex_1018.jpg', '1018 · 다시');
  const p = pill('✓ 파일 내용까지 같음', true, S.V ? 70 : 110, S.V ? 1060 : 860, S.V ? 940 : 920, 60);
  const N = art(S.V ? 300 : 1110, S.V ? 1140 : 330, S.V ? 220 : 300, S.V ? 391 : 533, 'ex_2026_phone.jpg', '휴대폰', { fs: 18 });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(A.b, t, c0 + .2, -500, -3); dropIn(B.b, t, c0 + 1.2, -500, 3); pillRender(p, t, c0 + 2.2, true);
    if (S.V) { const f = 1 - P(t, c1 - .3, c1); p.style.opacity *= f; }
    dropIn(N.b, t, c1 + .2, -500, 2);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 2.3, a: 'nod' }, { at: c1 + .8, a: 'happy' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0);
  const cap = caption(c0 - .1, null, S.V ? [['무작위', '수식은'], ['*' + RS.under5 + '/20*', '빈', '그림']] : [['무작위', '수식은'], ['20장', '중', '*' + RS.under5 + '장*', '거의', '빈', '그림']]);
  const gl = S.V ? gallery(70, 520, 5, 170, N20('rnd'), RS.cover, { th: 5, fs: 22, gap: 22 }) : gallery(110, 340, 10, 130, N20('rnd'), RS.cover, { th: 5, fs: 20, gap: 14 });
  const st = stamp(RS.under5 + ' / 20', S.V ? 640 : 1300, S.V ? 1440 : 760, 66);
  const nb = NBX(S);
  return t => {
    cap.render(t); gl.render(t, c0 + .2, c0 + 2.0); st.render(t, c0 + 3.0);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 2.2, a: 'oops' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0);
  const cap = caption(c0 - .1, null, S.V ? [['설치는'], ['*명령 한 줄*']] : [['설치는', '*명령 한 줄*']]);
  const tm = term(S.V ? 70 : 110, S.V ? 520 : 330, S.V ? 940 : 1000, 220, { fs: S.V ? 30 : 32 });
  const rc = box(S.V ? 70 : 110, S.V ? 800 : 600, 560, 220, 'card', { padding: '26px 34px' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(34, 80, 64, 2, 5, rc);
  const half = el('div', null, { position: 'absolute', left: (34 + 2 * 76) + 'px', top: '80px', width: '32px', height: '64px', overflow: 'hidden', opacity: 0 }, rc, '<svg width="64" height="64" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#FFC531" stroke="#141414" stroke-width="1.6"/></svg>');
  const A = art(S.V ? 680 : 760, S.V ? 800 : 600, 330, 330, 'ex_77.jpg', '시드 77 · 금빛', { fs: 18 });
  const nb = NBX(S);
  return t => {
    cap.render(t); upIn(tm.el, t, c0 + .1); tm.render(t, [{ at: c0 + .4, text: 'py -m pip install samila', dur: 1.0 }, { at: c0 + 1.6, kind: 'out', text: 'Successfully installed … samila-1.6' }]);
    upIn(rc, t, c0 + 1.8); if (sr.render) sr.render(t, c0 + 2.2); half.style.opacity = P(t, c0 + 3.6, c0 + 3.9);
    dropIn(A.b, t, c0 + 2.6, -400, 3);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 1.7, a: 'nod' }, { at: c0 + 3.9, a: 'wave' }]);
  };
};
