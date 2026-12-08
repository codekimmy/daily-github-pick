// pedalboard (2026-12-06 픽, 2026-12-06 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES(= demo/results.json 시연 측정값)·WAVE(소리 최고점)·PITCH(목소리 높이)·SPEC(높낮이별 에너지)·LEVEL(소리 크기)만 씀
//   WAVE·PITCH·SPEC·LEVEL 은 pedalboard 가 실제로 만든 결과 소리 파일(demo/work/out/)에서 mkdata.py 가 잰 값
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '소리 효과 페달 발판' — 가상 목소리가 효과 페달(울림·높이·소리 크기)을 차례로 거치면서 바뀜
// 이 편에서 새로 만든 연출: 소리 모양 카드(waveCard — 실제 결과 파일의 소리 최고점 막대, 초 눈금·빨간 자르는 선·주황 여운 구간)
//   · 효과 페달(pedal — 발로 밟는 이펙터 상자, 켜지면 불이 들어옴) + 페달 줄(소리 점이 케이블을 따라 지나감)
//   · 높이 선 그래프(pitchGraph — 0.05초마다 목소리 높이 점) · 높낮이 막대(specBars — 낮은 소리 → 높은 소리 28칸, 3.4kHz 선)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, icon, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-06 클라우드 시연 결과(운영자 직접 검증 아님) · 목소리·기타 소리는 모두 시연용 가상 자료',
  '원본 녹음은 따로 보관하고, 결과는 귀로 직접 들어 확인 · 남의 목소리를 흉내 내 속이는 데 쓰지 않기'];
const f1 = v => Number(v).toFixed(1), f2 = v => Number(v).toFixed(2);
const O = RES.orig, FX = RES.fx, LG = RES.long;
const lsec = k => Number(LG[k].line.split(', ').pop().split('초')[0]);   // 60분 녹음: 예제 파일이 찍은 처리 시간
const PMIN = Math.min(...Object.values(FX).map(v => v.proc_sec)), PMAX = Math.max(...Object.values(FX).map(v => v.proc_sec));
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
const GREY = '#C9C0AE', TEAL = '#1E8FB8', PURPLE = '#8A4FD8';
const STEP = .08;   // WAVE 한 칸 = 0.08초

// 소리 모양 카드: 위 이름 띠 + 소리 최고점 막대(위아래 대칭). secFull = 카드 너비에 해당하는 초(여러 카드를 같은 눈금으로)
// draw(t, { reveal: 0~1, cut: 초(빨간 세로선, 그 뒤는 그리지 않음), tailFrom: 초(그 뒤 막대는 주황), play: 초(재생 위치) })
function waveCard(x, y, w, h, arr, name, o = {}) {
  const bh = 50, b = box(x, y, w, h + bh, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }, o.par);
  const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: bh + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: o.band || '#E3EDF8', fontSize: (o.fs || 25) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b);
  if (o.badge) el('span', null, { background: o.badgeCol || C.ink, color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (o.fs || 25) - 4 + 'px' }, bar, o.badge);
  el('span', null, {}, bar, M.esc(name));
  const sec = el('span', null, { marginLeft: 'auto', color: '#555' }, bar, o.sec != null ? f1(o.sec) + '초' : '');
  const cv = el('canvas', null, { position: 'absolute', left: '0', top: bh + 'px' }, b); cv.width = w - 8; cv.height = h - 8; const g = cv.getContext('2d');
  const full = o.secFull || arr.length * STEP, cw = (w - 40) / (full / STEP);
  return { b, sec, draw(t, d = {}) {
    const W2 = w - 8, H2 = h - 8, mid = H2 / 2; g.clearRect(0, 0, W2, H2);
    g.strokeStyle = '#eee'; g.lineWidth = 2; for (let s = 0; s <= full; s += 5) { const X = 20 + s / STEP * cw; g.beginPath(); g.moveTo(X, 6); g.lineTo(X, H2 - 6); g.stroke(); }
    const rv = d.reveal ?? 1, n = Math.floor(arr.length * rv);
    for (let i = 0; i < n; i++) {
      const s = i * STEP; if (d.cut != null && s >= d.cut) break;
      const v = arr[i] / 99 * (mid - 10); g.fillStyle = d.tailFrom != null && s >= d.tailFrom ? C.orange : (o.col || TEAL);
      g.fillRect(20 + i * cw, mid - v, Math.max(1.5, cw * .7), Math.max(2, v * 2));
    }
    if (d.cut != null && rv > 0) { const X = 20 + d.cut / STEP * cw; g.fillStyle = C.red; g.fillRect(X - 3, 0, 6, H2); }
    if (d.play != null) { const X = 20 + d.play / STEP * cw; g.fillStyle = C.ink; g.fillRect(X - 2, 0, 4, H2); }
  }, xOf: s => x + 4 + 20 + s / STEP * cw };
}
// 효과 페달: 발로 밟는 이펙터 상자 (위 손잡이 2개 + 이름 + 아래 발판), light(0~1)
function pedal(x, y, name, sub, col, o = {}) {
  const w = o.w || 230, h = o.h || 300;
  const b = box(x, y, w, h, 'card', { padding: '0', background: col, overflow: 'hidden' }, o.par);
  const sm = h < 230, nameTop = sm ? 44 : 132;
  const kn = sm ? null : el('div', null, { position: 'absolute', left: '0', right: '0', top: '22px', display: 'flex', justifyContent: 'center', gap: '34px' }, b,
    '<i style="width:54px;height:54px;border-radius:50%;background:#141414;border:4px solid #fff;display:block;position:relative"><b style="position:absolute;left:23px;top:4px;width:5px;height:18px;background:#fff;border-radius:3px"></b></i>'.repeat(2));
  const led = el('div', null, { position: 'absolute', left: (w / 2 - 12) + 'px', top: (sm ? 12 : 96) + 'px', width: '24px', height: '24px', borderRadius: '50%', border: '3px solid #141414', background: '#5a2a1a' }, b);
  el('div', null, { position: 'absolute', left: '0', right: '0', top: nameTop + 'px', textAlign: 'center', fontSize: (o.fs || 40) + 'px', fontWeight: '900', color: '#fff', textShadow: '3px 3px 0 #141414', whiteSpace: 'nowrap' }, b, name);
  if (sub) el('div', null, { position: 'absolute', left: '0', right: '0', top: (nameTop + 10 + (o.fs || 40)) + 'px', textAlign: 'center', fontSize: '22px', fontWeight: '800', color: '#141414', whiteSpace: 'nowrap' }, b, sub);
  el('div', null, { position: 'absolute', left: '26px', right: '26px', bottom: (sm ? 14 : 20) + 'px', height: (h > 260 ? 62 : sm ? 34 : 44) + 'px', borderRadius: '14px', background: '#2b2b2b', border: '4px solid #141414' }, b);
  return { el: b, light(k) { led.style.background = k > .5 ? '#FFE14D' : '#5a2a1a'; led.style.boxShadow = k > .5 ? '0 0 18px 6px rgba(255,225,77,.9)' : 'none'; } };
}
// 높이 선 그래프: series = [[이름, 배열(Hz, 0=소리 없음), 색]], lo~hi Hz. draw(t, { reveal: [0~1, …] })
function pitchGraph(x, y, w, h, series, lo = 50, hi = 200, o = {}) {
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  const cv = el('canvas', null, { position: 'absolute', left: '0', top: '0' }, b); cv.width = w - 8; cv.height = h - 8; const g = cv.getContext('2d');
  const W2 = w - 8, H2 = h - 8, L = 100, R = 20, T = 20, Bm = 30, Y = v => T + (1 - (v - lo) / (hi - lo)) * (H2 - T - Bm);
  return { b, Y: v => y + 4 + Y(v), draw(t, d = {}) {
    g.clearRect(0, 0, W2, H2); g.font = '800 22px "Noto Sans CJK KR"'; g.fillStyle = '#777';
    for (let v = lo; v <= hi; v += 25) { g.strokeStyle = '#eee'; g.lineWidth = 2; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(W2 - R, Y(v)); g.stroke(); g.fillText(v + 'Hz', 10, Y(v) + 8); }
    series.forEach(([nm, arr, col], k) => {
      const rv = (d.reveal || [])[k] ?? 0, n = Math.floor(arr.length * rv), dx = (W2 - L - R) / arr.length;
      g.fillStyle = col; for (let i = 0; i < n; i++) if (arr[i] > lo && arr[i] < hi) { g.beginPath(); g.arc(L + i * dx, Y(arr[i]), 5, 0, 7); g.fill(); }
    });
  } };
}
// 높낮이 막대: 낮은 소리(왼쪽) → 높은 소리(오른쪽) 28칸, 값 dB(0 = 가장 큼, -60 아래는 안 보임). draw(t, { from: 배열, to: 배열, k: 0~1 바뀌는 정도, reveal })
function specBars(x, y, w, h, edges, o = {}) {
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  const cv = el('canvas', null, { position: 'absolute', left: '0', top: '0' }, b); cv.width = w - 8; cv.height = h - 8; const g = cv.getContext('2d');
  const W2 = w - 8, H2 = h - 8, Bm = 50, n = edges.length - 1, bw = (W2 - 40) / n, xOfHz = hz => 20 + Math.log(hz / edges[0]) / Math.log(edges[n] / edges[0]) * (W2 - 40);
  return { b, draw(t, d = {}) {
    g.clearRect(0, 0, W2, H2); const k = d.k ?? 0, rv = d.reveal ?? 1;
    for (let i = 0; i < n * rv; i++) {
      const v = lerp(d.from[i], (d.to || d.from)[i], k), hh = Math.max(0, (v + 60) / 60) * (H2 - Bm - 20);
      g.fillStyle = edges[i] >= (d.cutHz || 1e9) ? (k > .5 ? GREY : C.orange) : TEAL; g.fillRect(20 + i * bw + 3, H2 - Bm - hh, bw - 6, hh);
    }
    if (d.cutHz) { const X = xOfHz(d.cutHz); g.setLineDash([14, 10]); g.strokeStyle = C.red; g.lineWidth = 5; g.beginPath(); g.moveTo(X, 10); g.lineTo(X, H2 - Bm); g.stroke(); g.setLineDash([]);
      g.fillStyle = C.red; g.font = '900 24px "Noto Sans CJK KR"'; g.fillText((d.cutHz / 1000).toFixed(1) + 'kHz', X + 10, 36); }
    g.fillStyle = '#555'; g.font = '800 22px "Noto Sans CJK KR"'; g.fillText('낮은 소리', 20, H2 - 14); g.fillText('높은 소리', W2 - 120, H2 - 14);
  } };
}
// 소리 크기 막대 그래프 (0.1초마다 RMS dBFS, -60~0)
function levelGraph(x, y, w, h, arr, col, o = {}) {
  const cv = el('canvas', null, { position: 'absolute', left: x + 'px', top: y + 'px' }, o.par); cv.width = w; cv.height = h; const g = cv.getContext('2d');
  return { el: cv, draw(t, d = {}) {
    g.clearRect(0, 0, w, h); const n = Math.floor(arr.length * (d.reveal ?? 1)), bw = w / arr.length;
    for (let i = 0; i < n; i++) { const hh = Math.max(0, (arr[i] + 60) / 60) * h; g.fillStyle = col; g.fillRect(i * bw, h - hh, Math.max(1, bw - 1), hh); }
    if (d.avg != null) { const Y = h - (d.avg + 60) / 60 * h; g.setLineDash([12, 8]); g.strokeStyle = C.red; g.lineWidth = 4; g.beginPath(); g.moveTo(0, Y); g.lineTo(w, Y); g.stroke(); g.setLineDash([]); }
  } };
}
// 가로 막대 (시간 비교): rows = [[이름, 값, 색]], max = 막대 끝 값
function hbars(x, y, w, rows, max, fmt, o = {}) {
  const rh = o.rh || 86, b = box(x, y, w, rows.length * rh + 40, 'card', { padding: '0' }, o.par);
  const items = rows.map(([nm, v, col], i) => {
    label(26, 26 + i * rh, nm, 32, b);
    const bar = el('div', null, { position: 'absolute', left: '230px', top: (26 + i * rh) + 'px', height: '48px', width: '0px', background: col, border: '3px solid #141414', borderRadius: '10px' }, b);
    const num = label(240, 30 + i * rh, '', 32, b);
    return { bar, num, v };
  });
  const bw = w - 230 - 200;
  return { b, draw(t, ats) { items.forEach((it, i) => { const k = eOut(P(t, ats[i], ats[i] + 1.6)), ww = Math.max(6, bw * Math.min(1, it.v / max) * k); it.bar.style.width = ww + 'px'; it.bar.style.opacity = t >= ats[i] ? 1 : 0;
    it.num.style.left = (230 + ww + 16) + 'px'; it.num.textContent = t >= ats[i] ? fmt(it.v * k) : ''; }); } };
}

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 원본 소리 카드 + 효과 페달 8개가 한 묶음으로 → 다람쥐 높이 96.5 → 146.5Hz → 처리 시간 범위 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['목소리', '21.8초에'], ['효과', '*8가지*']]), caption(c1 - .1, c2 - .3, [['다람쥐', '효과', '→'], ['높이', '*146.5Hz*']]), caption(c2 - .06, null, [['효과', '하나에'], ['*1초*', '안 걸림']])];
  const wc = waveCard(110, 330, 760, 230, WAVE['원본'], '가상목소리.wav', { sec: O.sec, badge: '원본', badgeCol: C.red, secFull: 22 });
  const names = ['동굴', '메아리', '전화기', '라디오', '다람쥐', '굵은목소리', '로봇', '다듬기'], cols = ['#5B6CD9', '#2FA3C7', '#3E9E64', '#C98A2B', '#E5482D', '#7A4B2A', '#8A4FD8', '#18A058'];
  const ped = names.map((n, i) => pedal(110 + (i % 4) * 190, 610 + Math.floor(i / 4) * 160, n, '', cols[i], { w: 170, h: 140, fs: n.length > 3 ? 24 : 32 }));
  const pc = box(940, 330, 660, 300, 'card', { padding: '26px 34px' });
  label(34, 22, '목소리 높이 (가운데 값)', 30, pc, { color: '#555' });
  const nA = big(34, 80, '96.5Hz', 76, pc, C.ink), ar = label(330, 96, '→', 64, pc, { color: C.orange }), nB = big(400, 80, '96.5', 76, pc);
  const lab = label(34, 200, '다람쥐 효과 (+7음) · 길이 그대로', 30, pc, { color: '#555' });
  const st = stamp(f2(PMIN) + '~' + f2(PMAX) + '초', 1040, 720, 64);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(wc.b, t, c0 + .1, -500, -2); wc.draw(t, { reveal: eIO(P(t, c0 + .4, c0 + 2.2)) });
    ped.forEach((p, i) => { dropIn(p.el, t, c0 + 1.2 + i * .16, -400, (i % 2 ? 4 : -4)); p.light(t > c0 + 2.6 + i * .16 ? 1 : 0); });
    dropIn(pc, t, c1 - .1, -500, 2); nB.style.opacity = fadeIn(t, c1 + .5); ar.style.opacity = fadeIn(t, c1 + .5); lab.style.opacity = fadeIn(t, c1 + .3);
    count(nB, t, c1 + .5, FX['다람쥐'].f0, 1.6, v => f1(v) + 'Hz', O.f0);
    st.render(t, c2 + 1.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.4, a: 'point', dir: 'left' }, { at: c1 + 2.2, a: 'nod' }, { at: c2 + 1.0 - .35, a: 'stamp' }]);
  };
};
// ---- 타이틀: 이름 + 칩 + 별점 + 흐름(원본 → 페달 3개 → 결과) ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.06');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', whiteSpace: 'nowrap' }, null, 'pedalboard<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/spotify/pedalboard', 110, 'mono'], ['★ 약 6.4천', 640, ''], ['GPL-3.0 · 무료', 840, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '440px', fontSize: '25px' }, null, c[0]));
  const rc = box(1180, 190, 420, 290, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 62, 3, 5, rc);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '186px', fontSize: '56px', fontWeight: '900' }, rc, '3 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 560, 1490, 340, 'card', { padding: '0' });
  const w1 = waveCard(30, 70, 360, 170, WAVE['원본'], '원본', { par: fl, sec: O.sec, fs: 22, secFull: 25 });
  const ps = [['울림', '#5B6CD9'], ['높이', '#E5482D'], ['크기', '#18A058']].map(([n, c], i) => pedal(440 + i * 190, 60, n, '', c, { par: fl, w: 160, h: 220, fs: 34 }));
  const w2 = waveCard(1040, 70, 410, 170, WAVE['동굴'], '결과 (동굴)', { par: fl, sec: FX['동굴'].sec, fs: 22, band: '#E2F3EA', secFull: 25 });
  const cable = el('div', null, { position: 'absolute', left: '400px', right: '440px', top: '170px', height: '8px', background: '#141414', zIndex: '-1' }, fl);
  const dot = el('div', null, { position: 'absolute', left: '0', top: '154px', width: '40px', height: '40px', borderRadius: '50%', background: C.yellow, border: '4px solid #141414', zIndex: '3' }, fl);
  const free = stamp('무료', 1450, 820, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); tf(tag, 0, 0, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => chipIn(c, t, c0 + 1.2 + i * .8));
    dropIn(rc, t, c1 - .1, -400, 3); sr.render(t, c1 + .4, .4); score.style.opacity = fadeIn(t, c1 + 1.8);
    upIn(fl, t, c2 - .2, 400); w1.draw(t, { reveal: eIO(P(t, c2 + .2, c2 + 1.2)) });
    const k = P(t, c2 + 1.3, c2 + 4.3); dot.style.left = lerp(380, 1030, eIO(k)) + 'px'; dot.style.opacity = k > 0 && k < 1 ? 1 : 0;
    ps.forEach((p, i) => p.light(k > (i + 1) / 4 ? 1 : 0)); w2.draw(t, { reveal: eIO(P(t, c2 + 4.2, c2 + 5.2)) });
    free.render(t, c2 + 5.4);
    nb.render(t, [{ at: c0 + .6, a: 'enter' }, { at: c0 + 1.3, a: 'wave' }, { at: c1 + 1.6, a: 'nod' }, { at: c2 + 4.4, a: 'happy' }]);
  };
};
// ---- 01 무엇인가: 페달 발판 크게 (울림·높이·크기) → 소리 점이 케이블 따라 지나감 → 명령어 ✗ / 예제 파일 ✓ → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['pedalboard', '='], ['*소리 효과*', '페달 발판']], [['녹음이', '페달을'], ['*차례로*', '지나감']], [['명령어', '없음', '→'], ['*예제 파일*로 씀']], [['별', '약', '6.4천'], ['*무료*', '라이선스']]]);
  const board = box(110, 330, 1490, 420, 'card', { padding: '0', background: '#3a3a3a' });
  const cable = el('div', null, { position: 'absolute', left: '40px', right: '40px', top: '200px', height: '10px', background: '#141414' }, board);
  const inn = label(30, 150, '🎤 녹음', 30, board, { color: '#fff' }), outl = label(1300, 150, '결과 🔊', 30, board, { color: '#fff' });
  const ps = [['울림', 'Reverb · Delay', '#5B6CD9'], ['높이', 'PitchShift', '#E5482D'], ['크기', 'Compressor · Gain', '#18A058']].map(([n, s, col], i) => pedal(240 + i * 350, 60, n, s, col, { par: board, w: 290, h: 300 }));
  const dot = el('div', null, { position: 'absolute', left: '0', top: '184px', width: '44px', height: '44px', borderRadius: '50%', background: C.yellow, border: '4px solid #141414', zIndex: '3' }, board);
  const pA = pill('✗ 명령어 (pedalboard ○○○)', false, 110, 790, 520, 66), pB = pill('✓ 예제 파일 소리효과.py', true, 660, 790, 520, 66);
  const chips = [['★ 약 6.4천', 110], ['GPL-3.0 · 무료', 330], ['0.9.26 (2026-10-07)', 600], ['Spotify', 950]].map(([s, x]) => chipAt(s, x, 880));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(board, t, c[0] + .1, -500, -1);
    ps.forEach((p, i) => dropIn(p.el, t, c[0] + .8 + i * .9, -300, i % 2 ? 3 : -3));
    const k = P(t, c[1] + .3, c[1] + 4.3); dot.style.left = lerp(150, 1290, eIO(k)) + 'px'; dot.style.opacity = t > c[1] + .3 ? 1 : 0;
    ps.forEach((p, i) => p.light(t > c[1] && k > (i + .6) / 3.4 ? 1 : 0));
    const hide = 1 - eIO(P(t, c[2] - .2, c[2] + .3)) * .55; board.style.opacity = t > c[0] + .1 ? hide : 0;
    pillRender(pA, t, c[2] + .3, false); pillRender(pB, t, c[2] + 1.3, true);
    chips.forEach((e, i) => chipIn(e, t, c[3] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.4, a: 'point', dir: 'left' }, { at: c[2] + .5, a: 'oops' }, { at: c[2] + 1.6, a: 'nod' }]);
  };
};
// ---- 02 설치: 파이썬 카드 → pip 타이핑 → 1.18초·1개 → .bat 카드 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['준비물:'], ['*파이썬*', '하나']], [['명령', '*한 줄*로'], ['설치']], [['*' + f2(RES.install_sec) + '초*', '·'], ['함께 설치 1개']], [['끌어다', '놓는'], ['*.bat* 파일']]]);
  const py = box(110, 340, 470, 250, 'card', { padding: '30px 36px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '14px' }, py, '① 파이썬 3 (무료)');
  el('div', 'mono', { fontSize: '25px', lineHeight: '1.6', color: '#333' }, py, 'winget install<br>Python.Python.3.13');
  const tm = term(640, 340, 980, 330, { fs: 27 });
  const nS = big(660, 720, '0.00초', 90), lab = label(1010, 745, '함께 설치되는 프로그램 1개 (numpy) · ' + f1(RES.install_mb) + 'MB', 30);
  const note = label(660, 860, '※ 리눅스 화면 · Windows 실행 확인 전', 26, null, { color: '#777' });
  const bat = box(110, 650, 470, 250, 'card', { padding: '26px 32px', background: '#FFF6D6' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '10px' }, bat, '② 소리효과.bat');
  el('div', null, { fontSize: '25px', fontWeight: '700', lineHeight: '1.5' }, bat, '녹음 파일을 끌어다 놓기<br>→ 번호 고르기 (1 동굴 … 9 빠르게)<br>→ 같은 폴더에 결과');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(py, t, c[0] + .2, -500, -2);
    upIn(tm.el, t, c[1] - .1, 400);
    tm.render(t, [{ at: c[1] + .4, text: 'py -m pip install pedalboard' }, { at: c[2] - .3, kind: 'out', text: 'Successfully installed', color: '#3DDC84' }, { at: c[2] - .1, kind: 'out', text: 'numpy-2.5.5 pedalboard-0.9.26', color: '#3DDC84' }]);
    nS.style.opacity = fadeIn(t, c[2] + .2); count(nS, t, c[2] + .2, RES.install_sec, 1.6, v => f2(v) + '초');
    lab.style.opacity = fadeIn(t, c[2] + 1.2); note.style.opacity = fadeIn(t, c[2] + 3.5);
    dropIn(bat, t, c[3] + .1, -500, 2);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 03 시연 ①: 원본 21.8초 → 동굴 24.6초(주황 여운) → 그냥 넣으면 21.8초에서 끊김(빨간 선 + 펜) → 메아리 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i)), F = 26;
  const caps = capsOf(S, [[['가상', '목소리'], ['*21.8초*']], [['동굴', '→'], ['*' + f1(FX['동굴'].sec) + '초*', '(여운 포함)']], [['그냥', '넣으면'], ['*끝 울림*이', '끊김']], [['메아리', '→'], ['*0.35초*마다']]]);
  const wO = waveCard(110, 330, 1260, 140, WAVE['원본'], '가상목소리.wav', { sec: O.sec, badge: '원본', badgeCol: C.red, secFull: F });
  const wC = waveCard(110, 530, 1260, 140, WAVE['동굴'], '동굴 (예제 파일)', { sec: FX['동굴'].sec, badge: '결과', badgeCol: C.green, band: '#E2F3EA', secFull: F });
  const wP = waveCard(110, 730, 1260, 140, WAVE['동굴_그냥'], '동굴 (pedalboard에 그냥 넣음)', { sec: RES.tail.plain_sec, badge: '결과', badgeCol: '#777', band: '#F2F2F2', secFull: F });
  const wE = waveCard(110, 730, 1260, 140, WAVE['메아리'], '메아리 (예제 파일)', { sec: FX['메아리'].sec, badge: '결과', badgeCol: C.green, band: '#E2F3EA', secFull: F });
  const st = stamp(f2(FX['동굴'].proc_sec) + '초', 1400, 590, 50);
  const hn = hand('여기서 끊김', 1150, 890, 40, -4);
  const cx = wP.xOf(RES.tail.plain_sec); const pe = pen(ellipsePath(cx, 800, 90, 70));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(wO.b, t, c[0] + .1, -400, -1); wO.draw(t, { reveal: eIO(P(t, c[0] + .4, c[0] + 2.4)) });
    dropIn(wC.b, t, c[1] - .1, -400, 1); wC.draw(t, { reveal: eIO(P(t, c[1] + .3, c[1] + 2.5)), tailFrom: O.sec });
    st.render(t, c[1] + 2.8);
    const gone = eIO(P(t, c[3] - .3, c[3] + .2));
    wP.b.style.opacity = t > c[2] - .1 ? 1 - gone : 0; if (t > c[2] - .1) dropIn(wP.b, t, c[2] - .1, -300, 0, 1 - gone);
    wP.draw(t, { reveal: eIO(P(t, c[2] + .3, c[2] + 2.3)), cut: RES.tail.plain_sec });
    pe.set(eOut(P(t, c[2] + 2.6, c[2] + 3.4)) * (1 - gone)); hn.render(t, c[2] + 3.2, .6, c[3] - .3);
    dropIn(wE.b, t, c[3] + .1, -300, 1); wE.draw(t, { reveal: eIO(P(t, c[3] + .4, c[3] + 2.4)), tailFrom: O.sec });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.45, a: 'stamp' }, { at: c[2] + 2.6, a: 'oops' }, { at: c[3] + 2.2, a: 'nod' }]);
  };
};
// ---- 04 시연 ②: 높이 그래프 — 원본(청록) → 다람쥐(빨강, 위로) → 굵은(갈색, 아래로) + 숫자 + 길이 알약 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['목소리', '*높이*만'], ['바꿈']], [['다람쥐', '→'], ['*' + f1(FX['다람쥐'].f0) + 'Hz*']], [['굵은', '목소리', '→'], ['*' + f1(FX['굵은목소리'].f0) + 'Hz*']], [['길이는', '그대로'], ['*' + f1(O.sec) + '초*']]]);
  const g = pitchGraph(110, 330, 1050, 560, [['원본', PITCH['원본'], TEAL], ['다람쥐', PITCH['다람쥐'], C.red], ['굵은목소리', PITCH['굵은목소리'], '#7A4B2A']], 50, 200);
  const rows = [['원본', O.f0, TEAL, ''], ['다람쥐 (+7음)', FX['다람쥐'].f0, C.red, f2(FX['다람쥐'].proc_sec) + '초'], ['굵은목소리 (−5음)', FX['굵은목소리'].f0, '#7A4B2A', f2(FX['굵은목소리'].proc_sec) + '초']];
  const cards = rows.map(([n, v, col, s], i) => { const b = box(1200, 330 + i * 160, 400, 140, 'card', { padding: '16px 24px', borderLeft: '16px solid ' + col });
    label(24, 14, n, 28, b, { color: '#555' }); const num = label(24, 56, '', 52, b); if (s) label(260, 74, s, 26, b, { color: '#777' }); return { b, num, v }; });
  const pA = pill('✓ 길이 ' + f1(FX['다람쥐'].sec) + '초 그대로', true, 1200, 830, 400, 60);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(g.b, t, c[0] + .1, -500, -1);
    g.draw(t, { reveal: [eIO(P(t, c[0] + .5, c[0] + 2.8)), eIO(P(t, c[1] + .3, c[1] + 2.6)), eIO(P(t, c[2] + .3, c[2] + 2.6))] });
    const ats = [c[0] + 1.0, c[1] + .4, c[2] + .4];
    cards.forEach((k, i) => { slideIn(k.b, t, ats[i] - .2, 300); count(k.num, t, ats[i], k.v, 1.6, v => f1(v) + 'Hz', i ? O.f0 : 0); });
    pillRender(pA, t, c[3] + .3, true);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.2, a: 'happy' }, { at: c[2] + 1.2, a: 'look' }, { at: c[3] + .5, a: 'nod' }]);
  };
};
// ---- 05 시연 ③: 높낮이 막대 — 원본 → 전화기(3.4kHz 위가 사라짐) + 숫자 → 라디오 소리 모양 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['전화기', '='], ['*휴대폰 압축*', '(GSM)']], [['높은', '소리'], ['*' + f2(O.hi) + '%* →', f2(FX['전화기'].hi) + '%']], [['라디오', '→'], ['좁고', '*지직*']]]);
  const sp = specBars(110, 330, 1000, 480, SPEC.edges);
  const tag = label(130, 830, '', 30, null, {});
  const nb2 = box(1160, 330, 440, 280, 'card', { padding: '24px 30px' });
  label(30, 20, '3.4kHz 위 소리 비율', 28, nb2, { color: '#555' });
  const nA = big(30, 70, f2(O.hi) + '%', 70, nb2, C.ink), nB = big(30, 160, '', 70, nb2);
  const wR = waveCard(1160, 650, 440, 150, WAVE['라디오'], '라디오', { fs: 22, badge: '결과', badgeCol: C.green, band: '#E2F3EA', secFull: 22 });
  const st = stamp(f2(FX['라디오'].proc_sec) + '초', 1440, 840, 46);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sp.b, t, c[0] + .1, -500, -1);
    const k = eIO(P(t, c[1] + .3, c[1] + 2.0)), kr = eIO(P(t, c[2] + .2, c[2] + 1.6));
    const to = t < c[2] ? SPEC['전화기'] : SPEC['라디오'], from = t < c[2] ? SPEC['원본'] : SPEC['전화기'];
    sp.draw(t, { from: t < c[2] ? SPEC['원본'] : SPEC['전화기'], to: t < c[2] ? SPEC['전화기'] : SPEC['라디오'], k: t < c[2] ? k : kr, reveal: eIO(P(t, c[0] + .4, c[0] + 2.0)), cutHz: t > c[0] + 2.2 ? 3400 : null });
    tag.textContent = t < c[1] ? '원본' : t < c[2] ? '원본 → 전화기' : '전화기 → 라디오'; tag.style.opacity = fadeIn(t, c[0] + .6);
    slideIn(nb2, t, c[1] - .1, 300); nB.style.opacity = fadeIn(t, c[1] + .4); count(nB, t, c[1] + .4, FX['전화기'].hi, 1.6, v => '→ ' + f2(v) + '%', O.hi);
    dropIn(wR.b, t, c[2] + .1, -300, 2); wR.draw(t, { reveal: eIO(P(t, c[2] + .4, c[2] + 2.0)) }); st.render(t, c[2] + 2.4);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[1] + 2.4, a: 'nod' }, { at: c[2] + 2.05, a: 'stamp' }]);
  };
};
// ---- 06 시연 ④: 소리 크기 그래프 원본(회색) → 다듬기(초록) 평균선이 올라감 + 5.6dB → 빠르기: 막대 21.8 → 14.5초 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2].map(i => S.cue(i)), dd = FX['다듬기'].rms - O.rms;
  const caps = capsOf(S, [[['다듬기', '='], ['잡음 문', '+', '*크기 고르게*']], [['평균', '크기'], ['*+' + f1(dd) + 'dB*']], [['1.5배', '빠르게'], ['*' + f1(RES.speed.sec) + '초*', '· 높이 그대로']]]);
  const gb = box(110, 330, 1000, 340, 'card', { padding: '0', overflow: 'hidden' });
  const gO = levelGraph(20, 20, 952, 290, LEVEL['원본'], GREY, { par: gb }), gD = levelGraph(20, 20, 952, 290, LEVEL['다듬기'], 'rgba(24,160,88,.75)', { par: gb });
  const lab = label(130, 690, '', 28, null, { color: '#555' });
  const ps = [['문', '#3E9E64'], ['누르기', '#2FA3C7'], ['키우기', '#C98A2B']].map(([n, col], i) => pedal(1160 + i * 150, 330, n, '', col, { w: 140, h: 170, fs: 26 }));
  const nb3 = box(1160, 530, 440, 140, 'card', { padding: '18px 26px' });
  label(26, 14, '평균 크기 (RMS)', 26, nb3, { color: '#555' }); const nD = label(26, 54, '', 48, nb3);
  const bO = box(110, 760, 1000 * 1, 70, 'card', { padding: '0', background: GREY }), bS = box(110, 850, 1000 * RES.speed.sec / O.sec, 70, 'card', { padding: '0', background: C.orange });
  const lO = label(1130, 772, f1(O.sec) + '초 원본', 30), lS = label(0, 862, '', 30);
  const pH = pill('✓ 높이 ' + f1(O.f0) + ' → ' + f1(RES.speed.f0) + 'Hz', true, 1300, 852, 300, 60);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const vis = 1 - eIO(P(t, c[2] - .3, c[2] + .2)) * .6;
    dropIn(gb, t, c[0] + .1, -400, -1, vis); gO.draw(t, { reveal: eIO(P(t, c[0] + .4, c[0] + 2.0)), avg: O.rms });
    gD.draw(t, { reveal: eIO(P(t, c[1] + .1, c[1] + 1.8)), avg: t > c[1] + 1.8 ? FX['다듬기'].rms : null }); gD.el.style.opacity = t > c[1] ? 1 : 0;
    lab.textContent = t < c[1] ? '회색 = 원본 · 0.1초마다 소리 크기' : '회색 = 원본 · 초록 = 다듬기'; lab.style.opacity = fadeIn(t, c[0] + .6) * vis;
    ps.forEach((p, i) => { dropIn(p.el, t, c[0] + 1.0 + i * .8, -300, 0, vis); p.light(t > c[0] + 1.4 + i * .8 ? 1 : 0); });
    slideIn(nb3, t, c[1] - .1, 300, vis); count(nD, t, c[1] + .4, FX['다듬기'].rms, 1.6, v => f1(v) + 'dB', O.rms);
    upIn(bO, t, c[2] + .1, 200); upIn(lO, t, c[2] + .3, 100);
    const k = eOut(P(t, c[2] + .8, c[2] + 2.6)); bS.style.width = lerp(1000, 1000 * RES.speed.sec / O.sec, k) + 'px'; upIn(bS, t, c[2] + .6, 200);
    lS.style.left = (110 + lerp(1000, 1000 * RES.speed.sec / O.sec, k) + 20) + 'px'; lS.textContent = f1(lerp(O.sec, RES.speed.sec, k)) + '초 · 1.5배'; lS.style.opacity = fadeIn(t, c[2] + .8);
    pillRender(pH, t, c[2] + 3.0, true);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.0, a: 'nod' }, { at: c[2] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 3.2, a: 'happy' }]);
  };
};
// ---- 07 시연 ⑤: 60분 녹음 가로 막대(다듬기·동굴·다람쥐) → 파일 종류 알약 mp3 ✓ / m4a ✗ ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['60분', '녹음'], ['다듬기', '*' + f1(lsec('다듬기')) + '초*']], [['다람쥐는'], ['*' + f1(lsec('다람쥐')) + '초*']], [['mp3', '*✓*', '·'], ['m4a', '*✗*']]]);
  const file = box(110, 330, 360, 200, 'card', { padding: '26px 30px', background: '#FFF6D6' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, file, '가상60분녹음.wav'); el('div', null, { fontSize: '28px', fontWeight: '800', color: '#555', marginTop: '14px' }, file, '3,600초 · ' + f1(LG.in_mb) + 'MB');
  const hb = hbars(510, 330, 1090, [['다듬기', lsec('다듬기'), '#18A058'], ['동굴', lsec('동굴'), '#5B6CD9'], ['다람쥐', lsec('다람쥐'), C.red]], 110, v => f1(v) + '초');
  const st = stamp('1분 43초', 1350, 520, 46);
  const pM = pill('✓ mp3 읽기 · mp3로 저장 ' + f1(RES.mp3.out_kb) + 'KB', true, 110, 640, 700, 70), pW = pill('wav로 저장하면 ' + f1(RES.mp3.wav_kb) + 'KB', true, 840, 640, 560, 70);
  const pA = pill('✗ m4a (휴대폰 녹음) — 리눅스에서 못 읽음', false, 110, 740, 900, 70);
  const hn = hand('wav·mp3로 바꿔 넣기', 1040, 750, 40, -4);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(file, t, c[0] + .1, -400, -2);
    const vis = 1 - eIO(P(t, c[2] - .3, c[2] + .2)) * .5;
    upIn(hb.b, t, c[0] + .3, 300, vis); hb.draw(t, [c[0] + .8, c[0] + 2.6, c[1] + .3]);
    st.render(t, c[1] + 2.2, c[2] - .2);
    pillRender(pM, t, c[2] + .3, true); pillRender(pW, t, c[2] + .55, true); pillRender(pA, t, c[2] + 1.6, false); hn.render(t, c[2] + 2.6, .7);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 2.0, a: 'nod' }, { at: c[1] + 1.85, a: 'stamp' }, { at: c[2] + 1.8, a: 'oops' }]);
  };
};
// ---- 08 효과 이름: 명령 창 --목록 → 효과 카드 8장(두 묶음) → 옵션 칩 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['예제', '파일'], ['*효과 이름*']], [['*울림*', '·'], ['*소리 폭*']], [['*목소리*', '·'], ['*크기*']], [['--속도', '·', '--mp3'], ['같은 이름은', '*(2)*']]]);
  const tm = term(110, 330, 700, 160, { fs: 26 });
  const g1 = [['동굴', '넓게 울림', '#5B6CD9'], ['메아리', '0.35초마다', '#2FA3C7'], ['전화기', 'GSM 압축', '#3E9E64'], ['라디오', '좁고 지직', '#C98A2B']];
  const g2 = [['다람쥐', '+7음', '#E5482D'], ['굵은목소리', '−5음', '#7A4B2A'], ['로봇', '떨림+거칢', '#8A4FD8'], ['다듬기', '크기 고르게', '#18A058']];
  const cards = [...g1, ...g2].map(([n, s, col], i) => { const b = box(110 + (i % 4) * 375, 530 + Math.floor(i / 4) * 150, 350, 125, 'card', { padding: '14px 22px', borderLeft: '18px solid ' + col });
    label(22, 10, n, 36, b); label(22, 66, s, 26, b, { color: '#555' }); return b; });
  const chips = [['--속도 1.5 (높이 그대로)', 860], ['--mp3', 1260], ['같은 이름 → (2)', 1400]].map(([s, x], i) => chipAt(s, i === 2 ? 860 : x, i === 2 ? 430 : 350));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1, 300); tm.render(t, [{ at: c[0] + .5, text: 'py 소리효과.py --목록' }, { at: c[0] + 2.0, kind: 'out', text: '효과 이름: 원래대로 동굴 메아리 …' }]);
    cards.forEach((b, i) => { const a = i < 4 ? c[1] + .3 + i * .18 : c[2] + .3 + (i - 4) * .18; dropIn(b, t, a, -300, i % 2 ? 3 : -3); });
    chips.forEach((e, i) => chipIn(e, t, c[3] + .3 + i * .8));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.2, a: 'point', dir: 'left' }, { at: c[2] + 1.2, a: 'happy' }, { at: c[3] + 2.4, a: 'nod' }]);
  };
};
// ---- 09 쓸 곳: 타일 카드 3장 (각각 실제 결과 소리 모양) ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['영상', '내레이션'], ['*크기*', '고르게']], [['숏폼·게임에'], ['*재미있는*', '효과']], [['기타', '연습에'], ['*록 기타*', '효과']]]);
  const items = [['music', '영상 내레이션', '다듬기 · 평균 +' + f1(FX['다듬기'].rms - O.rms) + 'dB', WAVE['다듬기']], ['bolt', '숏폼·게임 영상', '다람쥐 · 전화기 · 로봇', WAVE['다람쥐']], ['music', '기타 연습 녹음', '기타록 · ' + f2(Number(RES.guitar.line.split(', ').pop().split('초')[0])) + '초', WAVE['기타록']]];
  const cards = items.map(([ic, h, s, wv], i) => { const b = box(110 + i * 505, 340, 470, 540, 'card', { padding: '30px' });
    el('div', null, {}, b, iconTile(ic, 96)); label(30, 150, h, 38, b); label(30, 205, s, 27, b, { color: '#555' });
    const w = waveCard(20, 280, 420, 180, wv, i === 2 ? '가상기타_기타록.wav' : '가상목소리_' + (i ? '다람쥐' : '다듬기') + '.wav', { par: b, fs: 20, band: '#E2F3EA', secFull: i === 2 ? 10 : 22 }); return { b, w }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => { dropIn(k.b, t, c[i] + .1, -500, i % 2 ? 2 : -2); k.w.draw(t, { reveal: eIO(P(t, c[i] + .6, c[i] + 2.2)) }); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.0, a: 'happy' }, { at: c[2] + 1.2, a: 'nod' }]);
  };
};
// ---- 10 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(②) + 손글씨 ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(i => S.cue(i));
  const caps = capsOf(S, [[['아쉬운', '점'], ['*네 가지*']], [['명령어·화면', '*없음*']], [['울림', '끝이'], ['*끊김*']], [['m4a', '✗', '·'], ['*덮어쓰기*']], [['소리는'], ['*직접 듣기*']]]);
  const items = [['① 명령어·화면 없음', '파이썬 코드나 예제 파일이 필요함'], ['② 울림 효과 끝이 끊김', '그냥 넣으면 ' + f1(RES.tail.plain_sec) + '초 그대로 → 뒤에 시간 붙이기'],
    ['③ m4a 못 읽음 · 덮어씀', '리눅스 시연 · 같은 이름 파일을 묻지 않고 덮어씀'], ['④ 들리는 느낌은 숫자로 못 잼', '높이·크기만 측정 → 직접 듣고 고르기']];
  const cards = items.map(([h, s], i) => { const b = box(110 + (i % 2) * 750, 340 + Math.floor(i / 2) * 290, 710, 250, 'card', { padding: '30px 36px' });
    label(36, 30, h, 38, b); el('div', null, { position: 'absolute', left: '36px', top: '100px', right: '36px', fontSize: '28px', fontWeight: '700', color: '#444', lineHeight: '1.5' }, b, s); return b; });
  const r = { x: 860 + 355, y: 340 + 125 };
  const pe = pen(ellipsePath(r.x, r.y, 380, 150));
  const hn = hand('뒤에 3초 붙이면 해결', 1080, 610, 38, -4);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => dropIn(b, t, c[i + 1] + .1, -500, i % 2 ? 2 : -2));
    pe.set(eOut(P(t, c[2] + 1.6, c[2] + 2.4))); hn.render(t, c[2] + 2.4, .7);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 1.6, a: 'pen' }, { at: c[3] + .8, a: 'oops' }, { at: c[4] + 1.0, a: 'look' }]);
  };
};
// ---- 정리: 체크리스트 3줄 + 페달 3개 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['오늘', '내용'], ['*정리*']], [['소리 효과', '*페달 발판*']], [['효과', '하나', '*1초*', '안'], ['60분도', f1(lsec('다듬기')) + '초']], [['*예제 파일*로'], ['이름만', '골라', '쓰기']]]);
  const list = box(110, 340, 980, 540, 'card', { padding: '40px 46px' });
  const lines = ['pedalboard = 녹음에 효과 페달을 줄줄이', '효과 하나 ' + f2(PMIN) + '~' + f2(PMAX) + '초 · 60분 다듬기 ' + f1(lsec('다듬기')) + '초', '명령어 없음 → 예제 파일 소리효과.py'];
  const rows = lines.map((s, i) => el('div', null, { position: 'absolute', left: '46px', top: (50 + i * 150) + 'px', right: '40px', fontSize: '36px', fontWeight: '900', display: 'flex', gap: '20px', alignItems: 'center' }, list, `<span style="flex:none;width:58px;height:58px;border-radius:14px;background:${C.green};color:#fff;display:flex;align-items:center;justify-content:center;font-size:40px">✓</span><span>${M.esc(s)}</span>`));
  const ps = [['울림', '#5B6CD9'], ['높이', '#E5482D'], ['크기', '#18A058']].map(([n, col], i) => pedal(1130 + (i % 2) * 245, 340 + Math.floor(i / 2) * 290, n, '', col, { w: 220, h: 250, fs: 40 }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(list, t, c[0] + .2, -500, -1);
    rows.forEach((r, i) => slideIn(r, t, c[i + 1] + .2, -200));
    ps.forEach((p, i) => { dropIn(p.el, t, c[1] + .4 + i * .8, -400, i % 2 ? 3 : -3); p.light(t > c[1] + 1.0 + i * .8 ? 1 : 0); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.2, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'pedalboard · 소리 효과 페달 발판', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940 } : { x: 110, w: 1480 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['내 목소리가'], ['*다람쥐* 목소리로?']] : [['내', '목소리가'], ['*다람쥐*', '목소리로?']]);
  const wO = waveCard(L.x, S.V ? 560 : 340, S.V ? 940 : 1000, S.V ? 300 : 250, WAVE['원본'], '가상목소리.wav · ' + f1(O.sec) + '초', { badge: '원본', badgeCol: C.red, secFull: 22 });
  const ped = pedal(S.V ? 380 : 1200, S.V ? 1000 : 340, '다람쥐', '+7음', C.red, { w: 320, h: 330, fs: 46 });
  const q = big(S.V ? 760 : 1250, S.V ? 1080 : 720, '?', 150);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    dropIn(wO.b, t, c0 + .1, -500, -2); wO.draw(t, { reveal: eIO(P(t, c0 + .5, c0 + 2.3)) });
    dropIn(ped.el, t, c0 + 1.4, -500, 4); ped.light(t > c0 + 2.6 ? 1 : 0); q.style.opacity = fadeIn(t, c0 + 2.8);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c0 + 3.0, a: 'point', dir: S.V ? 'left' : 'left' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['Spotify의'], ['*무료* 소리 효과']] : [['Spotify가', '만든'], ['*무료*', '소리 효과']]), caption(c1 - .1, null, S.V ? [['*' + f2(FX['다람쥐'].proc_sec) + '초* 만에'], ['높이 +50Hz']] : [['*' + f2(FX['다람쥐'].proc_sec) + '초*', '만에'], ['목소리', '높이', '+50Hz']])];
  const word = el('div', null, { position: 'absolute', left: L.x + 'px', top: (S.V ? 540 : 330) + 'px', fontSize: (S.V ? 120 : 130) + 'px', fontWeight: '900', letterSpacing: '-5px', whiteSpace: 'nowrap' }, null, 'pedalboard<span style="color:#FF5A1F">.</span>');
  const g = pitchGraph(L.x, S.V ? 760 : 500, S.V ? 940 : 1000, S.V ? 600 : 420, [['원본', PITCH['원본'], TEAL], ['다람쥐', PITCH['다람쥐'], C.red]], 50, 200);
  const nA = big(S.V ? 70 : 1150, S.V ? 1390 : 520, '', S.V ? 76 : 70);
  const st = stamp(f2(FX['다람쥐'].proc_sec) + '초', S.V ? 640 : 1300, S.V ? 1400 : 700, 56);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const wi = popIn(t, c0 + .2, .6), gone = eIO(P(t, c1 - .3, c1 + .2)); tf(word, 0, (1 - wi) * 80 - gone * 60, 1, 0, (wi > 0 ? Math.min(1, wi * 2) : 0) * (1 - gone));
    dropIn(g.b, t, c1 + .1, -500, -1); g.draw(t, { reveal: [eIO(P(t, c1 + .4, c1 + 1.6)), eIO(P(t, c1 + 1.6, c1 + 3.0))] });
    nA.style.opacity = fadeIn(t, c1 + 1.6); count(nA, t, c1 + 1.6, FX['다람쥐'].f0, 1.6, v => f1(v) + 'Hz', O.f0);
    st.render(t, c1 + 3.6);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'wave' }, { at: c1 + 2.4, a: 'happy' }, { at: c1 + 3.6 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['동굴·전화기'], ['*로봇*까지']] : [['동굴', '·', '전화기', '·'], ['*로봇*까지']]), caption(c1 - .1, null, S.V ? [['60분 녹음'], ['다듬기 *' + f1(lsec('다듬기')) + '초*']] : [['60분', '녹음'], ['다듬기', '*' + f1(lsec('다듬기')) + '초*']])];
  const names = [['동굴', '#5B6CD9'], ['메아리', '#2FA3C7'], ['전화기', '#3E9E64'], ['라디오', '#C98A2B'], ['굵은목소리', '#7A4B2A'], ['로봇', '#8A4FD8']];
  const cw = S.V ? 300 : 470, ch = S.V ? 250 : 200;
  const cards = names.map(([n, col], i) => { const cols = S.V ? 3 : 3, x = L.x + (i % cols) * (cw + 20), y = (S.V ? 540 : 340) + Math.floor(i / cols) * (ch + 20);
    const b = box(x, y, cw, ch, 'card', { padding: '0', overflow: 'hidden' }); el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: '54px', background: col, color: '#fff', fontSize: '30px', fontWeight: '900', padding: '6px 18px', borderBottom: '3px solid #141414' }, b, n);
    const w = waveCard(0, 54, cw - 8, ch - 110, WAVE[n], '', { par: b, secFull: 25, fs: 1 }); w.b.style.border = 'none'; w.b.style.boxShadow = 'none';
    return { b, w }; });
  const file = box(L.x, S.V ? 1110 : 340, S.V ? 940 : 1480, S.V ? 330 : 470, 'card', { padding: '30px 40px', background: '#FFF6D6' });
  label(40, 30, '가상60분녹음.wav · 3,600초', S.V ? 40 : 46, file); const nT = big(40, S.V ? 110 : 140, '', S.V ? 110 : 140, file);
  label(40, S.V ? 250 : 340, '다듬기 효과 · CPU 4개 클라우드', 32, file, { color: '#555' });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const gone = S.V ? 0 : eIO(P(t, c1 - .3, c1 + .2));
    cards.forEach((k, i) => { dropIn(k.b, t, c0 + .2 + i * .2, -400, i % 2 ? 3 : -3, 1 - gone); k.w.draw(t, { reveal: eIO(P(t, c0 + .8 + i * .2, c0 + 2.2 + i * .2)) }); });
    upIn(file, t, c1 + .1, 400); count(nT, t, c1 + .5, lsec('다듬기'), 1.6, v => f1(v) + '초');
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.0, a: 'happy' }, { at: c1 + 2.2, a: 'nod' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['명령어 *없음*'], ['→ 예제 파일']] : [['명령어', '*없음*', '→'], ['예제', '파일로']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? 940 : 900, S.V ? 330 : 280, { fs: S.V ? 30 : 30 });
  const pA = pill('✗ 명령어 · 화면 프로그램 없음', false, L.x, S.V ? 940 : 660, S.V ? 940 : 900, 72);
  const ex = box(L.x, S.V ? 1060 : 340, S.V ? 940 : 540, S.V ? 330 : 400, 'card', { padding: '30px 36px', background: '#E2F3EA' });
  if (!S.V) ex.style.left = '1050px';
  label(36, 26, '✓ 예제 파일', 40, ex, { color: C.green }); el('div', 'mono', { position: 'absolute', left: '36px', top: '100px', right: '30px', fontSize: '30px', lineHeight: '1.6' }, ex, 'py 소리효과.py<br>내녹음.wav 다람쥐');
  const hn = hand('이 채널 GitHub 저장소', S.V ? 300 : 1060, S.V ? 1420 : 760, 40, -4);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1, 300); tm.render(t, [{ at: c0 + .4, text: 'py -m pedalboard 내녹음.wav' }, { at: c0 + 1.6, kind: 'out', text: 'No module named pedalboard.__main__ (리눅스 시연)', color: '#FF8A80' }]);
    pillRender(pA, t, c0 + 2.0, false);
    dropIn(ex, t, c0 + 3.0, -400, 2); hn.render(t, c0 + 4.0, .7);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.1, a: 'oops' }, { at: c0 + 3.4, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['설치는'], ['*명령 한 줄*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? 940 : 900, S.V ? 250 : 220, { fs: S.V ? 30 : 30 });
  const rc = box(L.x, S.V ? 880 : 620, S.V ? 940 : 900, 260, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '34px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 100, 80, 3, 5, rc);
  const chips = ['GPL-3.0 · 무료', '★ 약 6.4천', 'Windows·macOS·Linux'].map((s, i) => chipAt(s, S.V ? 70 : 1060, (S.V ? 1190 : 340) + i * 90, { fontSize: '30px' }));
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1, 300); tm.render(t, [{ at: c0 + .4, text: 'py -m pip install pedalboard' }, { at: c0 + 2.0, kind: 'out', text: 'Successfully installed pedalboard-0.9.26' }]);
    dropIn(rc, t, c0 + 2.4, -400, -2); sr.render(t, c0 + 2.9, .4);
    chips.forEach((e, i) => chipIn(e, t, c0 + 3.4 + i * .8));
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c0 + 4.2, a: 'happy' }]);
  };
};
