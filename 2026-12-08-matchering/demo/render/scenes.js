// matchering (2026-12-08 픽, 2026-12-08 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES(= demo/results.json 시연 측정값)·WAVE(소리 최고점)·SPEC(높낮이 28칸)·DOTS(좌우 퍼짐 점)만 씀
//   WAVE·SPEC·DOTS 는 가상 자료와 matchering 이 실제로 만든 결과 소리 파일(demo/work/out/)에서 mkdata.py 가 잰 값
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '노래 맞춤 재단사' — 견본 옷(참고곡)의 치수(크기·색깔·품)를 재서 내 옷(내 노래)을 같은 치수로 고침
// 이 편에서 새로 만든 연출: 크기 자(meter — LUFS 눈금 위로 바늘이 미끄러짐) · 높낮이 막대 + 참고곡 점선(specCard — 막대가 점선 모양을 따라감)
//   · 좌우 퍼짐 점(dotsCard — 가운데로 몰린 소리는 세로 줄, 넓은 소리는 옆으로 퍼짐) · 소리 모양 카드(waveCard — 0dB 선 위 넘친 곳 빨강)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-08 클라우드 시연 결과(운영자 직접 검증 아님) · 노래·참고곡은 모두 시연용 가상 자료',
  '원본 녹음은 따로 보관하고, 결과는 귀로 직접 들어 확인 · 참고곡은 저작권을 지켜 개인 작업에만'];
const f1 = v => Number(v).toFixed(1), f2 = v => Number(v).toFixed(2);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + f1(Math.abs(v));
const FI = RES.files, MA = RES.match, MS = MA['신나는'], MC = MA['잔잔한'];
const T0 = FI['가상내노래.wav'], RS = FI['가상참고곡_신나는.wav'], RC = FI['가상참고곡_잔잔한.wav'], NL = RES.nolimiter, TEN = RES.ten_min;
const SCENES = {};

// ---------- 공통 도우미 ----------
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const upIn = (e, t, a, dy = 300, o = 1) => { const k = popIn(t, a, .5); tf(e, 0, (1 - k) * dy, 1, 0, k > 0 ? o : 0); return k; };
const slideIn = (e, t, a, dx = -300, o = 1) => { const k = popIn(t, a, .5); tf(e, (1 - k) * dx, 0, 1, 0, k > 0 ? Math.min(1, k * 2) * o : 0); return k; };
const chipAt = (s, x, y, css = {}, par) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), par || null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const big = (x, y, s, size = 100, par, col = C.orange) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', color: col, textShadow: '5px 5px 0 #141414', whiteSpace: 'nowrap' }, par || null, s);
const label = (x, y, s, size = 30, par, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, css), par || null, s);
const GREY = '#C9C0AE', TEAL = '#1E8FB8', PURPLE = '#8A4FD8', REFC = '#FF5A1F', CALM = '#3E9E64';
const STEP = .2;   // WAVE 한 칸 = 0.2초, 99 = 최고점 1.0 (0dB)

// 소리 모양 카드: 위 이름 띠 + 소리 최고점 막대(위아래 대칭, 0dB 선 = 카드 높이). 99 넘는 곳(넘침)은 빨강
// draw(t, { reveal: 0~1, k: 0~1 (from 배열 → arr 로 바뀌는 정도), from: 배열 })
function waveCard(x, y, w, h, arr, name, o = {}) {
  const bh = o.bh ?? 50, b = box(x, y, w, h + bh, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }, o.par);
  if (bh) {
    const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: bh + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: o.band || '#E3EDF8', fontSize: (o.fs || 25) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b);
    if (o.badge) el('span', null, { background: o.badgeCol || C.ink, color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (o.fs || 25) - 4 + 'px' }, bar, o.badge);
    el('span', null, {}, bar, M.esc(name));
    if (o.right) el('span', null, { marginLeft: 'auto', color: '#555' }, bar, o.right);
  }
  const cv = el('canvas', null, { position: 'absolute', left: '0', top: bh + 'px' }, b); cv.width = w - 8; cv.height = h - 8; const g = cv.getContext('2d');
  const sc = o.over ? 140 : 99;
  return { b, draw(t, d = {}) {
    const W2 = w - 8, H2 = h - 8, mid = H2 / 2, half = mid - 8; g.clearRect(0, 0, W2, H2);
    const lim = half * 99 / sc;
    g.setLineDash([10, 8]); g.strokeStyle = '#d8d0c0'; g.lineWidth = 2; [mid - lim, mid + lim].forEach(Y => { g.beginPath(); g.moveTo(10, Y); g.lineTo(W2 - 10, Y); g.stroke(); }); g.setLineDash([]);
    const rv = d.reveal ?? 1, n = Math.floor(arr.length * rv), cw = (W2 - 20) / arr.length, k = d.k ?? 1;
    for (let i = 0; i < n; i++) {
      const v = d.from ? lerp(d.from[i], arr[i], k) : arr[i], hv = Math.min(v, sc) / sc * half;
      g.fillStyle = o.col || TEAL; g.fillRect(10 + i * cw, mid - Math.min(hv, lim), Math.max(1.5, cw * .72), Math.min(hv, lim) * 2);
      if (v > 99) { g.fillStyle = C.red; g.fillRect(10 + i * cw, mid - hv, Math.max(1.5, cw * .72), hv - lim); g.fillRect(10 + i * cw, mid + lim, Math.max(1.5, cw * .72), hv - lim); }
    }
  } };
}
// 크기 자: LUFS 눈금(-30 ~ 0) 가로 자 + 바늘(이름표) 여러 개. needle(이름, 색, 위/아래).set(값, 보임)
function meter(x, y, w, o = {}) {
  const lo = o.lo ?? -30, hi = o.hi ?? 0, H = o.h || 250, b = box(x, y, w, H, 'card', { padding: '0', overflow: 'visible' }, o.par);
  label(26, 14, o.title || '소리 크기 (LUFS · 0에 가까울수록 큼)', 24, b, { color: '#555' });
  const L = 70, R = 70, tw = w - L - R, X = v => L + (v - lo) / (hi - lo) * tw, ty = 128;
  el('div', null, { position: 'absolute', left: L + 'px', width: tw + 'px', top: (ty - 9) + 'px', height: '18px', borderRadius: '9px', border: '3px solid #141414', background: 'linear-gradient(90deg,#E3EDF8,#FFE9A8 70%,#FBC9B8)' }, b);
  for (let v = lo; v <= hi; v += 5) { el('div', null, { position: 'absolute', left: (X(v) - 1) + 'px', top: (ty + 12) + 'px', width: '3px', height: '12px', background: '#141414' }, b); label(X(v) - (v ? 20 : 7), ty + 22, String(v), 20, b, { color: '#888', fontWeight: '800' }); }
  return { b, X: v => x + 4 + X(v), needle(name, col, up = true) {
    const n = el('div', null, { position: 'absolute', left: '0', top: (up ? ty - 74 : ty + 10) + 'px', width: '0', height: '0' }, b);
    const tag = el('div', null, { position: 'absolute', left: '-95px', width: '190px', textAlign: 'center', top: up ? '0' : '46px', background: col, color: '#fff', border: '3px solid #141414', borderRadius: '10px', fontSize: '23px', fontWeight: '900', padding: '1px 0', whiteSpace: 'nowrap' }, n, '');
    el('div', null, { position: 'absolute', left: '-12px', top: up ? '40px' : '0px', width: '0', height: '0', borderLeft: '12px solid transparent', borderRight: '12px solid transparent', [up ? 'borderTop' : 'borderBottom']: '24px solid #141414' }, n);
    return { set(v, vis = 1) { n.style.left = X(Math.max(lo, Math.min(hi, v))) + 'px'; n.style.opacity = vis; tag.textContent = name + ' ' + f1(v); } };
  } };
}
// 높낮이 막대 + 참고곡 점선: 낮은 소리(왼쪽) → 높은 소리(오른쪽) 28칸 (각 파일 평균 = 0으로 맞춘 모양)
// draw(t, { from, to, k, reveal, ref(점선 배열), refK(점선 보임) })
function specCard(x, y, w, h, edges, o = {}) {
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  const cv = el('canvas', null, { position: 'absolute', left: '0', top: '0' }, b); cv.width = w - 8; cv.height = h - 8; const g = cv.getContext('2d');
  const W2 = w - 8, H2 = h - 8, Bm = o.small ? 14 : 50, Tp = 16, n = edges.length - 1, bw = (W2 - 40) / n;
  const Y = v => H2 - Bm - Math.max(0, (v + 45) / 72) * (H2 - Bm - Tp);
  return { b, draw(t, d = {}) {
    g.clearRect(0, 0, W2, H2); const k = d.k ?? 1, rv = d.reveal ?? 1;
    for (let i = 0; i < n * rv; i++) { const v = d.from ? lerp(d.from[i], d.to[i], k) : d.to[i]; g.fillStyle = d.col || TEAL; g.fillRect(20 + i * bw + 3, Y(v), bw - 6, H2 - Bm - Y(v)); }
    if (d.ref && (d.refK ?? 1) > 0) {
      g.globalAlpha = d.refK ?? 1; g.setLineDash([12, 8]); g.strokeStyle = d.refCol || REFC; g.lineWidth = o.small ? 4 : 6; g.beginPath();
      d.ref.forEach((v, i) => { const X = 20 + (i + .5) * bw; i ? g.lineTo(X, Y(v)) : g.moveTo(X, Y(v)); }); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    }
    if (!o.small) { g.fillStyle = '#555'; g.font = '800 22px "Noto Sans CJK KR"'; g.fillText('낮은 소리', 20, H2 - 14); g.fillText('높은 소리', W2 - 120, H2 - 14); }
  } };
}
// 좌우 퍼짐 점: 가로 = 왼쪽·오른쪽 차이(양옆 소리), 세로 = 가운데 소리. draw(t, { reveal, from(점 배열), k })
function dotsCard(x, y, w, h, pts, name, col, o = {}) {
  const bh = 50, b = box(x, y, w, h + bh, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: bh + 'px', display: 'flex', alignItems: 'center', padding: '0 18px', borderBottom: '3px solid #141414', background: o.band || '#E3EDF8', fontSize: (o.fs || 24) + 'px', fontWeight: '900', whiteSpace: 'nowrap', gap: '10px' }, b);
  el('span', null, {}, bar, M.esc(name)); const val = el('span', null, { marginLeft: 'auto', color: '#555' }, bar, o.right || '');
  const cv = el('canvas', null, { position: 'absolute', left: '0', top: bh + 'px' }, b); cv.width = w - 8; cv.height = h - 8; const g = cv.getContext('2d');
  const W2 = w - 8, H2 = h - 8, cx = W2 / 2, cy = H2 / 2, sx = (W2 / 2 - 16) / (o.scale || .45), sy = (H2 / 2 - 16) / (o.scale || .45) * .9;
  return { b, val, draw(t, d = {}) {
    g.clearRect(0, 0, W2, H2); g.strokeStyle = '#eee'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, 8); g.lineTo(cx, H2 - 8); g.moveTo(8, cy); g.lineTo(W2 - 8, cy); g.stroke();
    g.fillStyle = '#aaa'; g.font = '800 20px "Noto Sans CJK KR"'; g.fillText('왼쪽', 12, cy - 10); g.fillText('오른쪽', W2 - 70, cy - 10);
    const n = Math.floor(pts.length * (d.reveal ?? 1)), k = d.k ?? 1; g.fillStyle = col;
    for (let i = 0; i < n; i++) { const p = d.from ? [lerp(d.from[i][0], pts[i][0], k), lerp(d.from[i][1], pts[i][1], k)] : pts[i];
      g.beginPath(); g.arc(cx + Math.max(-1, Math.min(1, p[0])) * sx, cy - Math.max(-1, Math.min(1, p[1])) * sy, o.r || 5, 0, 7); g.fill(); }
  } };
}
// 가로 막대: rows = [[이름, 값, 색]], max = 막대 끝 값
function hbars(x, y, w, rows, max, fmt, o = {}) {
  const rh = o.rh || 86, lw = o.lw || 230, b = box(x, y, w, rows.length * rh + 40, 'card', { padding: '0' }, o.par);
  const items = rows.map(([nm, v, col], i) => {
    label(26, 26 + i * rh, nm, 30, b);
    const bar = el('div', null, { position: 'absolute', left: lw + 'px', top: (26 + i * rh) + 'px', height: '48px', width: '0px', background: col, border: '3px solid #141414', borderRadius: '10px' }, b);
    const num = label(lw + 10, 30 + i * rh, '', 30, b);
    return { bar, num, v };
  });
  const bw = w - lw - 220;
  return { b, draw(t, ats) { items.forEach((it, i) => { const k = eOut(P(t, ats[i], ats[i] + 1.6)), ww = Math.max(6, bw * Math.min(1, it.v / max) * k); it.bar.style.width = ww + 'px'; it.bar.style.opacity = t >= ats[i] ? 1 : 0;
    it.num.style.left = (lw + ww + 16) + 'px'; it.num.textContent = t >= ats[i] ? fmt(it.v * k) : ''; }); } };
}
// 반 개 별 (왼쪽 반만 노랑) — stars(…, 2, 5) 다음 자리에 겹쳐 놓음
const halfStar = (x, y, s, par) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px' }, par, `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><defs><linearGradient id="hs${x}${y}"><stop offset="50%" stop-color="#FFC531"/><stop offset="50%" stop-color="#fff"/></linearGradient></defs><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="url(#hs${x}${y})" stroke="#141414" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
const halfIn = (e, t, a) => { const k = popIn(t, a, .4); e.style.transform = `scale(${k}) rotate(${(1 - k) * -90}deg)`; };
// 견본 옷 → 내 옷: 옷 모양 카드 (재단사 비유 그림). 줄자(눈금 띠)가 견본 옷 위를 지나감
const SHIRT = (col, s = 1) => `<svg width="${200 * s}" height="${190 * s}" viewBox="0 0 200 190"><path d="M60 10 L20 40 L36 78 L56 66 L56 180 L144 180 L144 66 L164 78 L180 40 L140 10 Q100 40 60 10Z" fill="${col}" stroke="#141414" stroke-width="7" stroke-linejoin="round"/></svg>`;
function tape(x, y, w, par) {
  const tp = el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', width: w + 'px', height: '40px', background: '#FFD84D', border: '4px solid #141414', borderRadius: '6px', overflow: 'hidden', transformOrigin: 'left center' }, par);
  for (let i = 0; i < w / 20; i++) el('div', null, { position: 'absolute', left: (i * 20) + 'px', top: '0', width: '3px', height: i % 5 ? '12px' : '22px', background: '#141414' }, tp);
  return tp;
}

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 내 노래(작은 소리 모양) + 참고곡 → 결과 소리 모양이 커짐 → 크기 자 바늘 −25.0 → −10.9 → 0.55초 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['작고', '답답한'], ['*내 노래*', '40초']]), caption(c1 - .1, c2 - .3, [['참고곡에', '맞추자'], ['*' + f1(MS.result.lufs) + '*', 'LUFS']]), caption(c2 - .06, null, [['걸린', '시간'], ['*' + f2(MS.sec) + '초*']])];
  const wT = waveCard(110, 330, 720, 200, WAVE['맞춤_신나는'], '가상내노래.wav', { badge: '내 노래', badgeCol: TEAL, right: f1(T0.sec) + '초' });
  const wR = waveCard(880, 330, 720, 200, WAVE['신나는'], '가상참고곡_신나는.wav', { badge: '참고곡', badgeCol: REFC, band: '#FBE4D6', col: REFC, right: f1(RS.sec) + '초' });
  const mt = meter(110, 620, 1240, { h: 250 });
  const nT = mt.needle('내 노래', TEAL, true), nR = mt.needle('참고곡', REFC, false);
  const st = stamp(f2(MS.sec) + '초', 1390, 700, 66);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(wT.b, t, c0 + .1, -500, -2); dropIn(wR.b, t, c0 + 1.0, -500, 2);
    if (t <= c1 + .5) wT.draw(t, { reveal: eIO(P(t, c0 + .4, c0 + 2.2)), from: WAVE['내노래'], k: 0 });
    wR.draw(t, { reveal: eIO(P(t, c0 + 1.3, c0 + 3.0)) });
    upIn(mt.b, t, c0 + 2.4, 300);
    nR.set(RS.lufs, fadeIn(t, c0 + 3.0));
    const k = eIO(P(t, c1 + .5, c1 + 2.3));
    nT.set(t < c1 + .5 ? T0.lufs : lerp(T0.lufs, MS.result.lufs, k), fadeIn(t, c0 + 2.8));
    if (t > c1 + .5) wT.draw(t, { from: WAVE['내노래'], k });
    st.render(t, c2 + 1.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + .3, a: 'point', dir: 'left' }, { at: c1 + 2.5, a: 'nod' }, { at: c2 + 1.0 - .35, a: 'stamp' }]);
  };
};
// ---- 타이틀: 이름 + 칩 + 별점(2.5) + 흐름(내 노래 + 참고곡 → 재기 → 결과) ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.08');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', whiteSpace: 'nowrap' }, null, 'matchering<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/sergree/matchering', 110, 'mono'], ['★ 약 2.7천', 650, ''], ['GPL-3.0 · 무료', 850, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '440px', fontSize: '25px' }, null, c[0]));
  const rc = box(1180, 190, 420, 290, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 62, 2, 5, rc), hs = halfStar(40 + 2 * 74, 96, 62, rc);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '186px', fontSize: '56px', fontWeight: '900' }, rc, '2.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 560, 1490, 340, 'card', { padding: '0' });
  const w1 = waveCard(30, 40, 380, 100, WAVE['내노래'], '내 노래', { par: fl, fs: 22, badge: '①', badgeCol: TEAL });
  const w2 = waveCard(30, 180, 380, 100, WAVE['신나는'], '참고곡', { par: fl, fs: 22, badge: '②', badgeCol: REFC, band: '#FBE4D6', col: REFC });
  const mid = box(520, 90, 420, 160, 'card', { padding: '20px 26px', background: '#FFF6D6' }, fl);
  label(26, 16, 'matchering', 40, mid); label(26, 80, '크기 · 색깔 · 품 재기', 28, mid, { color: '#555' });
  const arr1 = label(440, 120, '→', 64, fl, { color: C.orange }), arr2 = label(960, 120, '→', 64, fl, { color: C.orange });
  const w3 = waveCard(1050, 100, 400, 120, WAVE['맞춤_신나는'], '결과', { par: fl, fs: 22, badge: '맞춤', badgeCol: C.green, band: '#E2F3EA' });
  const free = stamp('무료', 1450, 820, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); tf(tag, 0, 0, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => chipIn(c, t, c0 + 1.2 + i * .8));
    dropIn(rc, t, c1 - .1, -400, 3); sr.render(t, c1 + .4, .4); halfIn(hs, t, c1 + 1.2); score.style.opacity = fadeIn(t, c1 + 1.8);
    upIn(fl, t, c2 - .2, 400); w1.draw(t, { reveal: eIO(P(t, c2 + .2, c2 + 1.2)) }); w2.draw(t, { reveal: eIO(P(t, c2 + 1.0, c2 + 2.0)) });
    arr1.style.opacity = fadeIn(t, c2 + 2.2); dropIn(mid, t, c2 + 2.4, -200); arr2.style.opacity = fadeIn(t, c2 + 3.4);
    dropIn(w3.b, t, c2 + 3.6, -200); w3.draw(t, { reveal: eIO(P(t, c2 + 3.9, c2 + 4.9)) });
    free.render(t, c2 + 5.2);
    nb.render(t, [{ at: c0 + .6, a: 'enter' }, { at: c0 + 1.3, a: 'wave' }, { at: c1 + 1.6, a: 'look' }, { at: c2 + 4.4, a: 'happy' }]);
  };
};
// ---- 01 무엇인가: 견본 옷(참고곡) + 줄자 → 내 옷 → 치수 세 가지 카드(크기·색깔·품) → 명령어 ✗ / 예제 파일 ✓ → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['matchering', '='], ['*노래 맞춤*', '재단사']], [['치수', '세 가지'], ['*크기·색깔·품*']], [['명령어', '없음', '→'], ['*예제 파일*로 씀']], [['별', '약', '2.7천'], ['*무료*', '라이선스']]]);
  const sh = box(110, 330, 1490, 250, 'card', { padding: '0' });
  const s1 = el('div', null, { position: 'absolute', left: '70px', top: '20px' }, sh, SHIRT('#FF8A5B', 1.05)); label(80, 205, '견본 옷 = 참고곡', 28, sh);
  const tp = tape(300, 100, 420, sh);
  const ar = label(760, 70, '→', 90, sh, { color: C.orange });
  const s2 = el('div', null, { position: 'absolute', left: '900px', top: '20px' }, sh, SHIRT('#8EC5E8', 1.05)); label(880, 205, '내 옷 = 내 노래', 28, sh);
  const ok = label(1150, 80, '✓ 같은 치수로', 40, sh, { color: C.green });
  const ms = [['크기', '소리 크기 (LUFS)'], ['색깔', '낮은·높은 소리 균형'], ['품', '좌우 넓이']].map(([n, s], i) => { const b = box(110 + i * 505, 610, 470, 150, 'card', { padding: '18px 26px', borderLeft: '18px solid ' + [TEAL, REFC, PURPLE][i] });
    label(26, 14, n, 46, b); label(26, 82, s, 28, b, { color: '#555' }); return b; });
  const pA = pill('✗ 명령어 (matchering ○○○)', false, 110, 610, 560, 66), pB = pill('✓ 예제 파일 참고곡맞추기.py', true, 700, 610, 560, 66);
  const chips = [['★ 약 2.7천', 110], ['GPL-3.0 · 무료', 330], ['2.0.6 (PyPI 2022-10-19)', 600], ['만든 사람 sergree', 1000]].map(([s, x]) => chipAt(s, x, 800));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sh, t, c[0] + .1, -500, -1);
    const tk = eIO(P(t, c[0] + .8, c[0] + 2.0)); tp.style.transform = `scaleX(${tk})`; tp.style.opacity = t > c[0] + .8 ? 1 : 0;
    ar.style.opacity = fadeIn(t, c[0] + 2.2); ok.style.opacity = fadeIn(t, c[0] + 3.0);
    const hide = 1 - eIO(P(t, c[2] - .3, c[2] + .2));
    ms.forEach((b, i) => dropIn(b, t, c[1] + .3 + i * .9, -400, i % 2 ? 3 : -3, hide));
    pillRender(pA, t, c[2] + .3, false); pillRender(pB, t, c[2] + 1.3, true);
    chips.forEach((e, i) => chipIn(e, t, c[3] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.4, a: 'point', dir: 'left' }, { at: c[2] + .5, a: 'oops' }, { at: c[2] + 1.6, a: 'nod' }]);
  };
};
// ---- 02 설치: 파이썬 카드 → pip 타이핑 → 4.09초·19개 → .bat 카드 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i)), I = RES.install;
  const caps = capsOf(S, [[['준비물:'], ['*파이썬*', '하나']], [['명령', '*한 줄*로'], ['설치']], [['*' + f2(I.sec) + '초*', '·'], ['함께 설치 ' + I.with_ + '개']], [['끌어다', '놓는'], ['*.bat* 파일']]]);
  const py = box(110, 340, 470, 250, 'card', { padding: '30px 36px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '14px' }, py, '① 파이썬 3 (무료)');
  el('div', 'mono', { fontSize: '25px', lineHeight: '1.6', color: '#333' }, py, 'winget install<br>Python.Python.3.13');
  const tm = term(640, 340, 980, 330, { fs: 27 });
  const nS = big(660, 720, '0.00초', 90), lab = label(1010, 745, '함께 설치되는 프로그램 ' + I.with_ + '개 · 약 ' + Math.round(I.mb / 10) * 10 + 'MB', 30);
  const note = label(660, 860, '※ 리눅스 화면 · Windows 실행 확인 전', 26, null, { color: '#777' });
  const bat = box(110, 650, 470, 250, 'card', { padding: '26px 32px', background: '#FFF6D6' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '10px' }, bat, '② 참고곡맞추기.bat');
  el('div', null, { fontSize: '25px', fontWeight: '700', lineHeight: '1.5' }, bat, '내 노래를 끌어다 놓기<br>→ 참고곡을 창에 끌어다 놓기<br>→ 같은 폴더에 결과');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(py, t, c[0] + .2, -500, -2);
    upIn(tm.el, t, c[1] - .1, 400);
    tm.render(t, [{ at: c[1] + .4, text: 'py -m pip install matchering' }, { at: c[2] - .3, kind: 'out', text: 'Successfully installed …', color: '#3DDC84' }, { at: c[2] - .1, kind: 'out', text: 'numba scipy statsmodels … matchering-2.0.6', color: '#3DDC84' }]);
    nS.style.opacity = fadeIn(t, c[2] + .2); count(nS, t, c[2] + .2, I.sec, 1.6, v => f2(v) + '초');
    lab.style.opacity = fadeIn(t, c[2] + 1.2); note.style.opacity = fadeIn(t, c[2] + 3.5);
    dropIn(bat, t, c[3] + .1, -500, 2);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 03 시연 ①: 소리 모양 두 장 → 크기 자(내 노래·참고곡) → 바늘이 −10.9로 + 소리 모양 커짐 + 도장 → 최고점 알약 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['가상', '내 노래'], ['*+ 신나는* 참고곡']], [['*' + f1(T0.lufs) + '*', 'vs'], [f1(RS.lufs) + ' LUFS']], [['맞춤', '→'], ['*' + f1(MS.result.lufs) + '* LUFS']], [['최고점', '*' + f1(MS.result.peak) + 'dB*'], ['넘치지 않음']]]);
  const wT = waveCard(110, 330, 720, 200, WAVE['맞춤_신나는'], '가상내노래.wav → 맞춤', { badge: '내 노래', badgeCol: TEAL, right: f1(T0.sec) + '초' });
  const wR = waveCard(880, 330, 720, 200, WAVE['신나는'], '가상참고곡_신나는.wav', { badge: '참고곡', badgeCol: REFC, band: '#FBE4D6', col: REFC, right: f1(RS.sec) + '초' });
  const mt = meter(110, 590, 1240, { h: 250 });
  const nT = mt.needle('내 노래', TEAL, true), nR = mt.needle('참고곡', REFC, false);
  const st = stamp(f2(MS.sec) + '초', 1390, 680, 60);
  const pk = pill('✓ 최고점 ' + f1(T0.peak) + ' → ' + f1(MS.result.peak) + 'dB · 0dB 안 넘음', true, 110, 880, 760, 66);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const k = eIO(P(t, c[2] + .4, c[2] + 2.2));
    dropIn(wT.b, t, c[0] + .1, -400, -1); wT.draw(t, { reveal: eIO(P(t, c[0] + .4, c[0] + 2.0)), from: WAVE['내노래'], k });
    dropIn(wR.b, t, c[0] + 1.0, -400, 1); wR.draw(t, { reveal: eIO(P(t, c[0] + 1.3, c[0] + 2.9)) });
    upIn(mt.b, t, c[1] - .1, 300);
    nT.set(lerp(T0.lufs, MS.result.lufs, k), fadeIn(t, c[1] + .3)); nR.set(RS.lufs, fadeIn(t, c[1] + 1.1));
    st.render(t, c[2] + 2.6);
    pillRender(pk, t, c[3] + .3, true);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.2, a: 'look' }, { at: c[2] + 2.25, a: 'stamp' }, { at: c[3] + .8, a: 'nod' }]);
  };
};
// ---- 04 시연 ②: 높낮이 28칸(내 노래 → 맞춤) + 참고곡 점선 + 모양 차이 12.0 → 4.6 → 좌우 퍼짐 점 3장 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['소리', '*색깔*', '='], ['높낮이', '균형']], [['모양', '차이'], ['*' + f1(MS.diff_before) + '* → ' + f1(MS.diff_after) + 'dB']], [['좌우', '넓이'], ['*' + f1(T0.width) + '%* → ' + f1(MS.result.width) + '%']]]);
  const sp = specCard(110, 330, 1000, 500, SPEC.edges);
  const lg = label(130, 850, '', 27, null, { color: '#555' });
  const dc = box(1160, 330, 440, 280, 'card', { padding: '24px 30px' });
  label(30, 20, '참고곡과 모양 차이', 28, dc, { color: '#555' });
  const nA = big(30, 70, f1(MS.diff_before) + 'dB', 70, dc, C.ink), nB = big(30, 160, '', 70, dc);
  const d1 = dotsCard(110, 330, 470, 400, DOTS['내노래'], '내 노래', TEAL, { right: f1(T0.width) + '%' });
  const d2 = dotsCard(620, 330, 470, 400, DOTS['맞춤_신나는'], '맞춤 결과', C.green, { right: f1(MS.result.width) + '%', band: '#E2F3EA' });
  const d3 = dotsCard(1130, 330, 470, 400, DOTS['신나는'], '참고곡', REFC, { right: f1(RS.width) + '%', band: '#FBE4D6' });
  const note = label(110, 800, '점 하나 = 0.05초 간격 소리 한 조각 · 옆으로 퍼질수록 좌우가 넓은 소리', 27, null, { color: '#555' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const out = eIO(P(t, c[2] - .3, c[2] + .2)), vis = 1 - out;
    dropIn(sp.b, t, c[0] + .1, -500, -1, vis); const k = eIO(P(t, c[1] + .4, c[1] + 2.4));
    sp.draw(t, { from: SPEC['내노래'], to: SPEC['맞춤_신나는'], k, reveal: eIO(P(t, c[0] + .4, c[0] + 2.0)), ref: SPEC['신나는'], refK: fadeIn(t, c[0] + 2.4) });
    lg.textContent = t < c[1] + .4 ? '파랑 막대 = 내 노래 · 주황 점선 = 참고곡' : '파랑 막대 = 맞춤 결과 · 주황 점선 = 참고곡'; lg.style.opacity = fadeIn(t, c[0] + .8) * vis;
    slideIn(dc, t, c[1] - .1, 300, vis); nB.style.opacity = fadeIn(t, c[1] + .4); count(nB, t, c[1] + .4, MS.diff_after, 1.6, v => '→ ' + f1(v) + 'dB', MS.diff_before);
    [d1, d2, d3].forEach((d, i) => { dropIn(d.b, t, c[2] + .2 + i * .9, -400, i % 2 ? 2 : -2); d.draw(t, { reveal: eIO(P(t, c[2] + .5 + i * .9, c[2] + 1.7 + i * .9)) }); });
    note.style.opacity = fadeIn(t, c[2] + 3.0);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.4, a: 'nod' }, { at: c[2] + 1.4, a: 'point', dir: 'left' }, { at: c[2] + 3.2, a: 'happy' }]);
  };
};
// ---- 05 시연 ③: 같은 노래 → 잔잔한 참고곡: 크기 자 + 결과 소리 모양 두 장(신나는 맞춤 / 잔잔한 맞춤) + 좌우 넓이 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['같은', '노래'], ['*+ 잔잔한* 참고곡']], [['맞춤', '→'], ['*' + f1(MC.result.lufs) + '*', 'LUFS']], [['좌우', '넓이'], ['*' + f1(MC.result.width) + '%*']], [['참고곡이', '다르면'], ['*결과도*', '다름']]]);
  const wR = waveCard(110, 330, 720, 170, WAVE['잔잔한'], '가상참고곡_잔잔한.wav', { badge: '참고곡', badgeCol: CALM, band: '#E2F3EA', col: CALM, right: f1(RC.lufs) + ' LUFS' });
  const mt = meter(880, 330, 720, { h: 240, title: '소리 크기 (LUFS)' });
  const nT = mt.needle('내 노래', TEAL, true), nR = mt.needle('참고곡', CALM, false);
  const d1 = dotsCard(110, 580, 340, 250, DOTS['맞춤_잔잔한'], '잔잔한 맞춤', TEAL, { right: f1(MC.result.width) + '%', fs: 22, r: 4 });
  const d2 = dotsCard(480, 580, 340, 250, DOTS['잔잔한'], '참고곡', CALM, { right: f1(RC.width) + '%', fs: 22, r: 4, band: '#E2F3EA' });
  const v1 = waveCard(880, 600, 720, 110, WAVE['맞춤_신나는'], '신나는 참고곡에 맞춤', { badge: f1(MS.result.lufs), badgeCol: REFC, fs: 22, bh: 44 });
  const v2 = waveCard(880, 770, 720, 110, WAVE['맞춤_잔잔한'], '잔잔한 참고곡에 맞춤', { badge: f1(MC.result.lufs), badgeCol: CALM, fs: 22, bh: 44 });
  const st = stamp(f2(MC.sec) + '초', 300, 890, 50);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(wR.b, t, c[0] + .1, -400, -1); wR.draw(t, { reveal: eIO(P(t, c[0] + .4, c[0] + 2.0)) });
    upIn(mt.b, t, c[0] + .6, 300); nR.set(RC.lufs, fadeIn(t, c[0] + 1.2));
    const k = eIO(P(t, c[1] + .4, c[1] + 2.2)); nT.set(lerp(T0.lufs, MC.result.lufs, k), fadeIn(t, c[0] + 1.6));
    st.render(t, c[1] + 2.5);
    [d1, d2].forEach((d, i) => { dropIn(d.b, t, c[2] + .1 + i * .9, -300, i ? 2 : -2); d.draw(t, { reveal: eIO(P(t, c[2] + .4 + i * .9, c[2] + 1.6 + i * .9)) }); });
    [v1, v2].forEach((v, i) => { slideIn(v.b, t, c[3] + .1 + i * .9, 300); v.draw(t, { reveal: eIO(P(t, c[3] + .4 + i * .9, c[3] + 1.6 + i * .9)) }); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.15, a: 'stamp' }, { at: c[2] + 1.6, a: 'nod' }, { at: c[3] + 2.2, a: 'happy' }]);
  };
};
// ---- 06 시연 ④: 크기 자(결과 −10.9 · 참고곡 −8.8, 차이 2.1) → 리미터 상자 → 제한 끈 소리 모양(넘친 곳 빨강) + 펜 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2].map(i => S.cue(i)), gap = RS.lufs - MS.result.lufs;
  const caps = capsOf(S, [[['참고곡보다'], ['*' + f1(gap) + '*', 'LUFS', '작음']], [['*소리 넘침 막기*가'], ['큰 소리를', '누름']], [['제한을', '끄면'], ['*' + sg(NL.peak) + 'dB*', '넘침']]]);
  const mt = meter(110, 330, 1000, { h: 230, lo: -20, hi: 0 });
  const nT = mt.needle('맞춤 결과', TEAL, true), nR = mt.needle('참고곡', REFC, false);
  const lim = box(1160, 330, 440, 230, 'card', { padding: '22px 28px', background: '#FFF6D6' });
  label(28, 18, '소리 넘침 막기 (리미터)', 32, lim); label(28, 76, '0dB 넘는 큰 소리를 눌러', 26, lim, { color: '#555' }); label(28, 116, '찢어지지 않게 함 · 기본으로 켜짐', 26, lim, { color: '#555' });
  const onp = pill('✓ 켜짐 → 최고점 ' + f1(MS.result.peak) + 'dB', true, 28, 156, 380, 52); lim.appendChild(onp);
  const wOn = waveCard(110, 620, 720, 220, WAVE['맞춤_신나는'], '제한 켬 (기본)', { badge: f1(MS.result.lufs) + ' LUFS', badgeCol: C.green, band: '#E2F3EA', over: true, fs: 23 });
  const wOff = waveCard(880, 620, 720, 220, WAVE['리미터끔'], '제한 끔', { badge: f1(NL.lufs) + ' LUFS', badgeCol: C.red, band: '#FBE4D6', over: true, fs: 23, right: '최고점 ' + sg(NL.peak) + 'dB' });
  const hn = hand('빨강 = 0dB 넘침', 1180, 900, 38, -4);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(mt.b, t, c[0] + .1, 300); nT.set(MS.result.lufs, fadeIn(t, c[0] + .5)); nR.set(RS.lufs, fadeIn(t, c[0] + 1.3));
    dropIn(lim, t, c[1] + .1, -400, 2); pillRender(onp, t, c[1] + 1.4, true);
    dropIn(wOn.b, t, c[2] - .1, -300, -1); wOn.draw(t, { reveal: eIO(P(t, c[2] + .2, c[2] + 1.6)) });
    dropIn(wOff.b, t, c[2] + .8, -300, 1); wOff.draw(t, { reveal: eIO(P(t, c[2] + 1.1, c[2] + 2.5)) });
    hn.render(t, c[2] + 3.0, .7);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 2.0, a: 'look' }, { at: c[1] + 1.4, a: 'nod' }, { at: c[2] + 2.6, a: 'oops' }]);
  };
};
// ---- 07 시연 ⑤: 파일 종류 알약(mp3 ✓ · m4a ✗ → ffmpeg) → 10분 노래 막대 + 메모리 → 16분 ✗ 명령 창 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(i => S.cue(i)), ex = RES.ex;
  const caps = capsOf(S, [[['mp3', '*✓*', '·'], ['m4a', '→', '*ffmpeg*']], [['10분', '노래'], ['*' + f1(TEN.sec) + '초*']], [['16분', '노래'], ['*✗*', '15분까지']]]);
  const pM = pill('✓ mp3 그대로 읽음 (ffmpeg 없이)', true, 110, 340, 720, 70);
  const pA = pill('✗ m4a — ffmpeg 없으면 못 읽음', false, 110, 430, 720, 70);
  const pF = pill('✓ m4a — ffmpeg 설치 후 읽음', true, 110, 520, 720, 70);
  const file = box(880, 330, 720, 270, 'card', { padding: '26px 30px', background: '#FFF6D6' });
  label(30, 22, '가상10분노래.wav · 600초', 32, file); const nT = big(30, 80, '', 96, file); label(30, 210, '메모리 최고 약 ' + f1(TEN.mem_mb / 1000) + 'GB · CPU 4개 클라우드', 26, file, { color: '#555' });
  const tm = term(110, 650, 1490, 230, { fs: 27 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    pillRender(pM, t, c[0] + .3, true); pillRender(pA, t, c[0] + 1.3, false); pillRender(pF, t, c[0] + 2.3, true);
    dropIn(file, t, c[1] + .1, -400, 2); count(nT, t, c[1] + .5, TEN.sec, 1.6, v => f1(v) + '초');
    upIn(tm.el, t, c[2] - .1, 300);
    tm.render(t, [{ at: c[2] + .3, text: 'py 참고곡맞추기.py 가상16분노래.wav 참고곡.wav' }, { at: c[2] + 2.0, kind: 'out', text: ex['16분'].out[1], color: '#FF8A80' }]);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 1.4, a: 'oops' }, { at: c[1] + 2.2, a: 'nod' }, { at: c[2] + 2.1, a: 'oops' }]);
  };
};
// ---- 08 옵션: 명령 창 → 저장 형식 크기 막대(wav16·wav24·flac·mp3) → 미리듣기 카드 → 같은 이름 (2) ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i)), FM = RES.formats;
  const caps = capsOf(S, [[['예제', '파일'], ['*옵션*', '정리']], [['*--mp3*', '·'], ['--24비트']], [['*--미리듣기*'], ['30초', '비교 2개']], [['같은', '이름은'], ['*(2)*', '· 원본 그대로']]]);
  const tm = term(110, 330, 760, 200, { fs: 25 });
  const hb = hbars(920, 330, 680, [['wav 16비트', FM.wav16 / 1024, TEAL], ['wav 24비트', FM.wav24 / 1024, PURPLE], ['mp3', FM.mp3 / 1024, REFC]], 10.5, v => f1(v) + 'MB', { rh: 80, lw: 200 });
  const hbNote = label(920, 620, '40초 결과 파일 크기 (flac은 ' + f1(FM.flac / 1024) + 'MB, 코드로 저장)', 24, null, { color: '#555' });
  const pv = box(110, 580, 760, 300, 'card', { padding: '24px 30px', background: '#E3EDF8' });
  label(30, 20, '--미리듣기', 36, pv); label(30, 80, '원본·결과에서 가장 큰 부분 30초씩', 28, pv, { color: '#555' });
  const pvf = ['내노래_미리듣기_원본.wav', '내노래_미리듣기_결과.wav'].map((s, i) => chipAt(s, 30, 140 + i * 70, { fontSize: '25px' }, pv));
  const tm2 = term(920, 680, 680, 200, { fs: 25 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1, 300); tm.render(t, [{ at: c[0] + .5, text: 'py 참고곡맞추기.py 내노래.wav 참고곡.wav --mp3' }, { at: c[0] + 2.2, kind: 'out', text: RES.ex['mp3저장'].out[1] }]);
    upIn(hb.b, t, c[1] + .1, 300); hb.draw(t, [c[1] + .4, c[1] + 1.2, c[1] + 2.0]); hbNote.style.opacity = fadeIn(t, c[1] + 2.6);
    dropIn(pv, t, c[2] + .1, -400, -1); pvf.forEach((e, i) => chipIn(e, t, c[2] + 1.0 + i * .8));
    upIn(tm2.el, t, c[3] + .1, 300); tm2.render(t, [{ at: c[3] + .4, text: '(같은 명령 한 번 더)' }, { at: c[3] + 1.4, kind: 'out', text: RES.ex['같은이름'].out[1], color: '#3DDC84' }]);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.4, a: 'point', dir: 'left' }, { at: c[2] + 1.6, a: 'happy' }, { at: c[3] + 1.6, a: 'nod' }]);
  };
};
// ---- 09 쓸 곳: 타일 카드 3장 (각각 실제 결과) ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['집에서', '녹음한', '노래'], ['*좋아하는 곡*처럼']], [['같은', '노래'], ['*분위기 다른*', '두 버전']], [['10분', '합주', '녹음'], ['*' + f1(TEN.sec) + '초*']]]);
  const items = [['music', '홈 녹음·커버곡', f1(T0.lufs) + ' → ' + f1(MS.result.lufs) + ' LUFS', WAVE['맞춤_신나는'], TEAL], ['bolt', '분위기 다른 두 버전', '신나는 ' + f1(MS.result.lufs) + ' · 잔잔한 ' + f1(MC.result.lufs), WAVE['맞춤_잔잔한'], CALM], ['music', '밴드 합주 녹음', '10분 → ' + f1(TEN.sec) + '초 · 15분까지', null, PURPLE]];
  const cards = items.map(([ic, h, s, wv, col], i) => { const b = box(110 + i * 505, 340, 470, 540, 'card', { padding: '30px' });
    el('div', null, {}, b, iconTile(ic, 96)); label(30, 150, h, 36, b); label(30, 205, s, 26, b, { color: '#555' });
    let w = null, n = null;
    if (wv) w = waveCard(20, 280, 420, 180, wv, i ? '잔잔한 참고곡에 맞춤' : '신나는 참고곡에 맞춤', { par: b, fs: 20, band: '#E2F3EA', col });
    else { n = big(30, 300, '', 110, b); label(30, 450, 'CPU 4개 클라우드 · 메모리 약 ' + f1(TEN.mem_mb / 1000) + 'GB', 24, b, { color: '#555' }); }
    return { b, w, n }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => { dropIn(k.b, t, c[i] + .1, -500, i % 2 ? 2 : -2); if (k.w) k.w.draw(t, { reveal: eIO(P(t, c[i] + .6, c[i] + 2.2)) }); if (k.n) count(k.n, t, c[i] + .6, TEN.sec, 1.6, v => f1(v) + '초'); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.0, a: 'happy' }, { at: c[2] + 1.2, a: 'nod' }]);
  };
};
// ---- 10 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(②) + 손글씨 ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(i => S.cue(i));
  const caps = capsOf(S, [[['아쉬운', '점'], ['*네 가지*']], [['명령어·화면', '*없음*']], [['모노', '녹음은'], ['넓이', '*0%*']], [['없는', '높은 소리는'], ['*못 살림*']], [['15분까지', '·'], ['*2022년*', '이후 그대로']]]);
  const items = [['① 명령어·화면 없음', '파이썬 코드나 예제 파일이 필요함'], ['② 모노 녹음은 넓이 ' + f1(RES.mono_result.width) + '%', '한 채널 녹음은 맞춘 뒤에도 양옆으로 안 퍼짐 (참고곡 ' + f1(RS.width) + '%)'],
    ['③ 녹음에 없는 높은 소리', '4kHz 위 소리 ' + f2(T0.hi) + '% → ' + f2(MS.result.hi) + '% (참고곡 ' + f2(RS.hi) + '%)'], ['④ 15분까지 · 새 버전 없음', '2.0.6이 PyPI에 2022-10-19 · 10분에 메모리 약 ' + f1(TEN.mem_mb / 1000) + 'GB']];
  const cards = items.map(([h, s], i) => { const b = box(110 + (i % 2) * 750, 340 + Math.floor(i / 2) * 290, 710, 250, 'card', { padding: '30px 36px' });
    label(36, 30, h, 38, b); el('div', null, { position: 'absolute', left: '36px', top: '100px', right: '36px', fontSize: '28px', fontWeight: '700', color: '#444', lineHeight: '1.5' }, b, M.esc(s)); return b; });
  const r = { x: 860 + 355, y: 340 + 125 };
  const pe = pen(ellipsePath(r.x, r.y, 380, 150));
  const hn = hand('스테레오로 녹음하기', 1240, 588, 32, -3);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => dropIn(b, t, c[i + 1] + .1, -500, i % 2 ? 2 : -2));
    pe.set(eOut(P(t, c[2] + 1.6, c[2] + 2.4))); hn.render(t, c[2] + 2.4, .7);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 1.6, a: 'pen' }, { at: c[3] + .8, a: 'oops' }, { at: c[4] + 1.0, a: 'look' }]);
  };
};
// ---- 정리: 체크리스트 3줄 + 옷 두 벌(견본 → 내 옷) ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['오늘', '내용'], ['*정리*']], [['노래', '*맞춤 재단사*']], [['40초', '*' + f2(MS.sec) + '초*', '·'], ['10분도', f1(TEN.sec) + '초']], [['*파일 두 개*만'], ['넣어', '쓰기']]]);
  const list = box(110, 340, 1040, 540, 'card', { padding: '40px 46px' });
  const lines = ['matchering = 참고곡 치수대로 내 노래를', '40초 ' + f2(MS.sec) + '초 · 10분 ' + f1(TEN.sec) + '초 · 크기 ' + f1(T0.lufs) + ' → ' + f1(MS.result.lufs), '예제 파일에 내 노래 + 참고곡'];
  const rows = lines.map((s, i) => el('div', null, { position: 'absolute', left: '46px', top: (50 + i * 150) + 'px', right: '40px', fontSize: '36px', fontWeight: '900', display: 'flex', gap: '20px', alignItems: 'center' }, list, `<span style="flex:none;width:58px;height:58px;border-radius:14px;background:${C.green};color:#fff;display:flex;align-items:center;justify-content:center;font-size:40px">✓</span><span>${M.esc(s)}</span>`));
  const sh = box(1190, 340, 410, 540, 'card', { padding: '0' });
  const s1 = el('div', null, { position: 'absolute', left: '100px', top: '30px' }, sh, SHIRT('#FF8A5B', .95)); label(110, 210, '참고곡', 30, sh);
  const ar = label(180, 240, '↓', 56, sh, { color: C.orange });
  const s2 = el('div', null, { position: 'absolute', left: '100px', top: '300px' }, sh, SHIRT('#8EC5E8', .95)); label(110, 480, '내 노래 ✓', 30, sh, { color: C.green });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(list, t, c[0] + .2, -500, -1);
    rows.forEach((r, i) => slideIn(r, t, c[i + 1] + .2, -200));
    dropIn(sh, t, c[1] + .4, -400, 2); ar.style.opacity = fadeIn(t, c[1] + 1.2); s2.style.opacity = fadeIn(t, c[1] + 1.6);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.2, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'matchering · 노래 맞춤 재단사', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940 } : { x: 110, w: 1480 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['내 노래를'], ['*좋아하는 곡*처럼?']] : [['내', '노래를'], ['*좋아하는 곡*처럼?']]);
  const wT = waveCard(L.x, S.V ? 560 : 340, S.V ? 940 : 720, S.V ? 260 : 250, WAVE['내노래'], '가상내노래.wav', { badge: '내 노래', badgeCol: TEAL });
  const wR = waveCard(S.V ? L.x : 880, S.V ? 950 : 340, S.V ? 940 : 720, S.V ? 260 : 250, WAVE['신나는'], '가상참고곡_신나는.wav', { badge: '참고곡', badgeCol: REFC, band: '#FBE4D6', col: REFC });
  const q = big(S.V ? 460 : 860, S.V ? 1300 : 700, '?', 150);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    dropIn(wT.b, t, c0 + .1, -500, -2); wT.draw(t, { reveal: eIO(P(t, c0 + .5, c0 + 2.0)) });
    dropIn(wR.b, t, c0 + 1.2, -500, 2); wR.draw(t, { reveal: eIO(P(t, c0 + 1.5, c0 + 3.0)) }); q.style.opacity = fadeIn(t, c0 + 3.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c0 + 3.1, a: 'point', dir: 'left' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['참고곡 따라'], ['*자동* 마스터링']] : [['참고곡', '따라'], ['*자동*', '마스터링']]), caption(c1 - .1, null, S.V ? [['*' + f2(MS.sec) + '초* 만에'], ['크기 ' + f1(MS.result.lufs)]] : [['*' + f2(MS.sec) + '초*', '만에'], ['크기', f1(MS.result.lufs), 'LUFS']])];
  const word = el('div', null, { position: 'absolute', left: L.x + 'px', top: (S.V ? 540 : 330) + 'px', fontSize: (S.V ? 120 : 130) + 'px', fontWeight: '900', letterSpacing: '-5px', whiteSpace: 'nowrap' }, null, 'matchering<span style="color:#FF5A1F">.</span>');
  const wT = waveCard(L.x, S.V ? 560 : 330, S.V ? 940 : 1000, S.V ? 280 : 230, WAVE['맞춤_신나는'], '가상내노래.wav → 맞춤', { badge: '내 노래', badgeCol: TEAL });
  const mt = meter(L.x, S.V ? 960 : 650, S.V ? 940 : 1000, { h: 250, title: '소리 크기 (LUFS)' });
  const nT = mt.needle('내 노래', TEAL, true), nR = mt.needle('참고곡', REFC, false);
  const st = stamp(f2(MS.sec) + '초', S.V ? 680 : 1300, S.V ? 1300 : 380, 60);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const wi = popIn(t, c0 + .2, .6), gone = eIO(P(t, c1 - .3, c1 + .2)); tf(word, 0, (1 - wi) * 80 - gone * 60, 1, 0, (wi > 0 ? Math.min(1, wi * 2) : 0) * (1 - gone));
    const k = eIO(P(t, c1 + 1.0, c1 + 2.8));
    dropIn(wT.b, t, c1 + .1, -500, -1); wT.draw(t, { reveal: eIO(P(t, c1 + .3, c1 + 1.2)), from: WAVE['내노래'], k });
    upIn(mt.b, t, c1 + .4, 300); nR.set(RS.lufs, fadeIn(t, c1 + .7)); nT.set(lerp(T0.lufs, MS.result.lufs, k), fadeIn(t, c1 + .7));
    st.render(t, c1 + 3.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'wave' }, { at: c1 + 2.4, a: 'happy' }, { at: c1 + 3.4 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['좌우 넓이'], ['*' + f1(T0.width) + '%* → ' + f1(MS.result.width) + '%']] : [['좌우', '넓이'], ['*' + f1(T0.width) + '%*', '→', f1(MS.result.width) + '%']]), caption(c1 - .1, null, S.V ? [['잔잔한 곡에'], ['맞추면 *' + f1(MC.result.lufs) + '*']] : [['잔잔한', '곡에', '맞추면'], ['*' + f1(MC.result.lufs) + '*', 'LUFS']])];
  const dw = S.V ? 455 : 470, dh = S.V ? 360 : 380;
  const d1 = dotsCard(L.x, S.V ? 540 : 340, dw, dh, DOTS['내노래'], '내 노래', TEAL, { right: f1(T0.width) + '%', fs: 22 });
  const d2 = dotsCard(L.x + dw + 30, S.V ? 540 : 340, dw, dh, DOTS['맞춤_신나는'], '신나는 맞춤', C.green, { right: f1(MS.result.width) + '%', band: '#E2F3EA', fs: 22 });
  const d3 = dotsCard(S.V ? L.x : L.x + 2 * (dw + 30), S.V ? 980 : 340, dw, dh, DOTS['맞춤_잔잔한'], '잔잔한 맞춤', CALM, { right: f1(MC.result.width) + '%', band: '#E2F3EA', fs: 22 });
  const card = box(S.V ? L.x + dw + 30 : L.x, S.V ? 980 : 790, S.V ? dw : 1480, S.V ? dh + 50 : 130, 'card', { padding: '26px 30px', background: '#FFF6D6' });
  label(30, 22, S.V ? '잔잔한 맞춤' : '잔잔한 참고곡에 맞춤 → 크기', 34, card); const nC = big(S.V ? 26 : 620, S.V ? 100 : 18, '', S.V ? 64 : 66, card);
  if (S.V) label(30, 220, '참고곡 ' + f1(RC.lufs) + ' LUFS', 30, card, { color: '#555' });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    [d1, d2].forEach((d, i) => { dropIn(d.b, t, c0 + .1 + i * .9, -400, i ? 2 : -2); d.draw(t, { reveal: eIO(P(t, c0 + .4 + i * .9, c0 + 1.6 + i * .9)) }); });
    dropIn(d3.b, t, c1 + .1, -400, 2); d3.draw(t, { reveal: eIO(P(t, c1 + .4, c1 + 1.6)) });
    upIn(card, t, c1 + .9, 300); count(nC, t, c1 + 1.2, MC.result.lufs, 1.6, v => f1(v) + ' LUFS', T0.lufs);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.0, a: 'happy' }, { at: c1 + 2.4, a: 'nod' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['명령어 *없음*'], ['모노는 넓이 0%']] : [['명령어', '*없음*', '·'], ['모노는', '넓이', '0%']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? 940 : 900, S.V ? 300 : 260, { fs: 28 });
  const pA = pill('✗ 명령어 · 화면 프로그램 없음 → 예제 파일', false, L.x, S.V ? 900 : 640, S.V ? 940 : 900, 72);
  const d = dotsCard(S.V ? L.x : 1050, S.V ? 1010 : 340, S.V ? 940 : 540, S.V ? 400 : 380, DOTS['내노래'].map(p => [0, p[1]]), '모노 녹음 → 맞춤', TEAL, { right: '넓이 ' + f1(RES.mono_result.width) + '%', fs: 24 });
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1, 300); tm.render(t, [{ at: c0 + .4, text: 'py -m matchering' }, { at: c0 + 1.4, kind: 'out', text: 'No module named matchering.__main__', color: '#FF8A80' }]);
    pillRender(pA, t, c0 + 2.0, false);
    dropIn(d.b, t, c0 + 3.0, -400, 2); d.draw(t, { reveal: eIO(P(t, c0 + 3.3, c0 + 4.5)) });
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.1, a: 'oops' }, { at: c0 + 4.6, a: 'look' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['설치는'], ['*명령 한 줄*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? 940 : 900, S.V ? 250 : 220, { fs: 30 });
  const rc = box(L.x, S.V ? 880 : 620, S.V ? 940 : 900, 260, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '34px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점 2.5');
  const sr = stars(40, 100, 80, 2, 5, rc), hs = halfStar(40 + 2 * 92, 100, 80, rc);
  const chips = ['GPL-3.0 · 무료', '★ 약 2.7천', 'Windows·macOS·Linux'].map((s, i) => chipAt(s, S.V ? 70 : 1060, (S.V ? 1190 : 340) + i * 90, { fontSize: '30px' }));
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1, 300); tm.render(t, [{ at: c0 + .4, text: 'py -m pip install matchering' }, { at: c0 + 2.0, kind: 'out', text: 'Successfully installed … matchering-2.0.6' }]);
    dropIn(rc, t, c0 + 2.4, -400, -2); sr.render(t, c0 + 2.9, .4); halfIn(hs, t, c0 + 3.7);
    chips.forEach((e, i) => chipIn(e, t, c0 + 3.4 + i * .8));
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c0 + 4.2, a: 'happy' }]);
  };
};
