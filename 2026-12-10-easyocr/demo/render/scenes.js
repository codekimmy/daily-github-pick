// EasyOCR (2026-12-10 픽, 2026-12-10 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES(= demo/results.json 시연 측정값)·OUT(EasyOCR가 실제로 읽은 글, 정답과 다른 글자 표시)·TESS(테서랙트 비교)만 씀
// 그림: img/ = 시연용 가상 자료(demo/mksample.py) — 단톡방 공지 캡처·관리비 안내문 사진·강의 캡처 10장·작은 글씨·누운 사진
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 10개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '받아쓰기 도우미' — 사진을 보고 글자를 받아 적어 줌 (틀린 글자는 사람이 원본과 대조)
// 이 편에서 새로 만든 연출: 읽는 띠가 지나가는 사진 카드(imgCard — scan) · 받아 적은 글 카드(ocrCard — 한 줄씩 찍히고 틀린 글자만 빨강)
//   · 캡처 10장이 폴더로 빨려 들어가고 글 파일로 나오는 줄(batchRow)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-10 클라우드 시연 결과(운영자 직접 검증 아님) · 캡처·사진은 모두 시연용 가상 자료',
  '꺼낸 글은 원본과 대조해 확인 · 계좌번호·금액은 특히 한 글자씩 확인'];
const IMGS = ['img/가상_단톡방공지.png', 'img/가상_관리비안내문.jpg', 'img/가상_작은글씨.png', 'img/가상_누운사진.png', 'img/가상_택배문자.png']
  .concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `img/강의_${String(i).padStart(2, '0')}.png`));
const SLIDE = i => `img/강의_${String(i).padStart(2, '0')}.png`;
const f1 = v => Number(v).toFixed(1);
const R = RES, SL = R.slides, NOTICE = R['가상_단톡방공지.png'], BILL = R['가상_관리비안내문.jpg'], SMALL = R['가상_작은글씨.png'], ROT = R['가상_누운사진.png'], PARCEL = R['가상_택배문자.png'];
const TOOLSEC = Number(R.tool_slides.log.slice(-1)[0].match(/전체 ([\d.]+)초/)[1]);   // 예제 파일 10장 (31.6초)
const OK_SL = SL.chars - SL.missing, OK_TS = R.tess.slides_chars - R.tess.slides_missing;
const SCENES = {};

// ---------- 공통 도우미 ----------
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const upIn = (e, t, a, dy = 300, o = 1) => { const k = popIn(t, a, .5); tf(e, 0, (1 - k) * dy, 1, 0, k > 0 ? o : 0); return k; };
const chipAt = (s, x, y, css = {}, par) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), par || null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const big = (x, y, s, size = 100, par, col = C.orange) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', color: col, textShadow: '5px 5px 0 #141414', whiteSpace: 'nowrap' }, par || null, s);
const label = (x, y, s, size = 30, par, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, css), par || null, s);
const halfStar = (x, y, s, par) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px' }, par, `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><defs><linearGradient id="hs${x}${y}"><stop offset="50%" stop-color="#FFC531"/><stop offset="50%" stop-color="#fff"/></linearGradient></defs><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="url(#hs${x}${y})" stroke="#141414" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
const halfIn = (e, t, a) => { const k = popIn(t, a, .4); e.style.transform = `scale(${k}) rotate(${(1 - k) * -90}deg)`; };
const band = (b, h, text, col, badge, badgeCol, fs = 25) => {
  const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: h + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: col, fontSize: fs + 'px', fontWeight: '900', whiteSpace: 'nowrap', overflow: 'hidden' }, b);
  if (badge) el('span', null, { background: badgeCol || C.ink, color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (fs - 4) + 'px' }, bar, badge);
  el('span', null, {}, bar, M.esc(text)); return bar;
};

// 사진 카드: 시연용 가상 그림 + 위 이름 띠 + 초록 '읽는 띠'가 위에서 아래로 지나감 (EasyOCR가 글자를 찾는 동안)
// draw(t, { reveal: 0~1 위에서부터 보임, scan: 0~1 읽는 띠 자리 (null 이면 숨김), rot: 그림 돌림(도) })
function imgCard(x, y, w, src, ratio, o = {}) {
  const h = Math.round(w * ratio), bh = o.band ? 50 : 0;
  const b = box(x, y, w + 8, h + 8 + bh, 'card', { padding: '0', overflow: 'hidden', background: o.bg || '#fff' }, o.par);
  if (o.band) band(b, bh, o.band, o.bandCol || '#E3EDF8', o.badge, o.badgeCol, o.fs || 25);
  const wrapI = el('div', null, { position: 'absolute', left: '0', top: bh + 'px', width: w + 'px', height: h + 'px', overflow: 'hidden' }, b);
  const im = el('img', null, { position: 'absolute', left: '0', top: '0', width: w + 'px', height: h + 'px', objectFit: 'contain', imageRendering: o.pixel ? 'pixelated' : 'auto' }, wrapI); im.src = src;
  const sc = el('div', null, { position: 'absolute', left: '0', right: '0', height: '70px', background: 'linear-gradient(rgba(24,200,100,0),rgba(24,200,100,.45))', borderBottom: '6px solid #18C864', opacity: 0 }, wrapI);
  return { b, h: h + bh + 8, draw(t, d = {}) {
    const rv = d.reveal ?? 1; wrapI.style.clipPath = `inset(0 0 ${(1 - rv) * 100}% 0)`;
    if (d.scan != null && d.scan > 0 && d.scan < 1) { sc.style.opacity = 1; sc.style.top = (d.scan * h - 70) + 'px'; } else sc.style.opacity = 0;
  } };
}
// 받아 적은 글 카드: EasyOCR가 실제로 읽은 줄(OUT[파일])이 한 줄씩 찍힘. 정답과 다른 글자는 markAt 부터 빨간 바탕
// draw(t, a, gap, markAt, hl = { 줄번호: 색 }, hlAt)
function ocrCard(x, y, w, h, key, o = {}) {
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }, o.par);
  const bh = 50; band(b, bh, o.band || '읽은 글', o.bandCol || '#E2F3EA', o.badge || 'TXT', o.badgeCol || C.green, o.fs2 || 25);
  const fs = o.fs || 27, lh = o.lh || fs * 1.55, lines = o.lines || OUT[key];
  const bads = [];
  const rows = lines.map((segs, i) => {
    const r = el('div', null, { position: 'absolute', left: '18px', right: '14px', top: (bh + 14 + i * lh) + 'px', fontSize: fs + 'px', fontWeight: '700', lineHeight: '1.35', whiteSpace: 'nowrap', overflow: 'hidden', padding: '0 8px', borderRadius: '6px' }, b);
    segs.forEach(([s, bad]) => { const sp = el('span', null, { borderRadius: '5px', padding: '0 1px' }, r, M.esc(s)); if (bad) bads.push(sp); });
    return r;
  });
  return { b, rows, rowY: i => y + bh + 14 + i * lh, draw(t, a, gap = .25, markAt = 1e9, hl = {}, hlAt = 1e9) {
    rows.forEach((r, i) => { const k = P(t, a + i * gap, a + i * gap + .2); r.style.opacity = k; r.style.transform = `translateX(${(1 - eOut(k)) * -24}px)`; r.style.background = hl[i] && t >= hlAt ? hl[i] : 'transparent'; });
    const m = t >= markAt; bads.forEach(s => { s.style.background = m ? C.red : 'transparent'; s.style.color = m ? '#fff' : ''; });
  } };
}
// 파일 꼬리표 (PNG·TXT 등)
const TAGC = { PNG: '#1E8FB8', JPG: '#8A4FD8', TXT: '#18A058', BAT: '#141414', PY: '#F2A900' };
function fileTag(x, y, ext, name, o = {}) {
  const s = o.s || 1, w = 130 * s, h = 165 * s;
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden', borderRadius: (14 * s) + 'px', background: '#fff' }, o.par);
  for (let i = 0; i < 4; i++) el('div', null, { position: 'absolute', left: (16 * s) + 'px', right: (i === 3 ? 50 * s : 16 * s) + 'px', top: ((18 + i * 19) * s) + 'px', height: (7 * s) + 'px', background: '#DDD', borderRadius: '4px' }, b);
  el('div', null, { position: 'absolute', left: 0, right: 0, bottom: 0, height: (56 * s) + 'px', background: TAGC[ext] || C.ink, color: '#fff', fontSize: (30 * s) + 'px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '3px solid #141414' }, b, ext);
  const nm = name ? el('div', null, { position: 'absolute', left: (x - 40) + 'px', width: (w + 80) + 'px', top: (y + h + 10) + 'px', textAlign: 'center', fontSize: Math.round(23 * s) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, o.par || null, M.esc(name)) : null;
  return { el: b, nm, show(t, a, dy = -400) { const k = dropIn(b, t, a, dy, -4); if (nm) nm.style.opacity = fadeIn(t, a + .3); return k; } };
}
// 캡처 10장 줄: 작은 강의 캡처 그림 10장이 차례로 떨어지고(0.8초 간격 이상은 길어지므로 한 묶음 '잔물결'), 처리되면 초록 ✓ 테두리
function batchRow(x, y, w, cols, o = {}) {
  const gap = 14, tw = (w - gap * (cols - 1)) / cols, th = tw * .5625;
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n, i) => {
    const cx = x + (i % cols) * (tw + gap), cy = y + Math.floor(i / cols) * (th + gap + (o.rowGap || 0));
    const b = box(cx, cy, tw, th, 'card', { padding: '0', overflow: 'hidden', borderRadius: '10px', boxShadow: '4px 4px 0 #141414', borderWidth: '3px' }, o.par);
    const im = el('img', null, { width: '100%', height: '100%', display: 'block' }, b); im.src = SLIDE(n);
    const ck = el('div', null, { position: 'absolute', right: '6px', top: '4px', width: '40px', height: '40px', borderRadius: '50%', background: C.green, color: '#fff', fontSize: '28px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #141414', opacity: 0 }, b, '✓');
    return { b, ck };
  });
  return { items, th, draw(t, a, doneAt = 1e9, doneGap = 0) {
    items.forEach((it, i) => { dropIn(it.b, t, a + i * .15, -300, (i % 2 ? 3 : -3)); const d = popIn(t, doneAt + i * doneGap, .35); it.ck.style.opacity = d > 0 ? 1 : 0; it.ck.style.transform = `scale(${d})`; it.b.style.borderColor = d > .5 ? C.green : '#141414'; });
  } };
}
const curve = (x1, y1, x2, y2, bend = 60) => pen(arrowPath(x1, y1, x2, y2, bend), 7, C.red);

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 단톡방 공지 캡처(읽는 띠) → 글 10줄 → 7.9초 도장 → 계좌번호 줄 초록 ✓ ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['단톡방', '공지', '캡처'], ['속', '*계좌번호*']]), caption(c1 - .1, c2 - .3, [['캡처', '1장', '→'], ['*글 ' + OUT['가상_단톡방공지.png'].length + '줄*', '· ' + f1(NOTICE.sec) + '초']]),
    caption(c2 - .06, null, [[NOTICE.truth_chars + '자', '중'], ['*' + (NOTICE.truth_chars - NOTICE.missing) + '자*', '그대로']])];
  const ic = imgCard(150, 300, 330, IMGS[0], 1280 / 720, { band: '가상 단톡방 공지.png', badge: 'PNG', badgeCol: TAGC.PNG, fs: 21 });
  const ar = big(560, 520, '→', 110);
  const oc = ocrCard(730, 330, 860, 590, '가상_단톡방공지.png', { band: '가상_단톡방공지.txt · ' + OUT['가상_단톡방공지.png'].length + '줄', fs: 30 });
  const st = stamp(f1(NOTICE.sec) + '초', 1300, 820, 66);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(ic.b, t, c0 + .1, -500, -2); ic.draw(t, { scan: P(t, c0 + 1.2, c0 + 3.4) || null });
    ar.style.opacity = fadeIn(t, c1 - .2);
    upIn(oc.b, t, c1, 400); oc.draw(t, c1 + .4, .25, 1e9, { 5: '#D8F3E3' }, c2 + .6);
    st.render(t, c1 + 3.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.3, a: 'look' }, { at: c1 + 3.05, a: 'stamp' }, { at: c2 + .7, a: 'nod' }]);
  };
};
// ---- 01 보통은 이렇게: 캡처 도구 카드(텍스트 작업 단추 + 내 PC) → 웹사이트 카드(사진 → 서버 화살표) → 캡처 10장 × 10번 되풀이 ----
SCENES.usual = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['①', '*캡처 도구*'], ['텍스트 작업']]), caption(c[1] - .1, c[2] - .3, [['내 PC 안에서', '처리'], ['*캡처 한 장씩*']]),
    caption(c[2] - .1, c[3] - .3, [['②', '글자 인식'], ['*웹사이트*', '→ 서버로']]), caption(c[3] - .06, null, [['캡처', '10장이면?'], ['*10번*', '되풀이']])];
  const k1 = box(110, 330, 700, 330, 'card', { padding: '0', overflow: 'hidden' });
  band(k1, 50, '① 윈도우 캡처 도구', '#E3EDF8', 'Windows', C.ink, 24);
  const shot = box(30, 80, 330, 190, 'card', { padding: '0', overflow: 'hidden', boxShadow: 'none', borderWidth: '3px' }, k1); const si = el('img', null, { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }, shot); si.src = IMGS[0];
  const btn = el('div', 'chip', { left: '400px', top: '100px', fontSize: '28px', background: C.yellow }, k1, '텍스트 작업');
  const cp = el('div', 'chip', { left: '400px', top: '180px', fontSize: '26px' }, k1, '모든 텍스트 복사');
  const local = pill('✓ 내 PC 안에서', true, 110, 690, 300); const one = pill('✗ 한 번에 한 장', false, 440, 690, 300);
  const k2 = box(870, 330, 720, 330, 'card', { padding: '0', overflow: 'hidden' });
  band(k2, 50, '② 글자 인식 웹사이트', '#FBE4D6', 'WEB', C.orange, 24);
  const ph = fileTag(50, 100, 'PNG', '', { par: k2, s: .9 });
  const cloud = el('div', null, { position: 'absolute', left: '470px', top: '95px', width: '200px', height: '140px', borderRadius: '70px', background: '#E3EDF8', border: '4px solid #141414', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', fontWeight: '900' }, k2, '서버');
  const fly = el('div', null, { position: 'absolute', left: '200px', top: '140px', fontSize: '60px', fontWeight: '900', color: C.orange }, k2, '→ → →');
  const up = pill('사진을 밖으로 올림', false, 870, 690, 330);
  const rep = box(110, 780, 1480, 140, 'card', { padding: '0', background: '#FFF6D6' });
  const mini = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => { const b = box(24 + (i - 1) * 112, 22, 96, 54, 'card', { padding: '0', overflow: 'hidden', boxShadow: 'none', borderWidth: '2px', borderRadius: '6px' }, rep); const im = el('img', null, { width: '100%', height: '100%' }, b); im.src = SLIDE(i); return b; });
  const cnt = label(1170, 34, '', 60, rep, { color: C.red });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(k1, t, c[0] + .1, -500, -1); chipIn(btn, t, c[0] + 1.0); btn.style.transform += ` scale(${1 + .08 * Math.sin(P(t, c[0] + 1.6, c[0] + 2.4) * Math.PI)})`; chipIn(cp, t, c[0] + 2.2);
    pillRender(local, t, c[1] + .5, true); pillRender(one, t, c[1] + 1.6, false);
    dropIn(k2, t, c[2] + .1, -500, 1); ph.show(t, c[2] + .5); cloud.style.opacity = fadeIn(t, c[2] + .8);
    const fk = P(t, c[2] + 1.2, c[2] + 2.4); fly.style.clipPath = `inset(0 ${100 - fk * 100}% 0 0)`; pillRender(up, t, c[2] + 2.4, false);
    upIn(rep, t, c[3] - .1, 200); mini.forEach((b, i) => { const k = popIn(t, c[3] + .3 + i * .12, .3); tf(b, 0, (1 - k) * -40, 1, 0, k > 0 ? 1 : 0); });
    const n = Math.min(10, Math.floor(P(t, c[3] + .6, c[3] + 2.4) * 10)); cnt.textContent = t >= c[3] + .6 ? '× ' + Math.max(1, n) + '번' : '';
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'nod' }, { at: c[2] + 2.5, a: 'look' }, { at: c[3] + 2.5, a: 'oops' }]);
  };
};
// ---- 02 오늘의 해결책: EasyOCR 이름 → 받아쓰기 도우미(사진 → 연필 → 글) → 별점 3.5 → 칩(80+ 언어·Apache-2.0) → 모델 받기 막대 → 별 ----
SCENES.tool = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['오늘의', '해결책']]), caption(c[1] - .1, c[2] - .3, [['사진 속', '글자', '→'], ['*복사할 수 있는 글*']]), caption(c[2] - .1, c[3] - .3, [['*받아쓰기*', '도우미']]),
    caption(c[3] - .1, c[4] - .3, [['일반인', '쓸모'], ['*★3.5*', '/ 5']]), caption(c[4] - .1, c[5] - .3, [['한국어', '포함'], ['*80개*', '넘는 언어']]), caption(c[5] - .1, c[6] - .3, [['모델은', '처음', '한 번만'], ['그다음은', '*내 PC 안에서*']]),
    caption(c[6] - .06, null, [['GitHub', '별'], ['*약 3만*']])];
  const word = el('div', null, { position: 'absolute', left: '110px', top: '330px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', whiteSpace: 'nowrap' }, null, 'EasyOCR<span style="color:#FF5A1F">.</span>');
  const ph = imgCard(110, 540, 300, IMGS[4], 300 / 900, { band: '사진', fs: 20 });
  const pencil = big(470, 560, '✎', 110, null, C.ink);
  const tx = ocrCard(640, 520, 520, 210, '가상_택배문자.png', { band: '받아 적은 글', fs: 22, fs2: 22 });
  const rc = box(1200, 330, 400, 270, 'card', { padding: '26px 34px' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(34, 86, 58, 3, 5, rc), hs = halfStar(34 + 3 * 70, 86, 58, rc);
  const score = el('div', null, { position: 'absolute', left: '34px', top: '170px', fontSize: '52px', fontWeight: '900' }, rc, '3.5 <span style="color:#999;font-size:38px">/ 5</span>');
  const chips = [['한국어 · 영어 함께', 1200, 640], ['80개 넘는 언어', 1200, 710], ['Apache-2.0 · 무료', 1200, 780]].map(([s, x, y]) => chipAt(s, x, y));
  const dl = box(110, 760, 1050, 120, 'card', { padding: '0', background: '#fff' });
  label(26, 12, '글자 읽기 모델 받기 (처음 한 번)', 28, dl);
  const bar = el('div', null, { position: 'absolute', left: '26px', top: '62px', height: '38px', width: '0', background: C.orange, border: '3px solid #141414', borderRadius: '10px' }, dl);
  const mb = label(820, 58, '', 36, dl);
  const lock = pill('✓ 사진은 밖으로 보내지 않음', true, 110, 905, 480);
  const gh = chipAt('★ GitHub 약 3만', 640, 900, { background: C.yellow });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const wi = popIn(t, c[0] + .2, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    dropIn(ph.b, t, c[1] + .2, -400, -2); pencil.style.opacity = fadeIn(t, c[1] + 1.0); pencil.style.transform = `rotate(${Math.sin(t * 6) * 6}deg)`;
    upIn(tx.b, t, c[1] + 1.2, 300); tx.draw(t, c[1] + 1.6, .5);
    dropIn(rc, t, c[3] - .1, -400, 3); sr.render(t, c[3] + .4, .4); halfIn(hs, t, c[3] + 1.6); score.style.opacity = fadeIn(t, c[3] + 2.0);
    chips.forEach((e, i) => chipIn(e, t, c[4] + .3 + i * .8));
    upIn(dl, t, c[5] - .1, 200); const k = eOut(P(t, c[5] + .4, c[5] + 2.4)); bar.style.width = (780 * k) + 'px'; mb.textContent = t >= c[5] + .4 ? Math.round(99 * k) + 'MB' : '';
    pillRender(lock, t, c[5] + 3.0, true); chipIn(gh, t, c[6] + .3);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 1.2, a: 'wave' }, { at: c[3] + 2.0, a: 'happy' }, { at: c[5] + 3.1, a: 'nod' }]);
  };
};
// ---- 03 상황 ①: 공지 캡처 → 명령 창 → 글 10줄 → 핵심 줄 초록 → 틀린 글자 빨강 + 펜 → '원본과 대조' 손글씨 ----
SCENES.case1 = S => {
  const c = [0, 1, 2, 3, 4].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['가상', '단톡방'], ['*공지 캡처*', '1장']]), caption(c[1] - .1, c[2] - .3, [['명령', '한 줄', '→'], ['*' + f1(NOTICE.sec) + '초*']]),
    caption(c[2] - .1, c[3] - .3, [['날짜·장소·회비·'], ['*계좌번호*', '그대로']]), caption(c[3] - .1, c[4] - .3, [['틀린', '글자'], ['*' + NOTICE.missing + '개*']]), caption(c[4] - .06, null, [['중요한', '숫자는'], ['*원본과 대조*']])];
  const ic = imgCard(110, 320, 330, IMGS[0], 1280 / 720, { band: '가상_단톡방공지.png', badge: 'PNG', badgeCol: TAGC.PNG, fs: 20 });
  const tm = term(500, 330, 1100, 150, { fs: 26 });
  const oc = ocrCard(500, 500, 1100, 470, '가상_단톡방공지.png', { band: '가상_단톡방공지.txt', fs: 25, lh: 37 });
  const hl = { 2: '#D8F3E3', 3: '#D8F3E3', 4: '#D8F3E3', 5: '#D8F3E3' };
  const r5 = oc.rowY(5);
  const ring = pen(ellipsePath(735, r5 + 20, 235, 28), 6, C.green);
  const hw = hand('원본과 한 번 더 대조', 1000, 860, 40);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(ic.b, t, c[0] + .1, -500, -2); ic.draw(t, { scan: P(t, c[1] + .9, c[1] + 3.0) || null });
    upIn(tm.el, t, c[1] - .1, 200); tm.render(t, [{ at: c[1] + .2, text: 'easyocr -l ko en -f 가상_단톡방공지.png --detail 0', dur: 1.2 }, { at: c[1] + 3.0, kind: 'out', text: '✓ ' + OUT['가상_단톡방공지.png'].length + '줄 · ' + f1(NOTICE.sec) + '초' }]);
    upIn(oc.b, t, c[1] + 2.6, 300); oc.draw(t, c[1] + 3.0, .2, c[3] + .3, hl, c[2] + .3);
    ring.set(eIO(P(t, c[2] + 1.2, c[2] + 2.0)));
    hw.render(t, c[4] + .4);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 3.1, a: 'nod' }, { at: c[3] + .4, a: 'oops' }, { at: c[4] + .5, a: 'pen' }]);
  };
};
// ---- 04 상황 ②: 비스듬한 관리비 사진 → 글 (금액이 먼저) → 161/163 도장 → 금액 줄 노랑 → 합계 두 조각 빨간 동그라미 ----
SCENES.case2 = S => {
  const c = [0, 1, 2, 3, 4, 5].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['휴대폰으로', '찍은'], ['*관리비 안내문*']]), caption(c[1] - .1, c[2] - .3, [['기울어짐', '·'], ['*그림자*', '· JPG']]),
    caption(c[2] - .1, c[3] - .3, [[BILL.truth_chars + '자', '중'], ['*' + (BILL.truth_chars - BILL.missing) + '자*', '그대로']]), caption(c[3] - .1, c[4] - .3, [['아래', '안내', '3줄'], ['*틀린 글자 ' + BILL.missing + '개*']]),
    caption(c[4] - .1, c[5] - .3, [['표는', '*금액 →*'], ['항목 이름', '순서']]), caption(c[5] - .06, null, [['합계', '257,100원'], ['→', '*두 조각*']])];
  const ic = imgCard(110, 320, 420, IMGS[1], 1500 / 1125, { band: '가상_관리비안내문.jpg', badge: 'JPG', badgeCol: TAGC.JPG, fs: 20 });
  const L = OUT['가상_관리비안내문.jpg'];
  const left = ocrCard(590, 320, 500, 650, null, { lines: L.slice(0, 13), band: '가상_관리비안내문.txt ①', fs: 24, lh: 44 });
  const right = ocrCard(1110, 320, 500, 650, null, { lines: L.slice(13), band: '②', fs: 24, lh: 44 });
  const amt = {}; [2, 4, 6, 8, 10, 12].forEach(i => amt[i] = '#FFE9A8'); const amt2 = { 0: '#FFE9A8', 2: '#FFE9A8' };
  const st = stamp((BILL.truth_chars - BILL.missing) + '/' + BILL.truth_chars, 140, 820, 60);
  const iy = left.rowY(16 - 13);
  const r1 = pen(ellipsePath(1200, right.rowY(16 - 13) + 22, 80, 30), 6), r2 = pen(ellipsePath(1250, right.rowY(21 - 13) + 22, 120, 30), 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(ic.b, t, c[0] + .1, -600, -3); ic.b.style.transform += ' rotate(-2deg)'; ic.draw(t, { scan: P(t, c[2] + .2, c[2] + 2.6) || null });
    upIn(left.b, t, c[2] + .8, 300); left.draw(t, c[2] + 1.0, .12, c[3] + .3, amt, c[4] + .3);
    upIn(right.b, t, c[2] + 2.4, 300); right.draw(t, c[2] + 2.6, .12, c[3] + .3, amt2, c[4] + .3);
    st.render(t, c[2] + 3.6);
    r1.set(eIO(P(t, c[5] + .4, c[5] + 1.1))); r2.set(eIO(P(t, c[5] + 1.2, c[5] + 1.9)));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 3.25, a: 'stamp' }, { at: c[4] + .5, a: 'look' }, { at: c[5] + 1.2, a: 'oops' }]);
  };
};
// ---- 05 상황 ③: 캡처 10장 떨어짐 → 폴더 → 글 파일 10개 + 모아보기 → 시간 막대(31.6 vs 80.3) → 337/353 카운트 → 틀린 글자 예 → 테서랙트 비교 막대 ----
SCENES.case3 = S => {
  const c = [0, 1, 2, 3, 4, 5].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['가상', '엑셀', '강의'], ['*캡처 10장*']]), caption(c[1] - .1, c[2] - .3, [['폴더째', '넣기', '→'], ['*글 파일 10개*']]),
    caption(c[2] - .1, c[3] - .3, [['10장', '*' + f1(TOOLSEC) + '초*']]), caption(c[3] - .1, c[4] - .3, [[SL.chars + '자', '중'], ['*' + OK_SL + '자*', '그대로']]),
    caption(c[4] - .1, c[5] - .3, [['엑셀→액설', '·', '셀→실'], ['틀린', '글자', '*' + SL.missing + '자*']]), caption(c[5] - .06, null, [['비교:', 'Tesseract'], ['*' + OK_TS + '자*', '그대로']])];
  const br = batchRow(110, 330, 1490, 5, {});
  const tags = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => fileTag(110 + (i - 1) * 140, 640, 'TXT', '강의_' + String(i).padStart(2, '0'), { s: .62 }));
  const mo = fileTag(1520, 640, 'TXT', '글자모음', { s: .62 });
  const tb = box(110, 330, 1490, 260, 'card', { padding: '0', background: '#fff', opacity: 0 });
  label(30, 24, '10장 걸린 시간 (클라우드 CPU 4개)', 28, tb, { color: '#555' });
  const b1 = el('div', null, { position: 'absolute', left: '360px', top: '86px', height: '56px', width: '0', background: C.green, border: '3px solid #141414', borderRadius: '10px' }, tb);
  const b2 = el('div', null, { position: 'absolute', left: '360px', top: '170px', height: '56px', width: '0', background: '#C9C0AE', border: '3px solid #141414', borderRadius: '10px' }, tb);
  label(30, 92, '예제 파일 (한 번에)', 28, tb); label(30, 176, '명령 10번', 28, tb);
  const v1 = label(0, 92, '', 32, tb), v2 = label(0, 176, '', 32, tb);
  const acc = box(110, 330, 720, 260, 'card', { padding: '24px 34px', background: '#E2F3EA', opacity: 0 });
  label(34, 24, '그대로 나온 글자 (EasyOCR)', 28, acc, { color: '#555' }); const n1 = label(34, 80, '', 96, acc); label(260, 120, '/ ' + SL.chars + '자', 44, acc, { color: '#666' });
  const ex = ocrCard(880, 330, 720, 260, null, { lines: OUT['강의캡처/강의_01.png'].slice(0, 3).concat(OUT['강의캡처/강의_06.png'].slice(2, 3)), band: '틀린 글자 예 (빨강)', fs: 27, lh: 44 });
  const ts = box(110, 640, 1490, 290, 'card', { padding: '0', background: '#fff', opacity: 0 });
  label(30, 22, '같은 10장 · 그대로 나온 글자 (' + SL.chars + '자 중)', 28, ts, { color: '#555' });
  const t1 = el('div', null, { position: 'absolute', left: '360px', top: '86px', height: '62px', width: '0', background: C.green, border: '3px solid #141414', borderRadius: '10px' }, ts);
  const t2 = el('div', null, { position: 'absolute', left: '360px', top: '180px', height: '62px', width: '0', background: '#C9C0AE', border: '3px solid #141414', borderRadius: '10px' }, ts);
  label(30, 94, 'EasyOCR', 32, ts); label(30, 188, 'Tesseract 기본', 32, ts);
  const w1 = label(0, 94, '', 34, ts), w2 = label(0, 188, '', 34, ts);
  const st = stamp(f1(TOOLSEC) + '초', 1360, 250, 62);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const gone = eIO(P(t, c[2] - .3, c[2] + .2)), gone2 = eIO(P(t, c[3] - .3, c[3] + .2));
    br.draw(t, c[0] + .2, c[1] + .9, .18); br.items.forEach(it => { it.b.style.opacity = (parseFloat(it.b.style.opacity) || 0) * (1 - gone); });
    tags.forEach((g, i) => { g.show(t, c[1] + 1.2 + i * .15, -200); const o = 1 - gone2; g.el.style.opacity = (parseFloat(g.el.style.opacity) || 0) * o; if (g.nm) g.nm.style.opacity = (parseFloat(g.nm.style.opacity) || 0) * o; });
    mo.show(t, c[1] + 3.0, -200); mo.el.style.opacity = (parseFloat(mo.el.style.opacity) || 0) * (1 - gone2); mo.nm.style.opacity = (parseFloat(mo.nm.style.opacity) || 0) * (1 - gone2);
    const tk = popIn(t, c[2] + .1, .5); tb.style.opacity = (tk > 0 ? 1 : 0) * (1 - gone2); tf(tb, 0, (1 - tk) * 200, 1, 0, tb.style.opacity);
    const k1 = eOut(P(t, c[2] + .5, c[2] + 2.1)), k2 = eOut(P(t, c[2] + 1.0, c[2] + 2.6)), sc = 1000 / SL.total_sec;
    b1.style.width = (TOOLSEC * sc * k1) + 'px'; b2.style.width = (SL.total_sec * sc * k2) + 'px';
    v1.style.left = (370 + TOOLSEC * sc * k1) + 'px'; v2.style.left = (370 + SL.total_sec * sc * k2) + 'px';
    v1.textContent = t >= c[2] + .5 ? f1(TOOLSEC * k1) + '초' : ''; v2.textContent = t >= c[2] + 1.0 ? f1(SL.total_sec * k2) + '초' : '';
    st.render(t, c[2] + 2.8, c[3] - .2);
    const ak = popIn(t, c[3] + .1, .5); tf(acc, 0, (1 - ak) * 200, 1, 0, ak > 0 ? 1 : 0); if (t >= c[3] + .3) count(n1, t, c[3] + .3, OK_SL, 1.6); else n1.textContent = '';
    upIn(ex.b, t, c[4] - .1, 200); ex.draw(t, c[4] + .2, .3, c[4] + 1.6);
    const sk = popIn(t, c[5] + .1, .5); tf(ts, 0, (1 - sk) * 200, 1, 0, sk > 0 ? 1 : 0);
    const q1 = eOut(P(t, c[5] + .5, c[5] + 2.1)), q2 = eOut(P(t, c[5] + 1.0, c[5] + 2.6)), ws = 900 / SL.chars;
    t1.style.width = (OK_SL * ws * q1) + 'px'; t2.style.width = (OK_TS * ws * q2) + 'px';
    w1.style.left = (380 + OK_SL * ws * q1) + 'px'; w2.style.left = (380 + OK_TS * ws * q2) + 'px';
    w1.textContent = t >= c[5] + .5 ? Math.round(OK_SL * q1) + '자' : ''; w2.textContent = t >= c[5] + 1.0 ? Math.round(OK_TS * q2) + '자' : '';
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 3.1, a: 'nod' }, { at: c[2] + 2.45, a: 'stamp' }, { at: c[4] + 1.6, a: 'oops' }]);
  };
};
// ---- 06 안 되는 경우: 작은 캡처(픽셀) → 29/40 · 원래 크기 40/40 · 누운 사진 → 엉뚱한 글자 7줄(빨강) · 대신: 세워 저장 / 키워 캡처 · ocrmypdf 편 ----
SCENES.fail = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['*안 되는*', '경우']]), caption(c[1] - .1, c[2] - .3, [['아주', '작은', '캡처'], ['40자', '중', '*' + (40 - SMALL.missing) + '자*']]),
    caption(c[2] - .1, c[3] - .3, [['원래', '크기로'], ['40자', '*모두 ✓*']]), caption(c[3] - .1, c[4] - .3, [['옆으로', '누운', '사진'], ['*0자*']]),
    caption(c[4] - .1, c[5] - .3, [['손글씨는', '이번'], ['*시연하지 않음*']]), caption(c[5] - .1, c[6] - .3, [['→', '*바로 세워*', '저장'], ['화면을', '키워', '캡처']]), caption(c[6] - .06, null, [['스캔한', 'PDF는'], ['→', '*ocrmypdf*', '편']])];
  const sm = imgCard(110, 330, 450, IMGS[2], 60 / 180, { band: '180×60 픽셀로 줄어든 캡처', fs: 20, pixel: true });
  const so = ocrCard(110, 560, 450, 220, '가상_작은글씨.png', { band: '읽은 글', fs: 22, lh: 40, fs2: 22 });
  const bg = imgCard(600, 330, 450, IMGS[4], 300 / 900, { band: '원래 크기 900×300', fs: 20 });
  const bo = ocrCard(600, 560, 450, 220, '가상_택배문자.png', { band: '읽은 글 · 40/40', fs: 22, lh: 40, fs2: 22 });
  const ro = imgCard(1110, 330, 130, IMGS[3], 900 / 300, { band: '누운', fs: 18 });
  const rt = ocrCard(1270, 330, 330, 440, '가상_누운사진.png', { band: '읽은 글 · 0/40', fs: 24, lh: 46, fs2: 22, bandCol: '#FBC9B8', badgeCol: C.red });
  const fix = box(110, 800, 1490, 130, 'card', { padding: '0', background: '#FFF6D6' });
  const f1p = pill('사진 앱에서 바로 세워 저장', true, 30, 38, 470, 56, fix), f2p = pill('화면을 키워 다시 캡처', true, 530, 38, 420, 56, fix);
  fix.appendChild(f1p); fix.appendChild(f2p);
  const nopen = chipAt('손글씨 메모: 시연 안 함', 1110, 790, { background: '#eee' });
  const pdf = el('div', 'chip', { left: '990px', top: '36px', fontSize: '28px', background: C.yellow }, fix, '스캔 PDF → ocrmypdf 편');
  fix.appendChild(pdf);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sm.b, t, c[1] - .1, -400, -2); upIn(so.b, t, c[1] + .6, 200); so.draw(t, c[1] + .9, .3, c[1] + 2.2);
    dropIn(bg.b, t, c[2] - .1, -400, 2); upIn(bo.b, t, c[2] + .6, 200); bo.draw(t, c[2] + .9, .3);
    dropIn(ro.b, t, c[3] - .1, -400, -3); upIn(rt.b, t, c[3] + .5, 200); rt.draw(t, c[3] + .8, .2, c[3] + 2.4);
    chipIn(nopen, t, c[4] + .3); nopen.style.opacity = (parseFloat(nopen.style.opacity) || 0) * (1 - eIO(P(t, c[5] - .3, c[5] + .2)));
    upIn(fix, t, c[5] - .1, 200); pillRender(f1p, t, c[5] + .4, true); pillRender(f2p, t, c[5] + 1.4, true); chipIn(pdf, t, c[6] + .4);
    nb.render(t, [{ at: c[1] + .2, a: 'enter' }, { at: c[3] + 2.5, a: 'oops' }, { at: c[5] + 1.5, a: 'nod' }, { at: c[6] + .6, a: 'point', dir: 'left' }]);
  };
};
// ---- 07 Windows 3단계: 명령 창(파이썬·easyocr 설치) → 설치 숫자 → 사진 아이콘이 .bat 위로 끌려감 → .txt 생김 → 클립보드 Ctrl+V → 블로그·GitHub 저장소 ----
SCENES.win = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['①', '*파이썬*', '설치']]), caption(c[1] - .1, c[2] - .3, [['②', '*EasyOCR*', '설치']]),
    caption(c[2] - .1, c[4] - .3, [['리눅스', '시연:', '*' + f1(R.install.sec) + '초*'], ['함께 설치', R.install.deps + '개']]), caption(c[4] - .1, c[5] - .3, [['③', '사진을', '*.bat*에'], ['끌어다', '놓기']]),
    caption(c[5] - .1, c[6] - .3, [['한 장이면', '*클립보드*'], ['→', 'Ctrl+V']]), caption(c[6] - .06, null, [['자세한', '순서는'], ['*블로그 · GitHub*']])];
  const tm = term(110, 330, 1000, 330, { fs: 27 });
  const info = box(1150, 330, 450, 330, 'card', { padding: '26px 30px', background: '#E3EDF8' });
  const iA = label(30, 26, '', 30, info), iB = label(30, 90, '', 30, info), iC = label(30, 154, '', 30, info), iD = label(30, 230, '', 24, info, { color: '#555', whiteSpace: 'normal', width: '390px', lineHeight: '1.3' });
  const desk = box(110, 700, 1490, 230, 'card', { padding: '0', background: '#fff' });
  const pic = fileTag(60, 30, 'PNG', '공지캡처.png', { par: desk, s: .85 });
  const bat = fileTag(560, 30, 'BAT', '글자꺼내기.bat', { par: desk, s: .85 });
  const txt = fileTag(1000, 30, 'TXT', '공지캡처.txt', { par: desk, s: .85 });
  const clip = el('div', 'chip', { left: '1200px', top: '60px', fontSize: '28px', background: C.yellow }, desk, '📋 Ctrl+V');
  const links = [chipAt('블로그: Windows에서 쓰는 법', 1150, 400, { background: '#fff', fontSize: '30px' }), chipAt('GitHub 저장소 README', 1150, 500, { background: '#fff', fontSize: '30px' })];
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1, 300);
    tm.render(t, [{ at: c[0] + .5, text: 'winget install Python.Python.3.13', dur: 1.2 }, { at: c[0] + 2.0, kind: 'out', text: '✓ 설치 성공 (명령 창을 새로 엶)' },
      { at: c[1] + .3, text: 'py -m pip install easyocr', dur: 1.0 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed … easyocr-1.7.2 …' }]);
    dropIn(info, t, c[2] - .1, -400, 2); count(iA, t, c[2] + .3, R.install.sec, 1.6, v => '설치 ' + f1(v) + '초'); iA.style.opacity = t >= c[2] + .3 ? 1 : 0;
    iB.textContent = '함께 설치 ' + R.install.deps + '개'; iB.style.opacity = fadeIn(t, c[2] + 1.4); iC.textContent = '모델 약 99MB (처음 한 번)'; iC.style.opacity = fadeIn(t, c[2] + 2.2);
    iD.textContent = '리눅스에서 실행한 화면 · Windows 실행은 시연하지 않음'; iD.style.opacity = fadeIn(t, c[3] + .2);
    const dk = popIn(t, c[4] - .1, .5); tf(desk, 0, (1 - dk) * 200, 1, 0, dk > 0 ? 1 : 0);
    pic.show(t, c[4] + .2, -200); bat.show(t, c[4] + .6, -200);
    const mv = eIO(P(t, c[4] + 1.4, c[4] + 2.6)); if (t >= c[4] + 1.4) { tf(pic.el, mv * 500, -mv * 20, 1 - mv * .3, 0, 1 - P(t, c[4] + 2.5, c[4] + 2.8)); pic.nm.style.opacity = 1 - mv; }
    txt.show(t, c[4] + 2.9, -200);
    chipIn(clip, t, c[5] + .5);
    links.forEach((e, i) => chipIn(e, t, c[6] + .3 + i * .8));
    if (t >= c[6]) { const g = eIO(P(t, c[6] - .2, c[6] + .3)); info.style.opacity = 1 - g; }
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.1, a: 'nod' }, { at: c[4] + 3.0, a: 'happy' }, { at: c[6] + .4, a: 'point', dir: 'left' }]);
  };
};
// ---- 08 정리: 전→후 한 줄(캡처 10장 → 글 파일) · 한두 장은 캡처 도구 · 숫자는 대조 · 댓글 고민 카드 ----
SCENES.outro = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['캡처·사진', '속', '글자'], ['→', '*여러 장도 한 번에*']]), caption(c[1] - .1, c[2] - .3, [['한두 장이면'], ['*캡처 도구*로', '충분']]),
    caption(c[2] - .1, c[3] - .3, [['숫자·계좌번호는'], ['*원본과 대조*']]), caption(c[3] - .06, null, [['해결할', '*고민*을'], ['댓글로', '남겨 주시기 바랍니다']])];
  const br = batchRow(110, 330, 860, 5, {});
  const ar = big(1000, 380, '→', 100);
  const tg = fileTag(1180, 340, 'TXT', '글 파일 10개', { s: 1 });
  const p1 = pill('캡처 1~2장 → 윈도우 캡처 도구 텍스트 작업', true, 110, 640, 760);
  const p2 = pill('계좌번호·금액 → 원본과 한 글자씩 대조', false, 110, 720, 760);
  const q = box(110, 800, 1490, 130, 'card', { padding: '28px 36px', background: C.yellow, fontSize: '40px', fontWeight: '900' }); q.textContent = '💬 댓글로 고민을 남겨 주시기 바랍니다';
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    br.draw(t, c[0] + .2, c[0] + 1.8, .1); ar.style.opacity = fadeIn(t, c[0] + 2.0); tg.show(t, c[0] + 2.4);
    pillRender(p1, t, c[1] + .4, true); pillRender(p2, t, c[2] + .4, false); upIn(q, t, c[3] + .3, 200);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'nod' }, { at: c[2] + .6, a: 'point', dir: 'left' }, { at: c[3] + .5, a: 'wave' }]);
  };
};
SCENES.end = S => ending(S, { name: 'EasyOCR · 사진 속 글자 받아쓰기 도우미', lines: [['다음에 또 쓸모 있는'], ['*오픈소스*로', '찾아오겠습니다']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 330 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .3, S.V ? [['캡처 10장', '속'], ['*글자*를', '한 번에?']] : [['캡처', '10장', '속', '글자,'], ['*한 번에*', '글로?']]),
    caption(c1 - .1, null, S.V ? [['*' + f1(TOOLSEC) + '초*', '만에'], ['글 파일 10개']] : [['*' + f1(TOOLSEC) + '초*', '만에'], ['글 파일', '10개']])];
  const br = batchRow(L.x, L.y, L.w, S.V ? 3 : 5, {});
  const tagY = S.V ? L.y + 4 * (br.th + 14) + 40 : 710;
  const tags = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => fileTag(L.x + (i - 1) * (S.V ? 92 : 145), tagY, 'TXT', '', { s: S.V ? .55 : .7 }));
  const st = stamp(f1(TOOLSEC) + '초', S.V ? 640 : 1330, S.V ? tagY - 120 : 560, 64);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    br.draw(t, c0 + .2, c1 + .3, .18);
    tags.forEach((g, i) => g.show(t, c1 + .5 + i * .15, -200));
    st.render(t, c1 + 2.6);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c1 + 2.25, a: 'stamp' }]);
  };
};
SCENES.s_usual = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['보통은'], ['*한 장씩*', '복사']] : [['보통은', '*한 장씩*', '복사']]);
  const shots = [1, 2, 3].map((n, i) => { const w = S.V ? 600 : 520; const ic = imgCard(L.x + (S.V ? i * 60 : i * 60), L.y + (S.V ? i * 90 : i * 40), w, SLIDE(n), .5625, { band: '강의_0' + n + '.png → 텍스트 작업 → 복사', fs: 20 }); return ic; });
  const cnt = big(S.V ? 680 : 1200, S.V ? 1150 : 450, '× 10', 120, null, C.red);
  const web = pill('웹사이트: 사진을 서버로 올림', false, S.V ? L.x : 1110, S.V ? 1330 : 700, S.V ? 600 : 480);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    shots.forEach((s, i) => dropIn(s.b, t, c0 + .3 + i * .8, -500, i % 2 ? 2 : -2));
    cnt.style.opacity = fadeIn(t, c0 + 2.8); pillRender(web, t, c0 + 3.6, false);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.9, a: 'oops' }]);
  };
};
SCENES.s_demo = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .3, S.V ? [['폴더째'], ['*끌어다 놓기*']] : [['폴더째', '*끌어다 놓기*']]),
    caption(c1 - .1, c2 - .3, S.V ? [[SL.chars + '자', '중'], ['*' + OK_SL + '자*', '그대로']] : [[SL.chars + '자', '중', '*' + OK_SL + '자*', '그대로']]),
    caption(c2 - .06, null, S.V ? [['틀린', '글자'], ['*' + SL.missing + '자*']] : [['틀린', '글자', '*' + SL.missing + '자*']])];
  const fold = fileTag(L.x + 20, L.y + 20, 'PNG', '강의캡처 (10장)', { s: S.V ? 1.1 : 1 });
  const bat = fileTag(L.x + (S.V ? 560 : 420), L.y + 20, 'BAT', '글자꺼내기.bat', { s: S.V ? 1.1 : 1 });
  const ac = box(L.x, S.V ? L.y + 330 : L.y + 270, S.V ? 940 : 700, 220, 'card', { padding: '24px 34px', background: '#E2F3EA' });
  label(34, 20, '그대로 나온 글자', 30, ac, { color: '#555' }); const n1 = label(34, 74, '', 100, ac); label(260, 116, '/ ' + SL.chars + '자', 46, ac, { color: '#666' });
  const ex = ocrCard(S.V ? L.x : 860, S.V ? L.y + 590 : L.y, S.V ? 940 : 730, 280, null, { lines: OUT['강의캡처/강의_01.png'].slice(0, 3).concat(OUT['강의캡처/강의_06.png'].slice(2, 3)), band: '틀린 글자 (빨강)', fs: 28, lh: 46 });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    fold.show(t, c0 + .2); bat.show(t, c0 + .6);
    const mv = eIO(P(t, c0 + 1.4, c0 + 2.6)); if (t >= c0 + 1.4) { tf(fold.el, mv * (S.V ? 540 : 400), 0, 1 - mv * .3, 0, 1 - P(t, c0 + 2.5, c0 + 2.8)); fold.nm.style.opacity = 1 - mv; }
    upIn(ac, t, c1 - .1, 300); if (t >= c1 + .2) count(n1, t, c1 + .2, OK_SL, 1.6); else n1.textContent = '';
    upIn(ex.b, t, c2 - .1, 300); ex.draw(t, c2 + .2, .3, c2 + 1.6);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + 1.9, a: 'nod' }, { at: c2 + 1.7, a: 'oops' }]);
  };
};
SCENES.s_result = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .3, S.V ? [['무료', '·'], ['*내 PC 안에서*']] : [['무료', '·', '*내 PC 안에서*']]), caption(c1 - .1, null, S.V ? [['일반인', '쓸모'], ['*★3.5*']] : [['일반인', '쓸모', '*★3.5*']])];
  const word = el('div', null, { position: 'absolute', left: L.x + 'px', top: (S.V ? 560 : 340) + 'px', fontSize: (S.V ? 130 : 150) + 'px', fontWeight: '900', letterSpacing: '-6px', whiteSpace: 'nowrap' }, null, 'EasyOCR<span style="color:#FF5A1F">.</span>');
  const chips = ['한국어 + 영어', 'Apache-2.0 · 무료', '사진은 밖으로 보내지 않음'].map((s, i) => chipAt(s, L.x, (S.V ? 780 : 540) + i * 76));
  const rc = box(S.V ? L.x : 1100, S.V ? 1060 : 340, 460, 260, 'card', { padding: '26px 34px' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(34, 86, 62, 3, 5, rc), hs = halfStar(34 + 3 * 74, 86, 62, rc);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const wi = popIn(t, c0 + .2, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((e, i) => chipIn(e, t, c0 + 1.0 + i * .8));
    dropIn(rc, t, c1 - .1, -400, 3); sr.render(t, c1 + .4, .4); halfIn(hs, t, c1 + 1.6);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'wave' }, { at: c1 + 1.8, a: 'happy' }]);
  };
};
SCENES.s_more = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['설치법은'], ['*관련 동영상*']] : [['설치법은', '*관련 동영상*']]);
  const card = box(L.x, L.y + 20, S.V ? 940 : 1000, 380, 'card', { padding: '0', background: '#fff' });
  band(card, 56, '관련 동영상: 사진 속 글자 복사, 여러 장 한 번에', '#FFE9A8', '▶', C.red, 26);
  const steps = ['① 파이썬 설치', '② py -m pip install easyocr', '③ 사진을 .bat에 끌어다 놓기'].map((s, i) => label(36, 90 + i * 90, s, 36, card, { fontFamily: i === 1 ? '"DejaVu Sans Mono","Noto Sans CJK KR"' : '' }));
  const nb = NBX(S);
  return t => {
    cap.render(t); upIn(card, t, c0 + .2, 300); steps.forEach((e, i) => { e.style.opacity = fadeIn(t, c0 + .9 + i * .8); });
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.8, a: 'point', dir: 'left' }]);
  };
};
