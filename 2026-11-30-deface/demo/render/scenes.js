// deface (2026-11-30 픽, 2026-11-30 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)만 씀. 사진은 scikit-image 의 저작권 없는 공개 사진(NASA 우주비행사·사진사·고양이)으로 만든 가상 단체 사진(demo/mksample.py)
// DET = deface 1.5.0 의 얼굴 찾기가 돌려준 상자(그림 대비 0~1)와 점수 (mkdata.py) → 영상 속 점선 상자·점수·흐림 자리는 이 값 그대로
// img/* = deface 가 실제로 만든 결과 그림·영상 정지 화면 (bench.py · mkdata.py)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 15개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '얼굴 흐림 스티커' — 얼굴을 찾아 확신 점수를 매기고, 기준(0.2)을 넘은 곳에만 타원 흐림 스티커를 붙임
const { C, P, eOut, eIO, lerp, popIn, shake, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-11-30 클라우드 시연 결과(운영자 직접 검증 아님) · 사진은 저작권 없는 공개 사진으로 만든 가상 자료',
  '놓치는 얼굴이 있을 수 있음 · 올리기 전 결과를 눈으로 꼭 확인 · 다른 사람 사진은 허락받고 쓰기'];
const STARS = 1647;                                   // GitHub 별 (2026-11-30 검색 API 확인)
const f1 = v => Number(v).toFixed(1), f0 = v => String(Math.round(v));
const COL = f1(RES.collage.sec), VID = f0(RES.video.default_sec), VSC = f0(RES.video.scale_sec);
const NFOUND = RES.conditions.filter(c => c.n02 > 0).length, NCOND = RES.conditions.length;
const SHORT = ['기본', '얼굴 26px', '얼굴 13px', '얼굴 7px', '밝기 5%', '흑백', '조금 흐림', '많이 흐림', '거꾸로 180도', '마스크', '선글라스+마스크', '눈 아래 가림'];
const ZOOM = { 2: 1, 3: 1, 4: 1 };                    // 작은 얼굴 칸은 가운데를 확대한 그림으로 보여 줌
const SCENES = {};

// ---------- 공통 도우미 ----------
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const slideIn = (e, t, a, dx = -300, o = 1) => { const k = popIn(t, a, .5); tf(e, (1 - k) * dx, 0, 1, 0, k > 0 ? Math.min(1, k * 2) * o : 0); return k; };
const upIn = (e, t, a, dy = 300, o = 1) => { const k = popIn(t, a, .5); tf(e, 0, (1 - k) * dy, 1, 0, k > 0 ? o : 0); return k; };
const FMT = { jpg: ['JPG', '#0E7490'], png: ['PNG', '#475569'], mp4: ['MP4', '#7C3AED'], dir: ['폴더', '#B45309'] };
const chipAt = (s, x, y, css = {}) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const out1 = (t, a) => 1 - eIO(P(t, a - .3, a));    // a 직전 0.3초 동안 흐려져 사라짐
// 사진 카드: 위 색 띠(형식 + 파일 이름) + 그림 (ratio = 세로/가로)
function pic(x, y, w, kind, name, src, o = {}) {
  const [lab, col] = FMT[kind]; const fs = o.fs || 24, top = fs + 26, bw = w - 8, bh = Math.round(bw * (o.ratio || 9 / 16));
  const b = box(x, y, w, bh + top + 8, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  el('div', null, { background: col, color: '#fff', fontWeight: '900', fontSize: fs + 'px', padding: '8px 18px', display: 'flex', gap: '12px', alignItems: 'center', whiteSpace: 'nowrap' }, b,
    `<span style="background:#fff;color:${col};border-radius:8px;padding:0 10px">${lab}</span><span>${M.esc(name)}</span>`);
  const body = el('div', null, { position: 'absolute', left: '0', top: top + 'px', width: bw + 'px', height: bh + 'px', overflow: 'hidden', background: '#000' }, b);
  const img = el('img', null, { position: 'absolute', left: '0', top: '0', width: bw + 'px', height: bh + 'px', display: 'block' }, body); img.src = src;
  const over = el('img', null, { position: 'absolute', left: '0', top: '0', width: bw + 'px', height: bh + 'px', display: 'block', opacity: 0 }, body);
  return { b, body, img, over, bw, bh, top, show(s2, a) { over.src = s2; over.style.opacity = a; } };
}
// 얼굴 흐림 스티커 (이 편에서 새로 만듦): 초록 읽기 띠가 왼쪽→오른쪽으로 지나가며 얼굴마다 점선 상자 + 점수 → 타원 창으로 deface 결과(흐림)가 한 얼굴씩 드러남
// 타원 크기 = deface 기본값(상자 × 1.3, scale_bb) — 실제로 흐려진 자리와 같음
function faces(k, dets, blurSrc, o = {}) {
  const scan = el('div', null, { position: 'absolute', top: '0', width: '8px', height: k.bh + 'px', background: '#18C864', boxShadow: '0 0 26px 10px rgba(24,200,100,.45)', opacity: 0 }, k.body);
  const F = dets.map(d => {
    const [x1, y1, x2, y2, sc] = d, X1 = x1 * k.bw, Y1 = y1 * k.bh, W = (x2 - x1) * k.bw, H = (y2 - y1) * k.bh;
    const ex = X1 - W * .15, ey = Y1 - H * .15, ew = W * 1.3, eh = H * 1.3;
    const win = el('div', null, { position: 'absolute', left: ex + 'px', top: ey + 'px', width: ew + 'px', height: eh + 'px', borderRadius: '50%', overflow: 'hidden', opacity: 0 }, k.body);
    const bi = el('img', null, { position: 'absolute', left: -ex + 'px', top: -ey + 'px', width: k.bw + 'px', height: k.bh + 'px' }, win); bi.src = blurSrc;
    const bx = el('div', null, { position: 'absolute', left: X1 + 'px', top: Y1 + 'px', width: W + 'px', height: H + 'px', border: '4px dashed ' + C.orange, borderRadius: '8px', opacity: 0 }, k.body);
    const tag = el('div', null, { position: 'absolute', left: X1 + 'px', top: Math.max(0, Y1 - 34) + 'px', background: C.orange, color: '#fff', fontWeight: '900', fontSize: (o.fs || 20) + 'px', padding: '0 8px', borderRadius: '6px', opacity: 0, whiteSpace: 'nowrap' }, k.body, sc.toFixed(2));
    return { cx: (x1 + x2) / 2, win, bx, tag };
  });
  return {
    render(t, ts, tb, o2 = {}) {   // ts: 읽기 시작, tb: 흐림 시작 (얼굴마다 0.2초 잔물결)
      const d = o2.scanDur || 1.4, sp = P(t, ts, ts + d);
      scan.style.left = (sp * k.bw - 4) + 'px'; scan.style.opacity = sp > 0 && sp < 1 ? 1 : 0;
      F.forEach((f, i) => {
        const seen = ts + f.cx * d, a = fadeIn(t, seen, .3), hideBox = o2.keepBox ? 0 : eIO(P(t, tb + 1.2 + i * .2, tb + 1.7 + i * .2));
        f.bx.style.opacity = a * (1 - hideBox); f.tag.style.opacity = (o2.noTag ? 0 : a) * (1 - hideBox);
        f.win.style.opacity = eOut(P(t, tb + i * .2, tb + .5 + i * .2));
      });
    }
  };
}
// 파일 이름 카드 (폴더 안 파일 목록)
function flist(x, y, w, title, par) {
  const b = box(x, y, w, 10, 'card', { padding: '22px 28px', height: 'auto' }, par);
  el('div', null, { fontSize: '28px', fontWeight: '900', marginBottom: '12px' }, b, title);
  return { b, add(s, css = {}) { return el('div', 'mono', Object.assign({ fontSize: '25px', fontWeight: '800', padding: '6px 0', whiteSpace: 'nowrap', opacity: 0 }, css), b, M.esc(s)); } };
}
const HALF = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><defs><clipPath id="hs"><rect x="0" y="0" width="12" height="24"/></clipPath></defs><path clip-path="url(#hs)" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#FFC531" stroke="#141414" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
function rating(x, y, size, par) {   // 별 3개 반 (★★★½☆)
  const sr = stars(x, y, size, 3, 5, par);
  const h = el('div', null, { position: 'absolute', left: (x + 3 * (size + 12)) + 'px', top: y + 'px' }, par, HALF(size));
  return { render(t, t0) { sr.render(t, t0); const a = popIn(t, t0 + 1.2, .4); h.style.transform = `scale(${a}) rotate(${(1 - a) * -90}deg)`; } };
}
const IMG = s => 'img/' + s;

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 가상 단체 사진 → 명령 한 줄 → 얼굴 6개에 흐림 스티커 + 걸린 시간 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['단체', '사진'], ['*한*', '장']]),
    caption(c1 - .1, c2 - .3, [['*명령*', '한', '줄', '→']]),
    caption(c2 - .06, null, [['얼굴', '*6개만*'], ['흐려짐', COL + '초']])];
  const ph = pic(110, 320, 1000, 'jpg', '가상단체사진.jpg · 1920×1080', IMG('collage.jpg'));
  const fc = faces(ph, DET.collage, IMG('collage-blur.jpg'));
  const tm = term(1150, 330, 450, 220, { fs: 24 });
  const st = stamp(COL + '초', 1250, 640, 64);
  const nb = NB();
  return t => {
    caps.forEach(c => c.render(t));
    dropIn(ph.b, t, c0 - .1, -500, -2);
    const a = popIn(t, c1 - .2, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c1 + .1, text: 'deface 가상단체사진.jpg', dur: 1.2 }, { at: c2 - .2, kind: 'out', text: '✓ …_anonymized.jpg' }]);
    fc.render(t, c2 - .1, c2 + 1.0);
    st.render(t, c2 + 2.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + .4, a: 'point', dir: 'left' }, { at: c2 + 2.4 - .35, a: 'stamp' }, { at: c2 + 4, a: 'happy' }]);
  };
};
// ---- 타이틀: 'deface.' + 별 1,647 → 별점 3.5/5 → 사진 → deface → 얼굴만 흐림 + '무료' 도장 ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.11.30');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '200px', fontWeight: '900', letterSpacing: '-7px', lineHeight: '1', transformOrigin: 'left top', whiteSpace: 'nowrap' }, null, 'deface<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/ORB-HD/deface', 110, 'mono'], ['★ 0', 700, ''], ['MIT · 무료', 890, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '540px', fontSize: '25px' }, null, c[0]));
  const rc = box(1000, 190, 600, 330, 'card', { padding: '34px 40px', transformOrigin: 'right top' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = rating(40, 100, 90, rc);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '220px', fontSize: '60px', fontWeight: '900', transformOrigin: 'left center' }, rc, '3.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 640, 1200, 270, 'card', { padding: '24px 36px', display: 'flex', alignItems: 'center', gap: '26px' });
  const im1 = el('img', null, { width: '320px', height: '180px', border: '4px solid #141414', borderRadius: '12px', flex: 'none' }, fl); im1.src = IMG('collage.jpg');
  const ar1 = el('div', null, { fontSize: '64px', fontWeight: '900', color: C.orange }, fl, '→');
  const mid = el('div', 'mono', { fontSize: '38px', fontWeight: '900', whiteSpace: 'nowrap', padding: '10px 20px', border: '4px dashed #141414', borderRadius: '16px', color: C.orange }, fl, 'deface');
  const ar2 = el('div', null, { fontSize: '64px', fontWeight: '900', color: C.orange }, fl, '→');
  const im2 = el('img', null, { width: '320px', height: '180px', border: '4px solid #141414', borderRadius: '12px', flex: 'none' }, fl); im2.src = IMG('collage-blur.jpg');
  const free = stamp('무료', 1400, 720, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); const top = eIO(P(t, c2 - .3, c2 + .3));
    tf(tag, 0, -top * 60, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, -top * 60 + (1 - wi) * 80, 1 - top * .35, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => { const a = popIn(t, c0 + 1.4 + i * .8); tf(c, 0, (1 - a) * 40 - top * 40, a, 0, Math.min(1, a * 2) * (1 - top)); });
    count(chips[1], t, c0 + 2.2, STARS, 1.6, v => '★ ' + Math.round(v).toLocaleString('en-US'));
    const ri = popIn(t, c1 - .1, .55), rmv = eIO(P(t, c2 - .3, c2 + .3)); tf(rc, 0, (1 - ri) * 300 - rmv * 60, 1 - rmv * .45, 0, ri > 0 ? 1 : 0);
    sr.render(t, c1 + .5); score.style.transform = `scale(${popIn(t, c1 + 2.1)})`;
    const li = popIn(t, c2 + .2, .55); tf(fl, 0, (1 - li) * 500, 1, 0, li > 0 ? 1 : 0);
    [im1, ar1, mid, ar2, im2].forEach((e, i) => { e.style.opacity = fadeIn(t, c2 + .6 + i * .8); });
    free.render(t, c2 + 4.6);
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + 2.1, a: 'nod' }, { at: c2 + 4.6 - .35, a: 'stamp' }]);
  };
};
// ---- 01 무엇인가: 얼굴 한 장 → 점선 상자 + 점수 → 기준 막대(0.2) 넘음 ✓ → 타원 흐림 스티커 → 사진·영상 칩 → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue), sc = RES.conditions[0].th02;
  const caps = capsOf(S, [[['deface', '='], ['*얼굴 흐림 스티커*']], [['①', '얼굴', '찾고'], ['*확신 점수*']], [['②', '0.2', '넘으면'], ['*스티커*']]
    , [['사진·영상', '모두'], ['*모델 내장*']], [['2020년', '공개', '·', '별'], ['*1,647개*']]]);
  const ph = pic(110, 320, 560, 'png', '얼굴 사진 (공개 사진)', IMG('cond01.jpg'), { ratio: 1 });
  const fc = faces(ph, DET.cond01, IMG('cond-out01.jpg'), { fs: 26 });
  const meter = box(720, 330, 880, 250, 'card', { padding: '26px 34px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, meter, '얼굴이라는 확신 점수 (0 ~ 1)');
  const bar = el('div', null, { position: 'absolute', left: '34px', top: '100px', width: '800px', height: '56px', background: '#eee', border: '4px solid #141414', borderRadius: '14px', overflow: 'hidden' }, meter);
  const fill = el('div', null, { position: 'absolute', left: '0', top: '0', bottom: '0', width: '0px', background: C.orange }, bar);
  const th = el('div', null, { position: 'absolute', left: (34 + 800 * .2 - 3) + 'px', top: '88px', width: '6px', height: '80px', background: C.red }, meter);
  el('div', null, { position: 'absolute', left: (34 + 800 * .2 - 60) + 'px', top: '174px', fontSize: '24px', fontWeight: '900', color: C.red, whiteSpace: 'nowrap' }, meter, '기준 0.2');
  const val = el('div', 'mono', { position: 'absolute', right: '34px', top: '24px', fontSize: '44px', fontWeight: '900', color: C.orange }, meter, '0.00');
  const ok = pill('✓ 0.2를 넘음 → 타원 흐림 스티커', true, 720, 610, 880, 70);
  const kinds = [['📷 사진 jpg·png', 720], ['🎞 영상 mp4', 1060]].map(k => chipAt(k[0], k[1], 610, { fontSize: '30px' }));
  const mdl = chipAt('얼굴 찾는 모델(centerface.onnx)이 설치 파일 안에 · 따로 받을 파일 없음', 720, 700, { fontSize: '24px', background: '#D6F5E2' });
  const lic = ['2020년 공개 · 파이썬', '별 ' + STARS.toLocaleString('en-US'), 'MIT · 무료', '1.5.0 · 2023-10-15'].map((s, i) => chipAt(s, 720 + (i % 2) * 440, 790 + Math.floor(i / 2) * 70, { fontSize: '27px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(ph.b, t, c[0] - .05, 500, 2);
    fc.render(t, c[1] + .1, c[2] + 1.6, { keepBox: true, scanDur: 1.2 });
    upIn(meter, t, c[1] + .8);
    const p = eOut(P(t, c[1] + 1.4, c[1] + 3.0)); fill.style.width = (p * sc * 800) + 'px'; val.textContent = (p * sc).toFixed(2);
    th.style.opacity = fadeIn(t, c[2] - .1);
    pillRender(ok, t, c[2] + .8, true, 0, 0); ok.style.opacity = Math.min(+ok.style.opacity || 0, out1(t, c[3]));
    kinds.forEach((k, i) => chipIn(k, t, c[3] + .2 + i * .8));
    chipIn(mdl, t, c[3] + 1.8);
    lic.forEach((k, i) => chipIn(k, t, c[4] + .2 + i * .8, 1));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'point', dir: 'left' }, { at: c[2] + .8, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 02 설치: 파이썬 카드 + 'ffmpeg 따로 필요 없음' → pip 타이핑 → 시간 카운트 + 함께 설치되는 칩 → py -m deface ✗ / deface.deface ✓ ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(S.cue), I = RES.install;
  const caps = capsOf(S, [[['*파이썬*', '만'], ['먼저', '설치']], [['*명령*', '한', '줄로'], ['설치']], [['시연', '설치'], ['*' + f1(I.sec) + '초*']], [['실행은', 'deface를'], ['*두 번*']]]);
  const K = [['🐍 파이썬 3', 'winget install Python.Python.3.13', '#fff'], ['🎞 ffmpeg는 함께 설치됨 (imageio-ffmpeg)', '따로 설치할 것 없음', '#D6F5E2']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 180, 760, 160, 'card', { padding: '22px 30px', background: k[2] });
    el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, b, k[0]); el('div', 'mono', { fontSize: '24px', fontWeight: '700', color: '#555', marginTop: '10px' }, b, k[1]); return b; });
  const tm = term(920, 330, 680, 300, { fs: 25 });
  const num = el('div', null, { position: 'absolute', left: '920px', top: '640px', fontSize: '100px', fontWeight: '900', color: C.orange, textShadow: '5px 5px 0 #141414' }, null, '0.0초');
  const pk = ['opencv-python', 'scikit-image', 'imageio-ffmpeg', 'scipy · numpy …'].map((k, i) => chipAt(k, 920 + (i % 2) * 300, 790 + Math.floor(i / 2) * 64, { fontSize: '24px' }));
  const sz = chipAt(`함께 설치 ${I.n_with}개 · 약 ${I.site_mb}MB`, 1250, 680, { fontSize: '26px' });
  const run = term(110, 700, 760, 200, { fs: 24 });
  const hn = hand('deface를 두 번!', 520, 650, 36, -4);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const oc = out1(t, c[3]);
    cards.forEach((b, i) => slideIn(b, t, c[0] + .2 + i * .9, -500, i === 1 ? oc : 1));
    const a = popIn(t, c[1] - .1, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[1] + .3, text: 'py -m pip install deface', dur: 1.2 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed deface-1.5.0 …' }]);
    num.style.opacity = fadeIn(t, c[2] - .1); count(num, t, c[2], I.sec, 1.6, v => v.toFixed(1) + '초');
    pk.forEach((k, i) => chipIn(k, t, c[2] + 1.8 + i * .8));
    chipIn(sz, t, c[2] + 5.0);
    const r = popIn(t, c[3] - .1, .5); tf(run.el, 0, (1 - r) * 200, 1, 0, r > 0 ? 1 : 0);
    run.render(t, [{ at: c[3] + .2, text: 'py -m deface', dur: .6 }, { at: c[3] + 1.0, kind: 'out', color: '#FF7A6B', text: "No module named deface.__main__" }, { at: c[3] + 1.9, text: 'py -m deface.deface --version', dur: 1.0 }, { at: c[3] + 3.1, kind: 'out', text: '1.5.0' }]);
    hn.render(t, c[3] + 3.4);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.4, a: 'nod' }, { at: c[2] + .2, a: 'point', dir: 'left' }, { at: c[3] + 1.0, a: 'oops' }]);
  };
};
// ---- 03 시연 ①: 단체 사진 → 얼굴 6개 흐림 · 고양이 그대로 → 결과 파일 목록 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['단체', '사진'], ['*' + COL + '초*']], [['얼굴', '*6개*', '모두'], ['고양이는', '그대로']], [['원본은', '그대로,'], ['*새 파일*']]]);
  const ph = pic(110, 320, 1000, 'jpg', '가상단체사진.jpg', IMG('collage.jpg'));
  const fc = faces(ph, DET.collage, IMG('collage-blur.jpg'));
  const tm = term(1150, 330, 450, 200, { fs: 23 });
  const st = stamp(COL + '초', 1290, 560, 56);
  const pills = [['✓ 사람 얼굴 6 / 6', true], ['✓ 고양이 얼굴은 그대로', true]].map((p, i) => pill(p[0], p[1], 1150, 680 + i * 86, 450, 70));
  const catBox = el('div', null, { position: 'absolute', left: (ph.bw * .375) + 'px', top: (ph.bh * .57) + 'px', width: (ph.bw * .2) + 'px', height: (ph.bh * .27) + 'px', border: '5px solid ' + C.green, borderRadius: '14px', opacity: 0 }, ph.body);
  const fl = flist(1150, 330, 450, '📁 같은 폴더');
  const L = [fl.add('가상단체사진.jpg'), fl.add('  └ 원본 그대로', { color: '#777', fontSize: '22px' }), fl.add('가상단체사진_anonymized.jpg', { color: C.orange, fontSize: '22px' }), fl.add('  └ 새 파일 (얼굴 흐림)', { color: '#777', fontSize: '22px' })];
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(ph.b, t, c[0] - .1, 300);
    const o2 = out1(t, c[2]);
    const a = popIn(t, c[0] + .2, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? o2 : 0);
    tm.render(t, [{ at: c[0] + .5, text: 'deface 가상단체사진.jpg', dur: 1.0 }, { at: c[0] + 1.8, kind: 'out', color: '#ddd', text: 'Output: …_anonymized.jpg' }]);
    fc.render(t, c[0] + 1.6, c[0] + 2.8);
    st.render(t, c[0] + 3.4, c[2] - .3);
    pills.forEach((p, i) => { pillRender(p, t, c[1] + .3 + i * .9, true); p.style.opacity = Math.min(+p.style.opacity || 0, o2); });
    catBox.style.opacity = fadeIn(t, c[1] + 1.2) * o2;
    const f = popIn(t, c[2] - .05, .5); tf(fl.b, 0, (1 - f) * 300, 1, 0, f > 0 ? 1 : 0);
    L.forEach((e, i) => { e.style.opacity = fadeIn(t, c[2] + .3 + Math.floor(i / 2) * .9 + (i % 2) * .3); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 3.4 - .35, a: 'stamp' }, { at: c[1] + 1.2, a: 'nod' }, { at: c[2] + 1.6, a: 'happy' }]);
  };
};
// ---- 04 시연 ②: 모자이크 · 검은 상자 · 그림 (카드 3장, 0.8초 이상 간격) + 걸린 시간 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2, 3].map(S.cue), Md = RES.modes;
  const caps = capsOf(S, [[['흐림', '대신'], ['*모자이크*']], [['*검은', '상자*로'], ['덮기']], [['*내', '그림*으로'], ['덮기']], [['어느', '방식이든'], ['약', '*0.6초*']]]);
  const D = [['mosaic', '--replacewith mosaic', Md.mosaic], ['solid', '--replacewith solid --boxes', Md.solid], ['img', '--replacewith img --replaceimg 웃는얼굴그림.png', Md.img]];
  const cards = D.map((d, i) => { const k = pic(110 + i * 505, 360, 485, 'jpg', d[0] === 'mosaic' ? '모자이크' : d[0] === 'solid' ? '검은 상자' : '그림으로 덮기', IMG('collage-' + d[0] + '.jpg'), { fs: 22 });
    const cm = el('div', 'mono', { position: 'absolute', left: (110 + i * 505) + 'px', top: '690px', width: '485px', fontSize: '20px', fontWeight: '800', background: '#fff', border: '3px dashed #c9bd9c', borderRadius: '12px', padding: '10px 12px', whiteSpace: 'normal', wordBreak: 'break-all' }, null, M.esc(d[1]));
    const tt = el('div', 'mono', { position: 'absolute', left: (110 + i * 505) + 'px', top: '800px', fontSize: '44px', fontWeight: '900', color: C.orange }, null, f1(d[2]) + '초');
    return { k, cm, tt }; });
  const st = stamp('약 0.6초', 1300, 820, 52);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((q, i) => { dropIn(q.k.b, t, c[i] - .05, -500, i % 2 ? 3 : -3); q.cm.style.opacity = fadeIn(t, c[i] + .6); q.tt.style.opacity = fadeIn(t, c[3] + .2 + i * .8); });
    st.render(t, c[3] + 2.8);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[2] + .8, a: 'happy' }, { at: c[3] + 2.8 - .35, a: 'stamp' }]);
  };
};
// ---- 05 시연 ③: 얼굴 조건 12칸 → 결과로 바뀜(✓/✗) → 찾은 것 강조 → 놓친 것 빨간 펜 → 손글씨 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2, 3].map(S.cue), R = RES.conditions;
  const caps = capsOf(S, [[['조건', '12가지'], ['*' + NFOUND + '가지* ✓']], [['어둡게·흑백·거꾸로'], ['*마스크*도', '✓']], [['작은·흐린·가린', '얼굴은'], ['*놓침*']], [['올리기', '전'], ['*눈으로*', '확인']]]);
  const T = 150, G = 14;
  const tiles = R.map((r, i) => {
    const x = 110 + (i % 4) * (T + G), y = 330 + Math.floor(i / 4) * (T + 40 + G), n = i + 1, z = ZOOM[n] ? '-zoom' : '';
    const b = box(x, y, T, T + 40, 'card', { padding: '0', overflow: 'hidden' });
    const im = el('img', null, { position: 'absolute', left: '0', top: '0', width: (T - 8) + 'px', height: (T - 8) + 'px' }, b); im.src = IMG(`cond${String(n).padStart(2, '0')}${z}.jpg`);
    const ov = el('img', null, { position: 'absolute', left: '0', top: '0', width: (T - 8) + 'px', height: (T - 8) + 'px', opacity: 0 }, b); ov.src = IMG(`cond-out${String(n).padStart(2, '0')}${z}.jpg`);
    el('div', null, { position: 'absolute', left: '0', right: '0', top: (T - 8) + 'px', textAlign: 'center', fontSize: '16px', fontWeight: '900', whiteSpace: 'nowrap', background: '#fff', lineHeight: '32px' }, b, SHORT[i] + (z ? ' (확대)' : ''));
    const ok = r.n02 > 0;
    const badge = el('div', null, { position: 'absolute', left: (x + T - 50) + 'px', top: (y - 12) + 'px', width: '50px', height: '50px', borderRadius: '50%', background: ok ? C.green : C.red, color: '#fff', fontSize: '30px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid #141414', opacity: 0 }, null, ok ? '✓' : '✗');
    return { b, ov, badge, ok, x, y };
  });
  const panel = box(820, 330, 780, 560, 'card', { padding: '30px 36px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', color: '#666' }, panel, '얼굴을 찾은 조건 (문턱값 0.2)');
  const big = el('div', null, { fontSize: '130px', fontWeight: '900', color: C.orange, lineHeight: '1.1', marginTop: '10px' }, panel, '0');
  el('div', null, { fontSize: '36px', fontWeight: '900', color: '#999', position: 'absolute', left: '230px', top: '150px' }, panel, '/ ' + NCOND);
  const okL = el('div', null, { fontSize: '27px', fontWeight: '800', marginTop: '18px', opacity: 0 }, panel, '✓ 밝기 5% · 흑백 · 조금 흐림 · 거꾸로 · 마스크 · 선글라스+마스크 · 얼굴 13px');
  const ngL = el('div', null, { fontSize: '27px', fontWeight: '800', marginTop: '18px', color: C.red, opacity: 0 }, panel, '✗ 얼굴 7px · 많이 흐림 · 눈 아래 전부 가림');
  const hn = hand('올리기 전 눈으로 확인!', 860, 800, 42, -4);
  const st = M.parent.getBoundingClientRect();
  const rings = tiles.filter(k => !k.ok).map(k => pen(ellipsePath(k.x + T / 2, k.y + (T + 40) / 2, T / 2 + 22, (T + 40) / 2 + 18), 6));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    tiles.forEach((k, i) => { const a = popIn(t, c[0] + .2 + i * .12, .4); tf(k.b, 0, (1 - a) * 60, a, 0, a > 0 ? 1 : 0);
      k.ov.style.opacity = eOut(P(t, c[0] + 2.2 + i * .15, c[0] + 2.7 + i * .15));
      const ba = popIn(t, c[0] + 2.6 + i * .15, .35); tf(k.badge, k.ok ? 0 : shake(t, c[0] + 2.9 + i * .15, .3, 5), 0, ba, 0, ba > 0 ? 1 : 0);
      const dim = t > c[1] && t < c[2] ? (k.ok ? 0 : .7) : t >= c[2] && t < c[3] ? (k.ok ? .7 : 0) : 0;
      k.b.style.filter = dim ? `grayscale(${dim}) opacity(${1 - dim * .5})` : 'none'; });
    const pa = popIn(t, c[0] + 4.4, .5); tf(panel, 0, (1 - pa) * 300, 1, 0, pa > 0 ? 1 : 0);
    count(big, t, c[0] + 4.8, NFOUND, 1.6, v => String(Math.round(v)));
    okL.style.opacity = fadeIn(t, c[1] + .4); ngL.style.opacity = fadeIn(t, c[2] + .4);
    rings.forEach((r, i) => r.set(eOut(P(t, c[2] + .6 + i * .8, c[2] + 1.3 + i * .8)) * out1(t, c[3] + .6)));
    hn.render(t, c[3] + .3);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 4.8, a: 'look' }, { at: c[1] + .6, a: 'nod' }, { at: c[2] + .6, a: 'oops' }]);
  };
};
// ---- 06 시연 ④: 문턱값 막대(0~1) 위 손잡이가 0.2 → 0.9 → 0.02 로 움직이고, 사진이 실제 결과로 바뀜 + 가린 곳 개수 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2, 3].map(S.cue), TH = RES.thresh;
  const caps = capsOf(S, [[['문턱값', '='], ['얼굴로 볼 *기준*']], [['0.9로', '올리면'], ['*3곳*만']], [['0.02로', '낮추면'], ['*' + TH['0.02'] + '곳*']], [['*점수*를', '보며'], ['고르기']]]);
  const ph = pic(110, 320, 960, 'jpg', '가상단체사진.jpg', IMG('collage-blur.jpg'));
  const sl = box(1110, 330, 490, 300, 'card', { padding: '24px 30px' });
  el('div', null, { fontSize: '28px', fontWeight: '900' }, sl, '-t 문턱값');
  const tr = el('div', null, { position: 'absolute', left: '30px', top: '110px', width: '420px', height: '14px', background: '#ddd', borderRadius: '7px', border: '3px solid #141414' }, sl);
  ['0', '0.5', '1'].forEach((s, i) => el('div', 'mono', { position: 'absolute', left: (22 + i * 210) + 'px', top: '138px', fontSize: '20px', fontWeight: '800', color: '#777' }, sl, s));
  const knob = el('div', null, { position: 'absolute', top: '96px', width: '40px', height: '40px', marginLeft: '-20px', borderRadius: '50%', background: C.orange, border: '4px solid #141414' }, sl);
  const kv = el('div', 'mono', { position: 'absolute', left: '30px', top: '180px', fontSize: '48px', fontWeight: '900', color: C.orange }, sl, '0.20');
  const nn = el('div', null, { position: 'absolute', left: '230px', top: '192px', fontSize: '34px', fontWeight: '900' }, sl, '');
  const rows = [['0.2 ~ 0.7', TH['0.2'] + '곳'], ['0.9', TH['0.9'] + '곳'], ['0.02', TH['0.02'] + '곳']].map((r, i) => chipAt(`${r[0]} → ${r[1]}`, 1110, 660 + i * 70, { fontSize: '28px' }));
  const hn = hand('고양이·헬멧까지!', 640, 860, 38, -4);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(ph.b, t, c[0] - .1, 300); upIn(sl, t, c[0] + .4, 300);
    const v = t < c[1] + .3 ? .2 : t < c[2] + .3 ? lerp(.2, .9, eIO(P(t, c[1] + .3, c[1] + 1.3))) : lerp(.9, .02, eIO(P(t, c[2] + .3, c[2] + 1.3)));
    knob.style.left = (30 + v * 420) + 'px'; kv.textContent = v.toFixed(2);
    nn.textContent = t < c[1] + 1.3 ? '→ ' + TH['0.2'] + '곳' : t < c[2] + 1.3 ? '→ ' + TH['0.9'] + '곳' : '→ ' + TH['0.02'] + '곳';
    const s9 = eOut(P(t, c[1] + 1.3, c[1] + 1.8)), s0 = eOut(P(t, c[2] + 1.3, c[2] + 1.8)), sc = eOut(P(t, c[3] + .3, c[3] + .8));
    if (t < c[2] + 1.3) ph.show(IMG('collage-t09.jpg'), s9); else if (t < c[3] + .3) ph.show(IMG('collage-t002.jpg'), s0); else ph.show(IMG('collage-scores.jpg'), sc);
    rows.forEach((r, i) => chipIn(r, t, (i === 0 ? c[0] + 1.2 : c[i] + 1.6)));
    hn.render(t, c[2] + 2.0, .6, c[3]);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.6, a: 'look' }, { at: c[2] + 2.0, a: 'oops' }, { at: c[3] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 07 시연 ⑤: 영상 원본·결과 정지 화면이 2·6·10초로 바뀜 → 소리 알약 → 시간 막대(기본·--scale) → 큰 사진 시간 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2, 3].map(S.cue), V = RES.video, B = RES.big;
  const caps = capsOf(S, [[['12초', '영상'], ['*' + VID + '초*']], [['기본은', '소리', '빠짐'], ['*-k*', '소리', '유지']], [['--scale', '→'], ['*' + VSC + '초*']], [['4000px', '사진'], ['1.8초', '→', '*0.5초*']]]);
  const A = pic(110, 320, 640, 'mp4', '가상영상.mp4 · 원본', IMG('video-src-2.jpg'), { fs: 22 });
  const Bc = pic(790, 320, 640, 'mp4', '결과 · 얼굴 흐림', IMG('video-out-2.jpg'), { fs: 22 });
  const st = stamp(VID + '초', 1450, 380, 56);
  const pills = [['🔇 기본: 소리 빠짐 (영상만)', false], ['🔊 -k: 원래 소리 남음', true]].map((p, i) => pill(p[0], p[1], 110 + i * 680, 760, 640, 70));
  const bars = box(110, 750, 1480, 170, 'card', { padding: '14px 30px' });
  const mx = V.default_sec;
  const rows = [['12초 영상 · 기본', V.default_sec], ['12초 영상 · --scale 640x360', V.scale_sec]].map((q, i) => {
    const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '18px', height: '72px' }, bars);
    el('div', null, { width: '400px', fontSize: '27px', fontWeight: '800', whiteSpace: 'nowrap' }, r, q[0]);
    const bb = el('div', null, { height: '40px', background: i ? C.green : C.orange, borderRadius: '8px', border: '3px solid #141414', width: '0px' }, r);
    const n = el('div', 'mono', { fontSize: '30px', fontWeight: '900' }, r, ''); return { bb, n, v: q[1] }; });
  const bigc = ['4000×2250 사진 · 기본 ' + f1(B.default_sec) + '초', '--scale 1280x720 → ' + f1(B.scale_sec) + '초 · 얼굴 ' + B.scale_n + '개 그대로'].map((s, i) => chipAt(s, 110, 770 + i * 75, { fontSize: '30px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(A.b, t, c[0] - .05, -500, -2); dropIn(Bc.b, t, c[0] + .8, -500, 2);
    const ph = t < c[0] + 3 ? 2 : Math.floor((t - c[0] - 3) / 2.4) % 3 === 0 ? 6 : Math.floor((t - c[0] - 3) / 2.4) % 3 === 1 ? 10 : 2;
    A.img.src = IMG(`video-src-${ph}.jpg`); Bc.img.src = IMG(`video-out-${ph}.jpg`);
    st.render(t, c[0] + 2.4, c[2] - .3);
    const op = out1(t, c[2]);
    pills.forEach((p, i) => { pillRender(p, t, c[1] + .3 + i * .9, i === 1); p.style.opacity = Math.min(+p.style.opacity || 0, op); });
    const b = popIn(t, c[2] - .05, .5); tf(bars, 0, (1 - b) * 300, 1, 0, b > 0 ? out1(t, c[3]) : 0);
    rows.forEach((k, i) => { const p = eOut(P(t, c[2] + .3 + i * .9, c[2] + 1.9 + i * .9)); k.bb.style.width = (p * 820 * k.v / mx) + 'px'; k.n.textContent = p > 0 ? f1(k.v * p) + '초' : ''; });
    bigc.forEach((k, i) => chipIn(k, t, c[3] + .3 + i * .9));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 2.4 - .35, a: 'stamp' }, { at: c[1] + .4, a: 'oops' }, { at: c[2] + 2.2, a: 'nod' }]);
  };
};
// ---- 08 시연 ⑥: 위치 정보 카드(GPS 있음) → 결과 GPS 없음 / -m 이면 남음 → 폴더 파일 목록이 두 번 늘어남 ----
SCENES.demo6 = S => {
  const c = [0, 1, 2, 3].map(S.cue), F = RES.folder;
  const caps = capsOf(S, [[['위치', '정보는'], ['기본으로', '*지워짐*']], [['*-m*', '넣으면'], ['위치까지', '남음']]
    , [['폴더째', '3장'], ['*' + f1(F.sec) + '초*']], [['두', '번', '하면'], ['*이름이 두 번*']]]);
  const mk = (x, name, src, gps, ok) => { const k = pic(x, 330, 460, 'jpg', name, IMG(src), { fs: 22 });
    const g = el('div', null, { position: 'absolute', left: '14px', bottom: '14px', background: ok ? '#fff' : C.red, color: ok ? C.ink : '#fff', border: '3px solid #141414', borderRadius: '10px', padding: '4px 12px', fontSize: '22px', fontWeight: '900', whiteSpace: 'nowrap' }, k.body, gps); return { k, g }; };
  const P1 = mk(110, '위치정보사진.jpg', 'collage.jpg', '📍 GPS 37°33′N 126°58′E (가상)', false);
  const P2 = mk(600, '기본 결과', 'collage-blur.jpg', '✓ GPS 없음', true);
  const P3 = mk(1090, '-m 결과', 'collage-blur.jpg', '📍 GPS 그대로 남음', false);
  const fl = flist(110, 330, 1480, '📁 사진 폴더 (사진 3장)');
  const names = ['가상단체사진', '고양이', '위치정보사진'];
  const L0 = names.map(n => fl.add(`${n}.jpg`)), L1 = names.map(n => fl.add(`${n}_anonymized.jpg`, { color: C.green })), L2 = names.map(n => fl.add(`${n}_anonymized_anonymized.jpg`, { color: C.red }));
  const tm = term(1010, 560, 580, 150, { fs: 24 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const o = out1(t, c[2]);
    [P1, P2, P3].forEach((q, i) => { const at = i === 0 ? c[0] - .05 : i === 1 ? c[0] + 1.8 : c[1] + .2; const a = popIn(t, at, .5); tf(q.k.b, 0, (1 - a) * -400, 1, 0, a > 0 ? o : 0); q.g.style.opacity = fadeIn(t, at + .7); });
    const f = popIn(t, c[2] - .05, .5); tf(fl.b, 0, (1 - f) * 300, 1, 0, f > 0 ? 1 : 0);
    L0.forEach((e, i) => { e.style.opacity = fadeIn(t, c[2] + .2); });
    L1.forEach((e, i) => { e.style.opacity = fadeIn(t, c[2] + 1.8 + i * .2); });
    L2.forEach((e, i) => { e.style.opacity = fadeIn(t, c[3] + 1.6 + i * .2); });
    const a = popIn(t, c[2] + .4, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[2] + .6, text: 'deface 사진폴더', dur: .8 }, { at: c[3] + .5, text: 'deface 사진폴더', dur: .8 }]);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 2.5, a: 'nod' }, { at: c[1] + .9, a: 'oops' }, { at: c[3] + 1.8, a: 'look' }]);
  };
};
// ---- 09 옵션: 옵션 카드(0.8초 간격) 3줄 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['자주', '쓰는'], ['*옵션*', '모음']], [['*-o*', '·', '*-t*', '·'], ['*--draw-scores*']], [['*--replacewith*'], ['*--boxes*']], [['*-k*', '·', '*--scale*', '·', '*-m*']]]);
  const O = [[['-o 결과.jpg', '결과 이름 (기본: _anonymized)'], ['-t 0.2', '문턱값 (기본 0.2)'], ['--draw-scores', '점수 표시']], [['--replacewith', 'blur·mosaic·solid·img'], ['--boxes', '타원 대신 네모'], ['--mosaicsize 20', '모자이크 칸 크기']], [['-k', '영상 소리 유지'], ['--scale 640x360', '찾는 그림 줄여 빠르게'], ['-m', '사진 정보(GPS 등) 유지']]];
  const cards = O.map((row, r) => row.map((o, i) => { const b = box(110 + i * 500, 340 + r * 195, 470, 175, 'card', { padding: '20px 24px' });
    el('div', 'mono', { fontSize: '32px', fontWeight: '900', color: C.orange, whiteSpace: 'nowrap' }, b, M.esc(o[0])); el('div', null, { fontSize: '28px', fontWeight: '800' }, b, o[1]); return { b, r, i }; })).flat();
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach(k => { const at = c[k.r + 1] + .1 + k.i * .8; const a = popIn(t, at, .45); tf(k.b, 0, (1 - a) * 200, 1, 0, a > 0 ? Math.min(1, a * 2) : 0); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 1.6, a: 'nod' }, { at: c[3] + 1.6, a: 'happy' }]);
  };
};
// ---- 10 쓸 곳: 카드 3장(0.8초 간격) + 카드마다 예시 명령 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['①', '아이', '사진'], ['*단톡방* 올리기 전']], [['②', '거리·행사'], ['*영상* 속 사람']], [['③', '*폴더째*'], ['위치 정보도 지움']]]);
  const U = [['person', '단톡방·SNS 전에', 'collage-blur.jpg', 'deface 사진.jpg'], ['image', '영상 속 사람', 'video-out-6.jpg', 'deface -k 영상.mp4'], ['file', '폴더째 한꺼번에', 'collage-mosaic.jpg', 'deface 사진폴더']];
  const cards = U.map((u, i) => { const b = box(110 + i * 500, 340, 460, 560, 'card', { padding: '26px' });
    const hd = el('div', null, { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }, b, iconTile(u[0], 72)); el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, hd, u[1]);
    const im = el('img', null, { width: '100%', height: '230px', objectFit: 'cover', border: '3px solid #141414', borderRadius: '12px', display: 'block', marginBottom: '22px' }, b); im.src = IMG(u[2]);
    const ln = el('div', 'mono', { background: '#F4EFE6', border: '3px dashed #c9bd9c', borderRadius: '14px', padding: '16px', fontSize: '26px', fontWeight: '800', whiteSpace: 'nowrap', overflow: 'hidden' }, b, M.esc(u[3])); return { b, ln }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => { dropIn(k.b, t, c[i] - .05, 500, i % 2 ? 5 : -5); const a = P(t, c[i] + .6, c[i] + 1.4); k.ln.style.clipPath = `inset(0 ${100 - a * 100}% 0 0)`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[1] + 1.2, a: 'nod' }, { at: c[2] + 1.8, a: 'happy' }]);
  };
};
// ---- 11 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(①) + 밑줄(③) ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['아쉬운', '점도'], ['*짚어*', '보겠습니다']], [['①', '작은·흐린·가린'], ['얼굴은 *놓침*']], [['②', '명령어', '도구'], ['*약 700MB*']], [['③', '*덮어씀*', '·'], ['소리 빠짐']], [['④', '마지막', '버전'], ['*2023년 10월*']]]);
  const K = [['아주 작은·많이 흐린·많이 가린 얼굴은 놓침', `조건 ${NCOND}가지 중 ${NCOND - NFOUND}가지 놓침 (얼굴 7px · 많이 흐림 · 눈 아래 가림)`], ['화면 없는 명령어 도구 · 설치 약 700MB', `함께 설치되는 프로그램 ${RES.install.n_with}개 (opencv-python 약 288MB · imageio-ffmpeg 165MB)`],
    ['같은 이름 덮어씀 · 영상 소리는 기본으로 빠짐', '묻지 않음 · 소리는 -k 를 넣어야 남음'], ['마지막 버전 1.5.0 (2023-10-15)', '그 뒤로 새 버전 없음 (2026-11-30 확인)']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 150, 1480, 132, 'card', { display: 'flex', alignItems: 'center', gap: '26px', padding: '0 30px' });
    el('div', null, { minWidth: '68px', height: '68px', borderRadius: '16px', background: C.red, color: '#fff', fontWeight: '900', fontSize: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }, b, String(i + 1));
    const tx = el('div', null, {}, b); const sp = k[0].split(' · '); const h = el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, tx, `<span>${M.esc(sp[0])}</span>` + (sp.length > 1 ? ' · ' + M.esc(sp.slice(1).join(' · ')) : '')); el('div', null, { fontSize: '25px', fontWeight: '700', color: '#666', whiteSpace: 'nowrap' }, tx, M.esc(k[1])); return { b, h }; });
  const r0 = cards[0].h.firstChild.getBoundingClientRect(), r1 = cards[2].h.firstChild.getBoundingClientRect(), s = M.parent.getBoundingClientRect();
  const ring = pen(ellipsePath((r0.left + r0.right) / 2 - s.left, (r0.top + r0.bottom) / 2 - s.top + 2, r0.width / 2 + 26, r0.height / 2 + 6), 6);
  const ul = pen(`M${r1.left - s.left - 6} ${r1.bottom - s.top + 2} C ${r1.left - s.left + r1.width * .4} ${r1.bottom - s.top - 4}, ${r1.left - s.left + r1.width * .7} ${r1.bottom - s.top + 6}, ${r1.right - s.left + 8} ${r1.bottom - s.top}`, 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => slideIn(k.b, t, c[i + 1] - .1, -500));
    ring.set(eOut(P(t, c[1] + .6, c[1] + 1.3))); ul.set(eOut(P(t, c[3] + .6, c[3] + 1.2)));
    nb.render(t, [{ at: c[1] + .4, a: 'enter' }, { at: c[1] + .6, a: 'pen' }, { at: c[3] + .6, a: 'oops' }, { at: c[4] + .8, a: 'look' }]);
  };
};
// ---- 정리: 체크리스트 3줄(✓가 하나씩) ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['deface', '='], ['*얼굴 흐림 스티커*']], [['단체', '사진', COL + '초,'], ['조건 *' + NFOUND + '/' + NCOND + '*']], [['올리기', '전'], ['*눈으로*', '확인']]]);
  const L = ['deface = 얼굴에만 붙는 흐림 스티커 (사진·영상)', `가상 단체 사진 6명 ${COL}초 · 얼굴 조건 ${NCOND}가지 중 ${NFOUND}가지`, '올리기 전 눈으로 확인 · 영상 소리는 -k · 위치 정보는 기본 삭제'];
  const cd = box(110, 340, 1480, 540, 'card', { padding: '40px 50px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '30px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '76px', height: '76px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '58px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: '38px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .2, 400);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? '✓' : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'deface · 얼굴 흐림 스티커', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['단톡방', '올리기', '전'], ['*얼굴 가리기*']], { size: S.V ? 84 : 78 });
  const ph = pic(L.x, S.V ? 560 : 330, S.V ? L.w : 1000, 'jpg', '가상단체사진.jpg', IMG('collage.jpg'));
  const fc = faces(ph, DET.collage, IMG('collage-blur.jpg'));
  const nb = NBX(S);
  return t => {
    cap.render(t); dropIn(ph.b, t, c0 + .2, -600, -2);
    fc.render(t, c0 + 1.2, c0 + 2.6);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.4, a: 'look' }, { at: c0 + 3.4, a: 'happy' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['*deface*'], ['얼굴만', '자동', '흐림']]), caption(c1 - .1, null, [['6명', '얼굴'], ['*' + COL + '초*']])];
  const tm = term(L.x, L.y, S.V ? L.w : 700, 200, { fs: S.V ? 28 : 25 });
  const ph = pic(S.V ? L.x : 860, S.V ? 760 : 330, S.V ? L.w : 740, 'jpg', '결과: …_anonymized.jpg', IMG('collage.jpg'));
  const fc = faces(ph, DET.collage, IMG('collage-blur.jpg'), { fs: S.V ? 18 : 16 });
  const st = stamp(COL + '초', S.V ? 680 : 1300, S.V ? 1340 : 820, 64);
  const cat = pill('✓ 고양이 얼굴은 그대로', true, L.x, S.V ? 1360 : 600, S.V ? 560 : 700, 70);
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t));
    const a = popIn(t, c0 + .2, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c0 + .6, text: 'deface 가상단체사진.jpg', dur: 1.2 }]);
    const v = popIn(t, c1 - .2, .5); tf(ph.b, 0, (1 - v) * 300, 1, 0, v > 0 ? 1 : 0);
    fc.render(t, c1 + .1, c1 + 1.2, { noTag: !S.V });
    st.render(t, c1 + 2.0); pillRender(cat, t, c1 + 3.0, true);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.4, a: 'point', dir: 'left' }, { at: c1 + 2.0 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['모자이크·상자'], ['*영상*도', '됨']]), caption(c1 - .1, null, [['위치', '정보도'], ['*기본으로 지움*']])];
  const G = [['모자이크', 'collage-mosaic.jpg', 'jpg'], ['검은 상자', 'collage-solid.jpg', 'jpg'], ['영상 · 얼굴 흐림', 'video-out-6.jpg', 'mp4']];
  const POS = S.V ? [[70, 520, 460], [550, 520, 460], [70, 860, 460]] : [[110, 330, 470], [610, 330, 470], [1110, 330, 470]];
  const cards = G.map((f, i) => pic(POS[i][0], POS[i][1], POS[i][2], f[2], f[0], IMG(f[1]), { fs: 22 }));
  const GY = S.V ? [1000, 1110, 1220] : [700, 790, 880], GW = S.V ? L.w : 900;
  const gps = [['📍 원본 사진: GPS 있음', false], ['✓ deface 결과: GPS 없음 (기본)', true], ['✗ -m 을 넣으면 GPS 남음', false]].map((q, i) => pill(q[0], q[1], L.x, GY[i] - (S.V ? 0 : 20), GW, S.V ? 80 : 70));
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t));
    const o = S.V ? out1(t, c1) : 1;
    cards.forEach((k, i) => { const a = popIn(t, c0 + .2 + i * .9, .5); tf(k.b, 0, (1 - a) * -400, 1, 0, a > 0 ? o : 0); });
    gps.forEach((p, i) => pillRender(p, t, c1 + .2 + i * .9, i === 1));
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c1 + 2.0, a: 'oops' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['작은·흐린', '얼굴'], ['*놓침*', '→', '확인']]);
  const N = [4, 8, 12], T = S.V ? 290 : 300;
  const tiles = N.map((n, i) => { const x = L.x + i * (T + (S.V ? 25 : 40)), y = S.V ? 540 : 340; const b = box(x, y, T, T + 44, 'card', { padding: '0', overflow: 'hidden' });
    const im = el('img', null, { width: (T - 8) + 'px', height: (T - 8) + 'px', display: 'block' }, b); im.src = IMG(`cond-out${String(n).padStart(2, '0')}${ZOOM[n] ? '-zoom' : ''}.jpg`);
    el('div', null, { textAlign: 'center', fontSize: '24px', fontWeight: '900', background: '#fff' }, b, '✗ ' + SHORT[n - 1] + (ZOOM[n] ? ' (확대)' : ''));
    return b; });
  const pills = [['✗ 얼굴을 못 찾으면 흐리지 않음', false], ['✓ 올리기 전 결과를 눈으로 확인', true]].map((p, i) => pill(p[0], p[1], L.x, (S.V ? 960 : 740) + i * (S.V ? 110 : 90), S.V ? L.w : 900, S.V ? 80 : 74));
  const nb = NBX(S);
  return t => {
    cap.render(t); tiles.forEach((b, i) => { const a = popIn(t, c0 + .3 + i * .9, .5); tf(b, shake(t, c0 + .6 + i * .9, .3, 5), (1 - a) * 60, a, 0, a > 0 ? 1 : 0); });
    pills.forEach((p, i) => pillRender(p, t, c0 + 3.0 + i * .9, i === 1));
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + .8, a: 'oops' }, { at: c0 + 3.9, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['설치는'], ['*명령 한 줄*']]);
  const tm = term(L.x, S.V ? 560 : 360, S.V ? L.w : 880, S.V ? 250 : 220, { fs: S.V ? 32 : 30 });
  const nb = NBX(S); const rc = box(S.V ? L.x : 1060, S.V ? 860 : 360, S.V ? L.w : 540, 300, 'card', { padding: '34px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점'); const sr = rating(40, 100, S.V ? 112 : 78, rc);
  return t => { cap.render(t); const a = popIn(t, c0, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0); tm.render(t, [{ at: c0 + .4, text: 'py -m pip install deface', dur: 1.4 }]);
    const b = popIn(t, c0 + 1.6, .5); tf(rc, 0, (1 - b) * 200, 1, 0, b > 0 ? 1 : 0); sr.render(t, c0 + 2.0);
    nb.render(t, [{ at: c0 + .2, a: 'enter' }, { at: c0 + .7, a: 'point', dir: 'left' }, { at: c0 + 2.6, a: 'happy' }]); };
};
