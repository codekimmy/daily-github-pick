// unsilence (2026-12-04 픽, 2026-12-04 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)·IV(unsilence가 찾은 구간)·LV(0.1초마다 소리 크기)만 씀
// 그림: mkdata.py 가 만든 img/*.jpg — orig_* = 원본 가상 강의 화면, res_* = unsilence 결과 영상 화면 (실제 영상에서 뽑은 프레임)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '조용하면 빨리 감는 리모컨' — 말소리 = ▶ 보통 속도, 조용함 = ⏩ 빨리 감기 (잘라 내지 않음)
// 이 편에서 새로 만든 연출: 구간 막대(segBar — 말 초록·조용함 회색 막대가 왼쪽부터 차오르고, 회색 칸만 1/배속으로 줄어듦 + 재생 위치)
//   · 리모컨(remote — ▶ 1배 / ⏩ 6배 버튼 중 지금 구간의 버튼에 불이 켜짐) · 소리 크기 그래프(lvGraph — 0.1초마다 크기 선 + 빨간 점선 기준선, 기준선 위는 '말')
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-04 클라우드 시연 결과(운영자 직접 검증 아님) · 영상·소리는 모두 시연용 가상 자료',
  '원본 영상은 따로 보관하고, 결과 영상에서 빠르게 지나간 부분에 놓친 내용이 없는지 꼭 확인'];
const STARS = 595;                                   // GitHub 별 (2026-12-04 GitHub 페이지 확인)
const f1 = v => Number(v).toFixed(1);
const B = RES.basic, SAMPLE = RES.sample, ILEC = RES.iv_lecture;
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
const GREY = '#C9C0AE';

// 화면 카드: 위 이름 띠(원본 = 살구, 결과 = 민트) + 영상 화면 그림. srcs 여러 개면 show(i)로 바꿈
function screen(x, y, w, srcs, name, kind = 'orig', o = {}) {
  srcs = [].concat(srcs); const h = w * 9 / 16, bh = 50;
  const b = box(x, y, w, h + bh, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }, o.par);
  const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: bh + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: kind === 'orig' ? '#FBE4D6' : '#E2F3EA', fontSize: (o.fs || 24) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b);
  el('span', null, { background: kind === 'orig' ? C.red : C.green, color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (o.fs || 24) - 4 + 'px' }, bar, kind === 'orig' ? '원본' : '결과');
  el('span', null, {}, bar, M.esc(name));
  const ims = srcs.map((s, i) => { const im = el('img', null, { position: 'absolute', left: '0', top: bh + 'px', width: w + 'px', height: h + 'px', display: 'block', opacity: i ? 0 : 1 }, b); im.src = IMG(s); return im; });
  return { b, h: h + bh, bh, w, show(i, k = 1) { ims.forEach((m, j) => { m.style.opacity = j === i ? k : (j === 0 && i !== 0 ? 1 - k : 0); }); } };
}
// 구간 막대: iv = [[시작, 끝, 조용함 1/말 0]] (unsilence가 찾은 구간), dur = 원본 길이(초)
// draw(t, { reveal: 0~1 왼쪽부터 차오름, squeeze: 0~1 (조용한 칸이 1/ss 로 줄어드는 정도), ss: 조용한 곳 배속, as: 말 배속, head: 원본 몇 초(재생 위치) })
// 막대 1초의 너비는 원본 기준으로 고정 → 줄어든 만큼 막대 오른쪽이 짧아짐
function segBar(x, y, w, h, iv, dur, par) {
  const cv = el('canvas', null, { position: 'absolute', left: x + 'px', top: y + 'px' }, par); cv.width = w; cv.height = h + 20; const g = cv.getContext('2d');
  const sc = w / dur;
  return { el: cv, draw(o = {}) {
    const rv = o.reveal ?? 1, sq = o.squeeze ?? 0, ss = o.ss || 6, as = o.as || 1; g.clearRect(0, 0, w, h + 20);
    let X = 0, hx = null;
    for (const [a, b, s] of iv) {
      const d = b - a, f = s ? lerp(1, 1 / ss, sq) : lerp(1, 1 / as, sq), ww = d * f * sc;
      if (o.head != null && o.head >= a && o.head < b) hx = X + (o.head - a) * f * sc;
      const vis = Math.max(0, Math.min(ww, rv * w - X));
      if (vis > 0) { g.fillStyle = s ? GREY : C.green; g.fillRect(X, 10, vis, h);
        if (s && ww > 14) { g.strokeStyle = 'rgba(20,20,20,.18)'; g.lineWidth = 3; g.save(); g.beginPath(); g.rect(X, 10, vis, h); g.clip(); for (let k = -h; k < ww; k += 16) { g.beginPath(); g.moveTo(X + k, 10 + h); g.lineTo(X + k + h, 10); g.stroke(); } g.restore(); } }
      X += ww;
    }
    g.strokeStyle = C.ink; g.lineWidth = 4; g.strokeRect(2, 12, Math.min(X, rv * w) - 4, h - 4);
    if (hx != null) { g.fillStyle = C.red; g.fillRect(hx - 3, 0, 6, h + 20); }
    return X;  // 지금 막대 길이(px)
  }, sec: px => px / sc };
}
// 리모컨: ▶ 1배(말소리) / ⏩ 6배(조용함) 버튼. light(t, 'talk'|'quiet'|null)
function remote(x, y, w, o = {}) {
  const b = box(x, y, w, o.h || 150, 'card dark', { display: 'flex', alignItems: 'center', gap: '22px', padding: '0 26px' }, o.par);
  const mk = (ic, lab, col) => { const k = el('div', null, { flex: '1', height: '96px', borderRadius: '18px', border: '4px solid #555', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', fontSize: (o.fs || 32) + 'px', fontWeight: '900', color: '#999', whiteSpace: 'nowrap', transition: 'none' }, b, `<span style="font-size:${(o.fs || 32) + 10}px">${ic}</span>${lab}`); k.dataset.col = col; return k; };
  const bt = { talk: mk('▶', o.talk || '1배 · 말소리', C.green), quiet: mk('⏩', o.quiet || '6배 · 조용함', C.orange) };
  return { el: b, light(which) { for (const k in bt) { const on = k === which, e = bt[k]; e.style.background = on ? e.dataset.col : 'transparent'; e.style.borderColor = on ? '#fff' : '#555'; e.style.color = on ? '#fff' : '#999'; e.style.transform = on ? 'scale(1.04)' : 'scale(1)'; } } };
}
const segAt = (iv, s) => { for (const q of iv) if (s >= q[0] && s < q[1]) return q[2] ? 'quiet' : 'talk'; return null; };
// 소리 크기 그래프: lv = 0.1초마다 dBFS(-80~0). draw(t, { reveal, th: 기준 dB, thOn: 0~1 }) — 기준선 위 = 말(초록), 아래 = 조용함(회색)
function lvGraph(x, y, w, h, lv, par) {
  const cv = el('canvas', null, { position: 'absolute', left: x + 'px', top: y + 'px' }, par); cv.width = w; cv.height = h; const g = cv.getContext('2d');
  const lo = -70, hi = 0, Y = d => h - (Math.max(lo, d) - lo) / (hi - lo) * h;
  return { el: cv, draw(o = {}) {
    const rv = o.reveal ?? 1, th = o.th ?? -35, n = lv.length; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#eee'; g.lineWidth = 2; for (let d = -60; d < 0; d += 10) { g.beginPath(); g.moveTo(0, Y(d)); g.lineTo(w, Y(d)); g.stroke(); }
    const m = Math.floor(n * rv);
    for (let i = 0; i < m; i++) { const X = i / n * w, v = lv[i]; g.fillStyle = v > th ? C.green : GREY; g.fillRect(X, Y(v), Math.max(1, w / n), h - Y(v)); }
    if ((o.thOn ?? 1) > 0) { g.globalAlpha = o.thOn ?? 1; g.setLineDash([16, 10]); g.strokeStyle = C.red; g.lineWidth = 5; g.beginPath(); g.moveTo(0, Y(th)); g.lineTo(w, Y(th)); g.stroke(); g.setLineDash([]);
      g.fillStyle = C.red; g.font = '900 28px "Noto Sans CJK KR"'; g.fillText(`기준 ${Math.round(th)} dB`, w - 200, Y(th) - 12); g.globalAlpha = 1; }
    g.strokeStyle = C.ink; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
  } };
}
const legend = (x, y, par, fs = 24) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', display: 'flex', gap: '22px', fontSize: fs + 'px', fontWeight: '800', whiteSpace: 'nowrap' }, par || null,
  `<span><i style="display:inline-block;width:${fs}px;height:${fs}px;background:${C.green};border:2px solid #141414;vertical-align:-3px"></i> 말소리</span><span><i style="display:inline-block;width:${fs}px;height:${fs}px;background:${GREY};border:2px solid #141414;vertical-align:-3px"></i> 조용함</span>`);
const label = (x, y, s, size = 30, par, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, css), par || null, s);
const secTxt = v => f1(v) + '초';

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 칠판 강의 화면 + 구간 막대(절반이 회색) → 리모컨 ⏩ + 막대가 줄어듦 → 99.6 → 50.9초 + 7.1초 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['100초', '강의의'], ['*절반*이', '조용함']]), caption(c1 - .1, c2 - .3, [['조용한', '곳만'], ['*6배* 빨리']]), caption(c2 - .06, null, [['99.6초', '→'], ['*' + f1(B.out) + '초*']])];
  const sc = screen(110, 330, 620, 'orig_board.jpg', '분리수거강의.mp4');
  const rm = remote(800, 330, 800, { h: 140 });
  const bar = segBar(800, 520, 800, 90, IV.lec, SAMPLE.lecture);
  const lg = legend(800, 640);
  const nA = big(800, 720, '99.6초', 84), ar = label(1110, 735, '→', 70, null, { color: C.orange }), nB = big(1200, 720, '99.6초', 84);
  const st = stamp(f1(B.sec) + '초 만에', 1230, 840, 52);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sc.b, t, c0 + .1, -500, -2);
    upIn(rm.el, t, c1 - .1); upIn(lg, t, c0 + .6);
    const rv = eIO(P(t, c0 + .5, c0 + 3.5)), sq = eIO(P(t, c1 + .8, c1 + 3.4));
    const head = t < c1 ? null : lerp(0, SAMPLE.lecture, P(t, c1 + .2, c1 + 4.6));
    bar.draw({ reveal: rv, squeeze: sq, head }); rm.light(head == null ? null : segAt(IV.lec, head));
    nA.style.opacity = fadeIn(t, c2 - .1); ar.style.opacity = fadeIn(t, c2 + .3); nB.style.opacity = fadeIn(t, c2 + .3);
    count(nB, t, c2 + .3, B.out, 1.6, v => f1(v) + '초', B.src);
    st.render(t, c2 + 2.2);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.6, a: 'look' }, { at: c1 + 1.0, a: 'point', dir: 'left' }, { at: c2 + 2.2 - .35, a: 'stamp' }]);
  };
};
// ---- 타이틀: 이름 + 별 수 + 별점 + 흐름(원본 강의 → unsilence → 결과 강의) ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.04');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', transformOrigin: 'left top', whiteSpace: 'nowrap' }, null, 'unsilence<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/lagmoellertim/unsilence', 110, 'mono'], ['★ 0', 690, ''], ['MIT · 무료', 830, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '515px', fontSize: '25px' }, null, c[0]));
  const rc = box(1100, 190, 500, 300, 'card', { padding: '30px 40px', transformOrigin: 'right top' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 72, 3, 5, rc);
  const half = el('div', null, { position: 'absolute', left: (40 + 3 * 84) + 'px', top: '96px', width: '36px', height: '72px', overflow: 'hidden', fontSize: '72px', lineHeight: '72px', color: '#FFC531', WebkitTextStroke: '3px #141414', opacity: 0 }, rc, '★');
  const score = el('div', null, { position: 'absolute', left: '40px', top: '196px', fontSize: '56px', fontWeight: '900', transformOrigin: 'left center' }, rc, '3.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 620, 1400, 290, 'card', { padding: '22px 30px', display: 'flex', alignItems: 'center', gap: '22px' });
  const ph = (s, k, lab) => { const d = el('div', null, { width: '330px', height: '186px', border: '4px solid ' + (k === 'orig' ? C.red : C.green), borderRadius: '12px', overflow: 'hidden', flex: 'none', position: 'relative' }, fl); el('img', null, { width: '330px', display: 'block' }, d).src = IMG(s);
    el('div', null, { position: 'absolute', left: '8px', top: '8px', background: k === 'orig' ? C.red : C.green, color: '#fff', fontSize: '22px', fontWeight: '900', borderRadius: '8px', padding: '0 10px' }, d, lab); return d; };
  const arr = () => el('div', null, { fontSize: '56px', fontWeight: '900', color: C.orange }, fl, '→');
  const mid = el('div', 'mono', { fontSize: '36px', fontWeight: '900', whiteSpace: 'nowrap', padding: '14px 22px', border: '4px dashed #141414', borderRadius: '16px', color: C.orange }, null, 'unsilence');
  const parts = [ph('orig_board.jpg', 'orig', '99.6초'), arr(), fl.appendChild(mid), arr(), ph('res_board.jpg', 'res', f1(B.out) + '초')];
  const lab = el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap', lineHeight: '1.4' }, fl, '조용한 곳만<br><span style="color:#FF5A1F">빨리 감기</span>');
  parts.push(lab);
  const free = stamp('무료', 1450, 820, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); const top = eIO(P(t, c2 - .3, c2 + .3));
    tf(tag, 0, -top * 40, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, -top * 40 + (1 - wi) * 80, 1 - top * .2, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => { const a = popIn(t, c0 + 1.4 + i * .8); tf(c, 0, (1 - a) * 40 - top * 60, a, 0, Math.min(1, a * 2)); });
    count(chips[1], t, c0 + 2.2, STARS, 1.6, v => '★ ' + Math.round(v).toLocaleString('en-US'));
    const ri = popIn(t, c1 - .1, .55); tf(rc, 0, (1 - ri) * 300, 1, 0, ri > 0 ? 1 : 0);
    sr.render(t, c1 + .5); const ha = popIn(t, c1 + .5 + 3 * .4, .4); half.style.opacity = ha > 0 ? 1 : 0; half.style.transform = `scale(${ha})`;
    score.style.transform = `scale(${popIn(t, c1 + 2.3)})`;
    const li = popIn(t, c2 + .2, .55); tf(fl, 0, (1 - li) * 500, 1, 0, li > 0 ? 1 : 0);
    parts.forEach((e, i) => { e.style.opacity = fadeIn(t, c2 + .6 + Math.ceil(i / 2) * .8); });
    free.render(t, c2 + 4.2);
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + 2.3, a: 'nod' }, { at: c2 + 4.2 - .35, a: 'stamp' }]);
  };
};
// ---- 01 무엇인가: 리모컨 크게 → 말/조용함에 따라 버튼 불 → '잘라 내지 않음' 비교 → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['unsilence', '='], ['*빨리 감는 리모컨*']], [['말소리', '▶', '보통'], ['조용함', '*⏩ 6배*']], [['잘라', '내지', '않음'], ['칠판 글씨 *남음*']], [['별', '*595개*'], ['MIT', '·', '무료']]]);
  const rm = remote(110, 340, 1000, { h: 170, fs: 38 });
  const bar = segBar(110, 545, 1000, 80, IV.lec, SAMPLE.lecture);
  const lg = legend(110, 650);
  const sc = screen(1170, 340, 430, ['orig_talk.jpg', 'orig_board.jpg'], '원본 강의', 'orig', { fs: 22 });
  const p1 = pill('✗ 잘라 냄 → 칠판 장면 사라짐', false, 110, 730, 640, 64), p2 = pill('✓ 빨리 감기 → 칠판 장면 빠르게 남음', true, 110, 810, 740, 64);
  const lic = ['2020년 공개 · 파이썬', '별 ' + STARS, 'MIT · 무료', '1.0.9 · 2022-11-03'].map((s, i) => chipAt(s, 1170, 640 + i * 70, { fontSize: '26px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(rm.el, t, c[0] + .1, -400); upIn(lg, t, c[1]);
    const head = t < c[1] ? null : lerp(0, SAMPLE.lecture, P(t, c[1] + .2, c[2] - .3));
    bar.draw({ reveal: eIO(P(t, c[0] + .6, c[1] + .4)), head }); rm.light(head == null ? null : segAt(IV.lec, head));
    upIn(sc.b, t, c[0] + .8); sc.show(head != null && segAt(IV.lec, head) === 'quiet' ? 1 : 0, 1);
    pillRender(p1, t, c[2] + .4, false, t > c[2] + 2.2 ? .7 : 0); pillRender(p2, t, c[2] + 1.4, true);
    lic.forEach((e, i) => chipIn(e, t, c[3] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[2] + 1.4, a: 'nod' }, { at: c[3] + 1.4, a: 'happy' }]);
  };
};
// ---- 02 설치: 파이썬·ffmpeg 카드 → pip 타이핑 → ✗ pkg_resources 오류 → ✓ setuptools<80 → .bat 위치 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(S.cue), I = RES.install;
  const caps = capsOf(S, [[['*파이썬*', '+'], ['*ffmpeg*', '먼저']], [['*명령*', '한', '줄로'], ['설치']], [['setuptools', '빠지면'], ['*오류*']], [['끌어다', '놓는'], ['*.bat* 파일']]]);
  const py = box(110, 330, 760, 120, 'card', { padding: '18px 30px' });
  el('div', null, { fontSize: '32px', fontWeight: '900', whiteSpace: 'nowrap' }, py, '🐍 파이썬 3 (무료)');
  el('div', null, { fontSize: '22px', fontWeight: '700', color: '#555', marginTop: '6px', whiteSpace: 'nowrap' }, py, 'winget install Python.Python.3.13');
  const ff = box(110, 470, 760, 120, 'card', { padding: '18px 30px' });
  el('div', null, { fontSize: '32px', fontWeight: '900', whiteSpace: 'nowrap' }, ff, '🎬 ffmpeg (영상·소리 처리, 무료)');
  el('div', null, { fontSize: '22px', fontWeight: '700', color: '#555', marginTop: '6px', whiteSpace: 'nowrap' }, ff, 'winget install Gyan.FFmpeg');
  const tm = term(920, 330, 680, 300, { fs: 21 });
  const e1 = pill('✗ unsilence만 → No module named pkg_resources', false, 920, 650, 680, 60), e2 = pill('✓ "setuptools<80" 함께 → 실행됨', true, 920, 725, 680, 60);
  [e1, e2].forEach(p => p.style.fontSize = '23px');
  const lx = hand('리눅스 시연 · Windows 실행 안 함', 920, 810, 30, -3);
  const fl = box(110, 640, 760, 260, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '900', marginBottom: '8px' }, fl, '📁 codekimmy/daily-github-pick (GitHub 저장소)');
  ['2026-12-04-unsilence/demo/tools_win/', '  조용한곳빨리감기.bat ← 영상을 끌어다 놓기', '  조용한곳빨리감기.py'].forEach((s, i) => el('div', 'mono', { fontSize: '23px', whiteSpace: 'pre', color: i === 1 ? C.orange : C.ink, fontWeight: i === 1 ? '900' : '400', lineHeight: '1.7' }, fl, M.esc(s)));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    slideIn(py, t, c[0] + .1); slideIn(ff, t, c[0] + .9, -300, out1(t, c[3]));
    upIn(tm.el, t, c[1] - .05);
    tm.render(t, [{ at: c[1] + .4, text: 'py -m pip install unsilence', dur: 1.2 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed … unsilence-1.0.9' },
      { at: c[2] + .2, text: 'py -m unsilence --help', dur: .8 }, { at: c[2] + 1.2, kind: 'out', color: '#FF6B6B', text: "ModuleNotFoundError: … 'pkg_resources'" },
      { at: c[2] + 2.4, text: 'py -m pip install "setuptools<80"', dur: 1.2 }, { at: c[2] + 3.8, kind: 'out', text: 'usage: unsilence [-h] [-ao] [-as …] [-ss …]' }]);
    pillRender(e1, t, c[2] + 1.3, false); pillRender(e2, t, c[2] + 3.9, true); lx.render(t, c[2] + 5.0, .7);
    upIn(fl, t, c[3] + .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[2] + 1.3, a: 'oops' }, { at: c[2] + 3.9, a: 'nod' }, { at: c[3] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 03 시연 ①: 원본 강의 → 구간 막대(조용한 11곳 카운트) → 막대가 줄어 50.9초 + 도장 → 결과 화면 원본 시계 동그라미 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['가상', '강의', '*99.6초*'], ['말', '10문장']], [['조용한', '곳', '*' + ILEC.silent + '곳*'], [f1(ILEC.silent_sec) + '초', '찾음']], [['99.6초', '→'], ['*' + f1(B.out) + '초*']], [['원본', '시계가'], ['*빨리* 돌아감']]]);
  const sc = screen(110, 330, 560, ['orig_talk.jpg', 'orig_board.jpg', 'res_board.jpg'], '분리수거강의.mp4', 'orig', { fs: 22 });
  const bar = segBar(730, 360, 880, 90, IV.lec, SAMPLE.lecture);
  const lb = label(730, 322, '원본 99.6초', 26); const lg = legend(1180, 470);
  const cnt = box(730, 520, 420, 150, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '800', color: '#666' }, cnt, '찾은 조용한 구간');
  const cn = el('div', null, { fontSize: '62px', fontWeight: '900', color: C.orange }, cnt, '0곳');
  const cs = box(1180, 520, 430, 150, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '800', color: '#666' }, cs, '결과 길이');
  const cv = el('div', null, { fontSize: '62px', fontWeight: '900' }, cs, '99.6초');
  const st = stamp(`${B.saved_pct}% 줄어듦`, 1150, 720, 56);
  const ring = pen(ellipsePath(110 + 560 * .89, 330 + 50 + 315 * .22, 100, 40), 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sc.b, t, c[0] + .1, -500, -2);
    sc.show(t > c[3] ? 2 : (t > c[0] + 3 ? 1 : 0), t > c[3] ? eOut(P(t, c[3], c[3] + .6)) : eOut(P(t, c[0] + 3, c[0] + 3.6)));
    const rs = t > c[3], sp = sc.b.querySelectorAll('span'); sp[1].textContent = rs ? '강의_빨리감기.mp4' : '분리수거강의.mp4'; sp[0].textContent = rs ? '결과' : '원본'; sp[0].style.background = rs ? C.green : C.red;
    lb.textContent = t > c[2] + .2 ? `결과 ${f1(B.out)}초 (말 1배 · 조용함 6배)` : '원본 99.6초';
    const sq = eIO(P(t, c[2] + .2, c[2] + 2.4));
    bar.draw({ reveal: eIO(P(t, c[0] + .6, c[1] + .3)), squeeze: sq }); upIn(lg, t, c[0] + 1.2);
    upIn(cnt, t, c[1]); count(cn, t, c[1] + .3, ILEC.silent, 1.6, v => Math.round(v) + '곳');
    upIn(cs, t, c[2] - .1); count(cv, t, c[2] + .2, B.out, 2.2, v => f1(v) + '초', B.src);
    st.render(t, c[2] + 2.8);
    ring.set(eOut(P(t, c[3] + .8, c[3] + 1.5)));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.9, a: 'nod' }, { at: c[2] + 2.8 - .35, a: 'stamp' }, { at: c[3] + .8, a: 'pen' }]);
  };
};
// ---- 04 시연 ②: 속도 조합 3줄 막대 (기본 / 몰아보기 / 20배) + -sv 0 알약 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['말', '1.25배', '+'], ['조용함 8배 *' + f1(RES.binge.out) + '초*']], [['조용함', '20배'], ['*' + f1(RES.fast_ss20.out) + '초*']], [['-sv 0', '='], ['조용한 곳 *소리 끔*']]]);
  const rows = [['기본 (말 1배 · 조용함 6배)', B.out, { ss: 6, as: 1 }], ['몰아보기 (말 1.25배 · 조용함 8배)', RES.binge.out, { ss: 8, as: 1.25 }], ['조용함 20배', RES.fast_ss20.out, { ss: 20, as: 1 }]];
  const W = 1150;
  const lab0 = label(110, 330, '원본 99.6초', 26); const b0 = segBar(110, 365, W, 56, IV.lec, SAMPLE.lecture);
  const R = rows.map((r, i) => { const y = 460 + i * 140; const l = label(110, y, r[0], 28); const b = segBar(110, y + 38, W, 56, IV.lec, SAMPLE.lecture); const n = big(1300, y + 20, '99.6초', 66); return { l, b, n, r }; });
  const p = pill('✓ -sv 0 → 조용한 곳 소리 끔 · 길이 ' + f1(RES.mute_silent.out) + '초 그대로', true, 110, 880, 960, 60);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    lab0.style.opacity = fadeIn(t, c[0]); b0.draw({ reveal: eIO(P(t, c[0], c[0] + 1)) });
    R.forEach((k, i) => { const a = i < 2 ? c[0] + .8 + i * 1.6 : c[1] + .2; k.l.style.opacity = fadeIn(t, a); k.n.style.opacity = fadeIn(t, a);
      k.b.draw(Object.assign({ reveal: eIO(P(t, a, a + .6)), squeeze: eIO(P(t, a + .6, a + 2.2)) }, k.r[2])); count(k.n, t, a + .6, k.r[1], 1.6, v => f1(v) + '초', B.src);
      k.n.style.color = i === 1 ? C.orange : C.ink; });
    pillRender(p, t, c[2] + .6, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 4.2, a: 'nod' }, { at: c[1] + 2.4, a: 'point', dir: 'left' }, { at: c[2] + .6, a: 'nod' }]);
  };
};
// ---- 05 시연 ③: 팟캐스트 구간 막대 (두 사람) → -ao 1.0초 29.1초 → -ao 빠짐 ✗ 멈춤 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2].map(S.cue), PA = RES.podcast_ao;
  const caps = capsOf(S, [[['가상', '팟캐스트'], ['*' + f1(SAMPLE.podcast) + '초*', '소리만']], [['*-ao*', '붙이면'], [f1(PA.out) + '초', '·', f1(PA.sec) + '초 만에']], [['-ao', '빠지면'], ['*멈춤*', '3분+']]]);
  const cd = box(110, 330, 1500, 250, 'card', { padding: '24px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, cd, '🎙 동네수다팟캐스트.mp3 · 두 사람 7문장');
  const bar = segBar(30, 80, 1440, 80, IV.pod, SAMPLE.podcast, cd);
  const lg = legend(30, 190, cd);
  const tm = term(110, 610, 900, 280, { fs: 24 });
  const n = big(1080, 640, f1(RES.podcast_ao.src) + '초', 90);
  const p1 = pill('✓ -ao → 소리만 mp3', true, 1080, 780, 520, 60), p2 = pill('✗ -ao 없이 → 3분 넘게 멈춤', false, 1080, 860, 520, 60);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .1, -400); upIn(lg, t, c[0] + 1.2);
    bar.draw({ reveal: eIO(P(t, c[0] + .5, c[0] + 2.0)), squeeze: eIO(P(t, c[1] + 1.2, c[1] + 2.8)) });
    upIn(tm.el, t, c[1] - .1);
    tm.render(t, [{ at: c[1] + .2, text: 'unsilence 팟캐스트.mp3 결과.mp3 -ao', dur: 1.0 }, { at: c[1] + 1.4, kind: 'out', text: 'Finished in 0:00:01! 🎉' },
      { at: c[2] + .2, text: 'unsilence 팟캐스트.mp3 결과2.mp3', dur: 1.0 }, { at: c[2] + 1.4, kind: 'out', color: '#FFB86B', text: 'Calculating Intervals… (3분 넘게 그대로)' }]);
    n.style.opacity = fadeIn(t, c[1] + 1); count(n, t, c[1] + 1.2, PA.out, 1.6, v => f1(v) + '초', RES.podcast_ao.src);
    pillRender(p1, t, c[1] + 2.9, true); pillRender(p2, t, c[2] + 1.6, false);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.9, a: 'nod' }, { at: c[2] + 1.6, a: 'oops' }]);
  };
};
// ---- 06 시연 ④: 소리 크기 그래프 — 선풍기 잡음이 기준 -35 dB 위 → 전부 '말' (0%) → 기준을 -25 → -20 dB로 올리자 줄어듦 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2].map(S.cue), FN = RES.fan, F25 = RES.fan_sl25, F20 = RES.fan_sl20;
  const caps = capsOf(S, [[['같은', '강의', '+'], ['*선풍기* 잡음']], [['기본값', '→'], ['*0%* 줄어듦']], [['기준', '*-20 dB*', '→'], [f1(F20.out) + '초']]]);
  const gr = lvGraph(110, 340, 1100, 330, LV.fan);
  label(110, 680, '0.1초마다 소리 크기 (위로 갈수록 큼) · 선풍기 잡음 강의', 24, null, { color: '#555', fontWeight: '800' });
  const bar = segBar(110, 730, 1100, 70, IV.fan, SAMPLE.lecture), bar2 = segBar(110, 730, 1100, 70, IV.fan20, SAMPLE.lecture);
  const lg = legend(110, 830);
  const k1 = box(1260, 340, 350, 150, 'card', { padding: '18px 24px' });
  el('div', null, { fontSize: '24px', fontWeight: '800', color: '#666' }, k1, '조용한 곳 소리 최고점');
  el('div', null, { fontSize: '30px', fontWeight: '900', lineHeight: '1.4' }, k1, `원래 강의 약 ${Math.round(RES.quiet_db.lec)} dB<br><span style="color:${C.red}">선풍기 약 ${Math.round(RES.quiet_db.fan)} dB</span>`);
  const p1 = pill(`✗ -35 (기본) → 길이 그대로`, false, 1260, 540, 350, 58), p2 = pill(`✗ -25 → ${f1(F25.out)}초`, false, 1260, 615, 350, 58), p3 = pill(`✓ -20 → ${f1(F20.out)}초`, true, 1260, 690, 350, 58);
  [p1, p2, p3].forEach(p => p.style.fontSize = '24px');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const th = t < c[2] ? -35 : (t < c[2] + 2.2 ? lerp(-35, -25, eIO(P(t, c[2] + .2, c[2] + 1.2))) : lerp(-25, -20, eIO(P(t, c[2] + 2.2, c[2] + 3.0))));
    gr.draw({ reveal: eIO(P(t, c[0] + .2, c[0] + 2.6)), th, thOn: fadeIn(t, c[1] - .2) });
    upIn(k1, t, c[0] + 2.0);
    const sw = t > c[2] + 3.0; bar.el.style.opacity = sw ? 0 : 1; bar2.el.style.opacity = sw ? 1 : 0;
    bar.draw({ reveal: eIO(P(t, c[1] + .2, c[1] + 1.4)) }); bar2.draw({ reveal: 1, squeeze: eIO(P(t, c[2] + 3.4, c[2] + 4.8)) }); upIn(lg, t, c[1] + .4);
    pillRender(p1, t, c[1] + 1.6, false, t > c[2] + 1.2 ? .7 : 0); pillRender(p2, t, c[2] + 1.3, false, t > c[2] + 3.0 ? .7 : 0); pillRender(p3, t, c[2] + 3.2, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.6, a: 'oops' }, { at: c[2] + .3, a: 'look' }, { at: c[2] + 3.3, a: 'nod' }]);
  };
};
// ---- 07 시연 ⑤: 10분 강의 597.7 → 306.5초 (40.7초 도장) → -t 4 34.0초 → 소리 없는 영상 ✗ 멈춤 + 예제 파일 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(S.cue), T = RES.ten_min, T4 = RES.ten_min_t4;
  const caps = capsOf(S, [[['10분', '강의'], ['*' + f1(T.sec) + '초* 만에']], [['-t 4', '→'], ['*' + f1(T4.sec) + '초*']], [['소리', '없는', '영상'], ['*멈춤*']]]);
  const lens = box(110, 340, 900, 300, 'card', { padding: '26px 34px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, lens, '🎓 10분 가상 강의 (같은 강의 6번)');
  const rA = label(34, 90, '원본', 30, lens), bA = segBar(150, 82, 700, 60, [[0, 1, 0]], 1, lens);
  const rB = label(34, 180, '결과', 30, lens), bB = segBar(150, 172, 700, 60, [[0, 1, 0]], 1, lens);
  const nA = big(1060, 350, f1(T.src) + '초', 70), nB = big(1060, 460, f1(T.src) + '초', 70);
  const st = stamp(f1(T.sec) + '초 만에', 1210, 560, 52);
  const p1 = pill(`✓ -t 4 (동시 작업 4개) → ${f1(T4.sec)}초`, true, 110, 670, 640, 62);
  const p2 = pill('✗ 소리 없는 영상 → 오류 없이 멈춤', false, 110, 760, 640, 62);
  const fl = box(800, 670, 810, 220, 'card', { padding: '18px 26px' });
  el('div', null, { fontSize: '25px', fontWeight: '900', marginBottom: '6px' }, fl, '📁 예제 파일 조용한곳빨리감기.py');
  ['소리 없는 영상 → 미리 건너뜀', '소리 파일 → -ao 자동', '같은 이름 → (2)로 새 이름'].forEach(s => el('div', null, { fontSize: '25px', fontWeight: '800', lineHeight: '1.7' }, fl, '✓ ' + s));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(lens, t, c[0] + .1, -400, 0, out1(t, c[2] + 9e9));
    bA.draw({ reveal: eIO(P(t, c[0] + .4, c[0] + 1.2)) });
    const k = eIO(P(t, c[0] + 1.4, c[0] + 3.0)); bB.el.style.opacity = t > c[0] + 1.3 ? 1 : 0; bB.el.style.width = 700 * lerp(1, T.out / T.src, k) + 'px'; bB.draw({ reveal: 1 });
    rA.style.opacity = 1; rB.style.opacity = fadeIn(t, c[0] + 1.3);
    nA.style.opacity = fadeIn(t, c[0] + .4); nB.style.opacity = fadeIn(t, c[0] + 1.3); count(nB, t, c[0] + 1.4, T.out, 1.6, v => f1(v) + '초', T.src); nB.style.color = C.green;
    st.render(t, c[0] + 3.4); pillRender(p1, t, c[1] + .5, true);
    pillRender(p2, t, c[2] + .4, false); upIn(fl, t, c[2] + 2.2);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 3.4 - .35, a: 'stamp' }, { at: c[2] + .4, a: 'oops' }, { at: c[2] + 2.6, a: 'point', dir: 'left' }]);
  };
};
// ---- 08 옵션: 명령 창에 옵션 줄이 하나씩 + 설명 칩 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['자주', '쓰는'], ['*옵션*']], [['*-ss*', '조용함', '배속'], ['-as', '말', '배속']], [['*-sl*', '조용함', '기준'], ['잡음이면 -20']], [['*-ao*', '소리만'], ['-y', '덮어쓰기']]]);
  const tm = term(110, 330, 980, 560, { fs: 27 });
  const ch = [['-ss 8', '조용한 곳 8배 (기본 6)', 1], ['-as 1.25', '말하는 곳 1.25배 (기본 1)', 1], ['-sl -20', '조용함 기준 (기본 -35 dB)', 2], ['-ao', '소리 파일이면 꼭', 3], ['-y', '같은 이름 묻지 않고 덮어씀', 3]]
    .map((k, i) => { const b = box(1130, 330 + i * 112, 480, 96, 'card', { padding: '10px 22px' }); el('div', 'mono', { fontSize: '28px', fontWeight: '900', color: C.orange }, b, k[0]); el('div', null, { fontSize: '22px', fontWeight: '800', whiteSpace: 'nowrap' }, b, k[1]); return [b, k[2]]; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1);
    tm.render(t, [{ at: c[0] + .6, text: 'unsilence 강의.mp4 결과.mp4', dur: 1.0 }, { at: c[1] + .3, text: 'unsilence 강의.mp4 몰아보기.mp4 -as 1.25 -ss 8', dur: 1.4 },
      { at: c[2] + .3, text: 'unsilence 선풍기.mp4 결과.mp4 -sl -20', dur: 1.2 }, { at: c[3] + .3, text: 'unsilence 녹음.mp3 결과.mp3 -ao -y', dur: 1.2 }]);
    ch.forEach(([b, k], i) => { const n = ch.slice(0, i).filter(x => x[1] === k).length; slideIn(b, t, c[k] + .6 + n * .8, 300); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.8, a: 'point', dir: 'left' }, { at: c[2] + 1.8, a: 'nod' }, { at: c[3] + 2.0, a: 'happy' }]);
  };
};
// ---- 09 쓸 곳: 타일 카드 3장 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['온라인', '강의'], ['*판서* 시간만 빨리']], [['회의·팟캐스트'], ['*침묵* 줄이기']], [['게임·작업', '녹화'], ['*대기 시간* 빨리']]]);
  const T = [['image', '온라인 강의 녹화', '칠판에 쓰는 시간 → 6배', '말은 그대로'], ['music', '회의·팟캐스트 녹음', '머뭇거림·긴 침묵 → 빨리', '소리 파일은 -ao'], ['term', '게임·작업 과정 녹화', '말없이 기다리는 시간', '→ 빠르게 넘김']];
  const cards = T.map((k, i) => { const b = box(110 + i * 505, 360, 470, 500, 'card', { padding: '36px 34px' });
    el('div', null, {}, b, iconTile(k[0], 110)); el('div', null, { fontSize: '36px', fontWeight: '900', marginTop: '30px', whiteSpace: 'nowrap' }, b, k[1]);
    el('div', null, { fontSize: '27px', fontWeight: '800', marginTop: '18px', color: '#444', lineHeight: '1.5' }, b, k[2] + '<br>' + k[3]); return b; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => { upIn(b, t, c[i] + .1); b.style.background = (t >= c[i] && (i === 2 || t < c[i + 1])) ? '#FFF6CC' : '#fff'; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'nod' }, { at: c[2] + .6, a: 'happy' }]);
  };
};
// ---- 10 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(②) + 손글씨 ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['아쉬운', '점']], [['2022년', '뒤로'], ['*새 버전 없음*']], [['잡음이', '깔리면'], ['기본값 *0%*']], [['-ao', '빠짐', '·', '소리 없음'], ['*멈춤*']], [['명령어', '도구', '·'], ['*ffmpeg* 따로']]]);
  const L = ['① 2022-11-03 뒤로 새 버전 없음 · setuptools<80 따로', '② 잡음이 깔리면 기본값으로는 0% → -sl 직접', '③ -ao 빠짐·소리 없는 영상 → 오류 없이 멈춤', '④ 명령어 도구 · ffmpeg 따로 설치'];
  const cards = L.map((s, i) => { const b = box(110, 340 + i * 140, 1200, 112, 'card', { display: 'flex', alignItems: 'center', padding: '0 34px' }); el('div', null, { fontSize: '33px', fontWeight: '900', whiteSpace: 'nowrap' }, b, M.esc(s)); return b; });
  const ring = pen(ellipsePath(110 + 600, 340 + 140 + 56, 630, 74), 6);
  const hn = hand('-sl -20 해결', 1340, 650, 34, -6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => slideIn(b, t, c[i + 1] + .1, -400));
    ring.set(eOut(P(t, c[2] + .8, c[2] + 1.5))); hn.render(t, c[2] + 1.8, .7);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[2] + .8, a: 'pen' }, { at: c[3] + .8, a: 'oops' }, { at: c[4] + 1.0, a: 'look' }]);
  };
};
// ---- 정리: 체크리스트 3줄 + 결과 강의 화면 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['unsilence', '='], ['*빨리 감는 리모컨*']], [['강의', '*' + f1(B.out) + '초*'], [f1(B.sec) + '초', '만에']], [['잡음은', '-sl'], ['소리 파일은 *-ao*']]]);
  const L = ['unsilence = 조용한 곳만 빨리 감는 리모컨', `가상 강의 99.6초 → ${f1(B.out)}초 · ${f1(B.sec)}초 만에`, '잡음이 깔리면 -sl · 소리 파일은 -ao 꼭'];
  const cd = box(110, 340, 1050, 540, 'card', { padding: '40px 44px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '26px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '72px', height: '72px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '54px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: '31px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b }; });
  const ph = screen(1200, 420, 420, 'res_c.jpg', '강의_빨리감기.mp4', 'res', { fs: 20 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .2, 400); upIn(ph.b, t, c[2] + .2);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? '✓' : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'unsilence · 조용하면 빨리 감는 리모컨', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['강의의', '*절반*이'], ['칠판 쓰는 시간?']] : [['강의', '영상의', '*절반*이'], ['칠판에 쓰는 시간?']]);
  const sc = screen(L.x, S.V ? 520 : 330, S.V ? 940 : 760, 'orig_board.jpg', '분리수거강의.mp4 · 99.6초', 'orig', { fs: 24 });
  const bw = S.V ? 940 : 680, bx = S.V ? 70 : 920, by = S.V ? 1120 : 380;
  const bar = segBar(bx, by, bw, 90, IV.lec, SAMPLE.lecture);
  const lg = legend(bx, by + 110, null, 28);
  const hn = hand(`조용함 ${f1(ILEC.silent_sec)}초`, S.V ? 520 : 1100, S.V ? 1300 : 600, 52, -5);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    dropIn(sc.b, t, c0 + .1, -500, -2); bar.draw({ reveal: eIO(P(t, c0 + .6, c0 + 2.4)) }); upIn(lg, t, c0 + 1.0); hn.render(t, c0 + 2.6, .7);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c0 + 3.0, a: 'oops' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['*unsilence*'], ['조용한 곳만 빨리']] : [['*unsilence*', '='], ['조용한', '곳만', '빨리', '감기']]), caption(c1 - .1, null, S.V ? [['99.6초', '→'], ['*' + f1(B.out) + '초*']] : [['99.6초', '→', '*' + f1(B.out) + '초*'], [f1(B.sec) + '초', '만에']])];
  const rm = remote(L.x, S.V ? 520 : 340, S.V ? 940 : 900, { h: 150 });
  const bar = segBar(L.x, S.V ? 700 : 520, S.V ? 940 : 900, 90, IV.lec, SAMPLE.lecture);
  const tm = term(S.V ? 70 : 1060, S.V ? 860 : 340, S.V ? 940 : 540, S.V ? 180 : 260, { fs: S.V ? 24 : 22 });
  const n = big(S.V ? 90 : 110, S.V ? 1090 : 660, '99.6초', S.V ? 120 : 110);
  const st = stamp(f1(B.sec) + '초 만에', S.V ? 560 : 640, S.V ? 1280 : 800, 66);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(rm.el, t, c0 + .1, -400);
    const head = lerp(0, SAMPLE.lecture, P(t, c0 + .6, c1 + .4)); rm.light(t > c0 + .6 && t < c1 + .4 ? segAt(IV.lec, head) : null);
    bar.draw({ reveal: 1, squeeze: eIO(P(t, c1 + .4, c1 + 2.2)), head: t < c1 + .4 ? head : null });
    upIn(tm.el, t, c0 + 1.4); tm.render(t, [{ at: c0 + 1.8, text: 'unsilence 강의.mp4 결과.mp4', dur: 1.0 }, { at: c1 + .3, kind: 'out', text: 'Finished in 0:00:07! 🎉' }]);
    n.style.opacity = fadeIn(t, c1); count(n, t, c1 + .4, B.out, 1.8, v => f1(v) + '초', B.src);
    st.render(t, c1 + 2.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.8, a: 'point', dir: 'left' }, { at: c1 + 2.4 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S), PA = RES.podcast_ao;
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['말은', '그대로'], ['*칠판* 장면 남음']] : [['말은', '그대로'], ['*칠판* 장면은', '빠르게', '남음']]), caption(c1 - .1, null, S.V ? [['팟캐스트도'], ['*' + f1(PA.out) + '초*']] : [['팟캐스트', 'mp3도'], ['*-ao*', '→', f1(PA.out) + '초']])];
  const sc = screen(L.x, S.V ? 520 : 330, S.V ? 940 : 760, ['res_a.jpg', 'res_board.jpg'], '강의_빨리감기.mp4', 'res', { fs: 24 });
  const ring = pen(S.V ? ellipsePath(70 + 940 * .89, 520 + 50 + 529 * .21, 150, 60) : ellipsePath(110 + 760 * .89, 330 + 50 + 427 * .21, 120, 50), 6);
  const cd = box(S.V ? 70 : 920, S.V ? 1130 : 330, S.V ? 940 : 690, S.V ? 330 : 400, 'card', { padding: '22px 26px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap' }, cd, '🎙 가상 팟캐스트 mp3');
  const pb = segBar(26, 70, (S.V ? 940 : 690) - 60, 70, IV.pod, SAMPLE.podcast, cd);
  const n = big(26, 170, f1(RES.podcast_ao.src) + '초', 84, cd);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    upIn(sc.b, t, c0 + .1, 300, S.V ? 1 : out1(t, c1 + 9e9)); sc.show(t > c0 + 1.6 ? 1 : 0, eOut(P(t, c0 + 1.6, c0 + 2.2)));
    ring.set(eOut(P(t, c0 + 2.4, c0 + 3.0)));
    upIn(cd, t, c1 + .05); pb.draw({ reveal: eIO(P(t, c1 + .3, c1 + 1.2)), squeeze: eIO(P(t, c1 + 1.4, c1 + 2.8)) }); count(n, t, c1 + 1.4, PA.out, 1.5, v => f1(v) + '초', RES.podcast_ao.src);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 2.4, a: 'pen' }, { at: c1 + 2.9, a: 'nod' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S), F20 = RES.fan_sl20;
  const cap = caption(c0 - .1, null, S.V ? [['선풍기', '잡음이면'], ['기본값 *0%*']] : [['선풍기', '잡음이', '깔리면'], ['기본값', '*0%*', '줄어듦']]);
  const gw = S.V ? 940 : 1000, gh = S.V ? 420 : 400;
  const gr = lvGraph(L.x, S.V ? 520 : 340, gw, gh, LV.fan);
  const px_ = S.V ? 70 : 1160, py_ = S.V ? 980 : 360, pw = S.V ? 940 : 450;
  const p1 = pill('✗ 기본 -35 dB → 99.6초 그대로', false, px_, py_, pw, 66), p2 = pill(`✓ -sl -20 → ${f1(F20.out)}초`, true, px_, py_ + 90, pw, 66);
  if (!S.V) [p1, p2].forEach(p => p.style.fontSize = '24px');
  const nb = NBX(S);
  return t => {
    cap.render(t);
    const th = lerp(-35, -20, eIO(P(t, c0 + 2.6, c0 + 3.4)));
    gr.draw({ reveal: eIO(P(t, c0 + .1, c0 + 1.6)), th, thOn: fadeIn(t, c0 + 1.2) });
    pillRender(p1, t, c0 + 1.6, false, t > c0 + 3.4 ? .7 : 0); pillRender(p2, t, c0 + 3.6, true);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 1.6, a: 'oops' }, { at: c0 + 3.6, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['명령', '한', '줄', '설치'], ['별점', '*★3.5*']] : [['명령', '한', '줄로', '설치'], ['일반인', '쓸모', '*★3.5*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? L.w : 1100, 200, { fs: S.V ? 23 : 27 });
  const rc = box(L.x, S.V ? 820 : 600, S.V ? L.w : 700, 260, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 76, 3, 5, rc);
  const half = el('div', null, { position: 'absolute', left: (40 + 3 * 88) + 'px', top: '96px', width: '38px', height: '76px', overflow: 'hidden', fontSize: '76px', lineHeight: '76px', color: '#FFC531', opacity: 0 }, rc, '★');
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1); tm.render(t, [{ at: c0 + .5, text: 'py -m pip install unsilence "setuptools<80"', dur: 1.4 }, { at: c0 + 2.2, kind: 'out', text: 'Successfully installed … unsilence-1.0.9' }]);
    upIn(rc, t, c0 + 1.2); sr.render(t, c0 + 1.8); half.style.opacity = t > c0 + 3.0 ? 1 : 0; half.style.transform = `scale(${popIn(t, c0 + 3.0, .4)})`;
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c0 + 3.6, a: 'happy' }]);
  };
};
