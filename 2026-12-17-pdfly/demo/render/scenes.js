// pdfly (2026-12-17 픽, 2026-12-17 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES(= demo/results.json 시연 측정값)만 씀 · 그림: IM(= pdfly가 만든 결과 PDF를 쪽마다 그린 그림, demo/mkdata.py)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 10개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: 'PDF 스테이플러' — 쪽 묶음을 찍어 합치고, 필요 없는 장은 빼서 다시 찍음
// 이 편에서 새로 만든 연출: 쪽 카드(pageCard — 실제 결과 PDF의 쪽 그림 + 쪽 번호 꼬리표) · 쪽 줄(pageRow — 흩어진 파일의 쪽이 한 줄로 모여
//   스테이플러 심이 '탁' 찍힘 / 뺄 쪽에 빨간 ✗가 찍히고 위로 빠진 뒤 남은 쪽이 틈을 메움)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-17 클라우드 시연 결과(운영자 직접 검증 아님) · PDF·사진은 모두 시연용 가상 자료',
  '원본은 보관하고 결과 PDF의 쪽 순서를 직접 확인 · 쪽 번호는 0부터 셈(직접 입력 시 주의)'];
const R = RES;
const f2 = v => Number(v).toFixed(2), f1 = v => Number(v).toFixed(1);
const KB = b => Math.round(b / 1000) + 'KB';
const SCENES = {};
const IMGS = [...IM.merge, ...IM.notice, ...IM.card, ...IM.photo];   // page.html·thumb.html 이 먼저 읽는 그림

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
// 파일 꼬리표 (PDF·JPG·BAT·HWP)
const TAGC = { PDF: '#E5482D', JPG: '#8A4FD8', BAT: '#141414', HWP: '#1E8FB8' };
function fileTag(x, y, ext, name, o = {}) {
  const s = o.s || 1, w = 130 * s, h = 165 * s;
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden', borderRadius: (14 * s) + 'px', background: '#fff' }, o.par);
  for (let i = 0; i < 4; i++) el('div', null, { position: 'absolute', left: (16 * s) + 'px', right: (i === 3 ? 50 * s : 16 * s) + 'px', top: ((18 + i * 19) * s) + 'px', height: (7 * s) + 'px', background: '#DDD', borderRadius: '4px' }, b);
  el('div', null, { position: 'absolute', left: 0, right: 0, bottom: 0, height: (56 * s) + 'px', background: TAGC[ext] || C.ink, color: '#fff', fontSize: (30 * s) + 'px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '3px solid #141414' }, b, ext);
  const nm = name ? el('div', null, { position: 'absolute', left: (x - 50) + 'px', width: (w + 100) + 'px', top: (y + h + 10) + 'px', textAlign: 'center', fontSize: Math.round(22 * s) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, o.par || null, M.esc(name)) : null;
  return { el: b, nm, show(t, a, dy = -400) { const k = dropIn(b, t, a, dy, -4); if (nm) nm.style.opacity = fadeIn(t, a + .3); return k; } };
}
// 쪽 카드: pdfly가 만든 결과 PDF의 쪽 그림 한 장 + 아래 쪽 번호 꼬리표(색은 원래 파일 색) + 빨간 ✗(뺄 쪽)
function pageCard(src, w, ratio, o = {}) {
  const h = Math.round(w * ratio);
  const b = box(0, 0, w, h, 'card', { padding: '0', overflow: 'hidden', borderRadius: '8px', borderWidth: '3px', boxShadow: '5px 5px 0 #141414', background: '#fff' }, o.par);
  const im = el('img', null, { width: '100%', height: '100%', display: 'block', objectFit: 'cover' }, b); im.src = src;
  const tg = o.tag ? el('div', null, { position: 'absolute', left: '50%', bottom: '6px', transform: 'translateX(-50%)', background: o.col || C.ink, color: '#fff', borderRadius: '8px', padding: '0 10px', fontSize: Math.round(w / 7) + 'px', fontWeight: '900', border: '2px solid #141414', whiteSpace: 'nowrap' }, b, o.tag) : null;
  const x = el('div', null, { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.round(w * .8) + 'px', fontWeight: '900', color: C.red, opacity: 0, textShadow: '4px 4px 0 #141414' }, b, '✗');
  return { b, w, h, tg, at(px, py, s = 1, r = 0, o2 = 1) { tf(b, 0, 0, s, r, o2); b.style.left = px + 'px'; b.style.top = py + 'px'; }, cross(k) { x.style.opacity = k; x.style.transform = `scale(${lerp(2, 1, eOut(Math.min(1, k)))})`; } };
}
// 스테이플러 심: 묶음 왼쪽 위에 '탁' 찍힘
function staple(x, y, par) { return el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', width: '70px', height: '14px', background: '#9AA3AD', border: '3px solid #141414', borderRadius: '4px', transform: 'rotate(-35deg)', opacity: 0 }, par || null); }
const stapleIn = (e, t, a) => { const k = popIn(t, a, .3); e.style.opacity = k > 0 ? 1 : 0; e.style.transform = `rotate(-35deg) scale(${lerp(1.8, 1, k)})`; };
const A4 = 297 / 210, PH = 4 / 3;
const MCOL = ['#18A058', '#8A4FD8', '#8A4FD8', '#E07A1F', '#E5482D'];   // 합친 5쪽: 의료비 · 교육비 2쪽 · 기부금 · 안경 (원래 파일 머리 색)
const NAMES = ['의료비', '교육비', '기부금', '안경'];

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: PDF 꼬리표 4개 → 쪽 5장이 한 줄로 모여 심이 찍힘 → 0.62초 도장 → 관리비 8쪽에서 3쪽이 빠짐 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['연말정산', '서류', 'PDF'], ['*4개*,', '하나로?']]), caption(c1 - .1, c2 - .3, [['4개', '→'], ['*5쪽짜리 1개*']]),
    caption(c2 - .06, null, [['광고', '쪽', '빼기'], ['*8쪽 → 5쪽*']])];
  const tags = NAMES.map((n, i) => fileTag(150 + i * 330, 380, 'PDF', n + (i === 1 ? ' (2쪽)' : ''), { s: 1.1 }));
  const pgs = IM.merge.map((s, i) => pageCard(s, 200, A4, { tag: (i + 1) + '쪽', col: MCOL[i] }));
  const sp = staple(130, 350);
  const st = stamp(f2(R.merge.sec) + '초', 1330, 700, 64);
  const ap = IM.notice.map((s, i) => pageCard(s, 150, A4, { tag: (i + 1) + '쪽' }));
  const res = chipAt('', 1250, 860, { background: C.yellow, fontSize: '34px' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const g = eIO(P(t, c1 + .2, c1 + 1.4)), go = 1 - eIO(P(t, c2 - .4, c2 + .2));
    tags.forEach((k, i) => { k.show(t, c0 + .2 + i * .25); if (t >= c1) { k.el.style.opacity = 1 - g; k.nm.style.opacity = 1 - g; } });
    pgs.forEach((p, i) => { const k = popIn(t, c1 + .2 + i * .12, .5); p.at(150 + i * 230, 360 + (1 - k) * 200, 1, 0, Math.min(1, k * 2) * go); });
    stapleIn(sp, t, c1 + 1.3); if (t >= c2 - .4) sp.style.opacity = go;
    st.render(t, c1 + 2.0, c2 - .3);
    ap.forEach((p, i) => {
      const k = popIn(t, c2 + .1 + i * .1, .45), bad = [1, 6, 7].includes(i), keep = [0, 2, 3, 4, 5].indexOf(i);
      const xk = P(t, c2 + 1.4, c2 + 1.8), mv = eIO(P(t, c2 + 2.2, c2 + 3.0));
      p.cross(bad ? xk : 0);
      const x0 = 130 + i * 180, y = 380 + (1 - k) * 200 - (bad ? mv * 140 : 0), x1 = bad ? x0 : 130 + keep * 180;
      p.at(bad ? x0 : lerp(x0, x1, mv), y, 1, 0, k > 0 ? (bad ? 1 - mv : 1) : 0);
    });
    res.textContent = '8쪽 → ' + R.remove.out.pages + '쪽 · ' + f2(R.remove.sec) + '초'; chipIn(res, t, c2 + 3.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.4, a: 'look' }, { at: c1 + 1.65, a: 'stamp' }, { at: c2 + 3.1, a: 'nod' }]);
  };
};
// ---- 01 보통은 이렇게: 합치기 사이트 카드(PDF → 서버 화살표, '1시간 뒤 삭제' 안내) → 윈도우 기본 기능 ✗ → 의료비·카드 명세서 꼬리표 + 자물쇠 ----
SCENES.usual = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['①', '*합치기 웹사이트*'], ['→', '서버로']]), caption(c[1] - .1, c[2] - .3, [['1시간 뒤', '삭제', '안내'], ['그래도', '*일단 밖으로*']]),
    caption(c[2] - .1, c[3] - .3, [['②', '윈도우', '기본 기능엔'], ['*아직* 합치기 없음']]), caption(c[3] - .06, null, [['올리기', '꺼려지는'], ['*개인 서류*']])];
  const k1 = box(110, 330, 860, 360, 'card', { padding: '0', overflow: 'hidden' });
  band(k1, 50, '① PDF 합치기 웹사이트', '#FBE4D6', 'WEB', C.orange, 24);
  const ups = [0, 1, 2].map(i => fileTag(40 + i * 40, 110 + i * 20, 'PDF', '', { par: k1, s: .8 }));
  const fly = el('div', null, { position: 'absolute', left: '260px', top: '160px', fontSize: '60px', fontWeight: '900', color: C.orange }, k1, '→ → →');
  const cloud = el('div', null, { position: 'absolute', left: '560px', top: '120px', width: '240px', height: '150px', borderRadius: '75px', background: '#E3EDF8', border: '4px solid #141414', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '34px', fontWeight: '900' }, k1, '서버');
  const del = chipAt('🕐 1시간 뒤 자동 삭제 (사이트 안내)', 30, 290, { fontSize: '24px', background: '#fff' }, k1);
  const out1 = pill('✗ 파일이 일단 밖으로 나감', false, 110, 720, 430);
  const k2 = box(1010, 330, 590, 360, 'card', { padding: '0', overflow: 'hidden' });
  band(k2, 50, '② 윈도우 기본 기능', '#E3EDF8', 'Windows', C.ink, 24);
  const menu = ['열기', '인쇄', '이름 바꾸기', 'PDF 합치기'].map((s, i) => label(40, 80 + i * 62, s, 32, k2, { color: i === 3 ? '#AAA' : C.ink }));
  const xs = pen('M1060 645 L1300 645', 8, C.red);
  const no = pill('✗ 아직 없음 · Edge에 2027년 1월 예정', false, 1010, 720, 590);
  const docs = box(110, 800, 1490, 130, 'card', { padding: '0', background: '#FFF6D6' });
  const dt = [['의료비 영수증', 30], ['카드 명세서', 400], ['교육비 증명서', 770]].map(([s, x]) => { const e = chipAt('🔒 ' + s, x, 36, { fontSize: '32px', background: '#fff' }, docs); return e; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(k1, t, c[0] + .1, -500, -1); ups.forEach((u, i) => u.show(t, c[0] + .5 + i * .2, -200));
    const fk = P(t, c[0] + 1.3, c[0] + 2.5); fly.style.clipPath = `inset(0 ${100 - fk * 100}% 0 0)`; cloud.style.opacity = fadeIn(t, c[0] + 1.0);
    chipIn(del, t, c[1] + .3); pillRender(out1, t, c[1] + 1.8, false);
    dropIn(k2, t, c[2] + .1, -500, 1); xs.set(P(t, c[2] + 1.4, c[2] + 2.0)); pillRender(no, t, c[2] + 2.2, false);
    upIn(docs, t, c[3] - .1, 200); dt.forEach((e, i) => chipIn(e, t, c[3] + .4 + i * .8));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.9, a: 'oops' }, { at: c[2] + 1.4, a: 'pen' }, { at: c[3] + 2.4, a: 'look' }]);
  };
};
// ---- 02 오늘의 해결책: pdfly 이름 → 세 가지 일 칩 → 스테이플러 비유(쪽이 모여 심) → 별점 3.5 → 내 PC 안에서 · BSD → 별 579 → 명령어 프로그램 ----
SCENES.tool = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['오늘의', '해결책']]), caption(c[1] - .1, c[2] - .3, [['합치기', '·', '쪽 빼기'], ['*사진 → PDF*']]), caption(c[2] - .1, c[3] - .3, [['*PDF*', '*스테이플러*']]),
    caption(c[3] - .1, c[4] - .3, [['일반인', '쓸모'], ['*★3.5*', '/ 5']]), caption(c[4] - .1, c[5] - .3, [['*내 PC 안에서만*'], ['무료', '라이선스']]), caption(c[5] - .1, c[6] - .3, [['GitHub', '별'], ['*579*']]),
    caption(c[6] - .06, null, [['명령어', '프로그램'], ['→', '*.bat* 따로']])];
  const word = el('div', null, { position: 'absolute', left: '110px', top: '330px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', whiteSpace: 'nowrap' }, null, 'pdfly<span style="color:#FF5A1F">.</span>');
  const jobs = [['cat · 합치기', 110], ['rm · 쪽 빼기', 420], ['x2pdf · 사진 → PDF', 730]].map(([s, x]) => chipAt(s, x, 520, { fontSize: '30px' }));
  const pgs = [0, 1, 2].map(i => pageCard(IM.merge[[0, 1, 3][i]], 120, A4));
  const sp = staple(118, 612);
  const rc = box(1200, 330, 400, 270, 'card', { padding: '26px 34px' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(34, 86, 58, 3, 5, rc), hs = halfStar(34 + 3 * 70, 86, 58, rc);
  const score = el('div', null, { position: 'absolute', left: '34px', top: '170px', fontSize: '52px', fontWeight: '900' }, rc, '3.5 <span style="color:#999;font-size:38px">/ 5</span>');
  const lock = pill('✓ 파일을 밖으로 보내지 않음', true, 1200, 640, 400);
  const lic = chipAt('BSD-3-Clause · 무료', 1200, 720);
  const gh = chipAt('★ GitHub 579 · py-pdf 팀', 1200, 800, { background: C.yellow });
  const cli = box(560, 640, 600, 220, 'card', { padding: '0', background: '#fff' });
  band(cli, 50, '화면 없음 → 끌어다 놓는 .bat', '#E2F3EA', 'BAT', C.ink, 24);
  const bt = fileTag(40, 70, 'BAT', '', { par: cli, s: .75 }), pf = fileTag(280, 70, 'PDF', '', { par: cli, s: .75 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const wi = popIn(t, c[0] + .2, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    jobs.forEach((e, i) => chipIn(e, t, c[1] + .3 + i * .8));
    pgs.forEach((p, i) => { const k = popIn(t, c[2] + .2 + i * .3, .5), m = eIO(P(t, c[2] + 1.4, c[2] + 2.2)); p.at(lerp(130 + i * 150, 130 + i * 18, m), 620 + (1 - k) * 200 + i * 10 * m, 1, lerp((i - 1) * 6, 0, m), k > 0 ? 1 : 0); });
    stapleIn(sp, t, c[2] + 2.3);
    dropIn(rc, t, c[3] - .1, -400, 3); sr.render(t, c[3] + .4, .4); halfIn(hs, t, c[3] + 1.6); score.style.opacity = fadeIn(t, c[3] + 2.0);
    pillRender(lock, t, c[4] + .4, true); chipIn(lic, t, c[4] + 1.4); chipIn(gh, t, c[5] + .3);
    upIn(cli, t, c[6] - .1, 300); bt.show(t, c[6] + .5, -150); pf.show(t, c[6] + 1.3, -150);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 1.2, a: 'wave' }, { at: c[3] + 2.0, a: 'happy' }, { at: c[4] + .5, a: 'nod' }]);
  };
};
// ---- 03 상황 ①: PDF 4개 꼬리표 → 명령 창 cat → 쪽 5장이 차례로 모여 심 + 0.62초 도장 → 쪽 순서 ✓ · 한글 이름 ✓ → 원본 4개 그대로 → 01_ 번호 폴더 ----
SCENES.case1 = S => {
  const c = [0, 1, 2, 3, 4, 5].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['가상', '연말정산'], ['*증빙 PDF 4개*']]), caption(c[1] - .1, c[2] - .3, [['의료비', '·', '교육비(2쪽)'], ['기부금', '·', '안경']]),
    caption(c[2] - .1, c[3] - .3, [['*' + f2(R.merge.sec) + '초*', '만에'], ['5쪽짜리', '1개']]), caption(c[3] - .1, c[4] - .3, [['넣은 순서', '그대로'], ['*한글 이름* ✓']]),
    caption(c[4] - .1, c[5] - .3, [['원본', '4개는'], ['*그대로*']]), caption(c[5] - .06, null, [['01_', '02_', '번호 →'], ['*이름 순서*로', '합침']])];
  const tags = R.merge.inputs.map((f, i) => fileTag(140 + i * 260, 350, 'PDF', f.name.replace('.pdf', ''), { s: .95 }));
  const pcs = R.merge.inputs.map((f, i) => chipAt(f.pages + '쪽 · ' + KB(f.bytes), 140 + i * 260, 560, { fontSize: '22px', background: '#fff' }));
  const tm = term(110, 640, 1000, 250, { fs: 24 });
  const pgs = IM.merge.map((s, i) => pageCard(s, 90, A4, { tag: (i + 1) + '쪽', col: MCOL[i] }));
  const sp = staple(1100, 368);
  const st = stamp(f2(R.merge.sec) + '초', 1380, 330, 54);
  const ok1 = pill('✓ 쪽 순서 = 넣은 순서', true, 1150, 600, 450), ok2 = pill('✓ 한글 파일 이름 그대로', true, 1150, 670, 450);
  const keep = pill('✓ 원본 4개 바뀌지 않음', true, 110, 640, 520);
  const fold = box(110, 720, 1000, 200, 'card', { padding: '0', background: '#fff' });
  band(fold, 50, '연말정산 폴더 → .bat에 폴더째', '#FFF6D6', '📁', C.ink, 24);
  const fn = ['01_의료비_영수증.pdf', '02_교육비_납입증명서.pdf', '03_기부금_영수증.pdf', '04_안경구입_영수증.pdf'].map((s, i) => label(30 + (i % 2) * 480, 70 + Math.floor(i / 2) * 56, s, 28, fold));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const hide = 1 - eIO(P(t, c[2] + .8, c[2] + 1.4));
    tags.forEach((g, i) => { g.show(t, c[0] + .2 + i * .8); if (t >= c[2] + .8) { g.el.style.opacity = hide; g.nm.style.opacity = hide; } });
    pcs.forEach((e, i) => { chipIn(e, t, c[1] + .3 + i * .8); if (t >= c[2] + .8) e.style.opacity = hide; });
    const tmo = 1 - eIO(P(t, c[4] - .3, c[4] + .2));
    upIn(tm.el, t, c[2] - .2, 300, tmo); tm.render(t, [{ at: c[2] + .1, text: 'py -m pdfly cat 01_의료비_영수증.pdf … 04_안경구입_영수증.pdf -o 연말정산_제출서류.pdf', dur: 1.2 }, { at: c[2] + 1.6, kind: 'out', text: '✓ 연말정산_제출서류.pdf · ' + R.merge.out.pages + '쪽 · ' + KB(R.merge.out.bytes) }]);
    pgs.forEach((p, i) => { const k = popIn(t, c[2] + 1.0 + i * .15, .5); p.at(1120 + i * 98, 380 + (1 - k) * -300, 1, 0, k > 0 ? 1 : 0); });
    stapleIn(sp, t, c[2] + 1.9); st.render(t, c[2] + 2.2, c[3] - .2);
    pillRender(ok1, t, c[3] + .4, true); pillRender(ok2, t, c[3] + 1.4, true);
    pillRender(keep, t, c[4] + .4, true, 0); if (t >= c[5] - .3) keep.style.opacity = 1 - eIO(P(t, c[5] - .3, c[5]));
    upIn(fold, t, c[5] - .1, 250); fn.forEach((e, i) => { e.style.opacity = fadeIn(t, c[5] + .4 + i * .25); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 1.85, a: 'stamp' }, { at: c[3] + 1.5, a: 'nod' }, { at: c[5] + 1.6, a: 'point', dir: 'left' }]);
  };
};
// ---- 04 상황 ②: 관리비 8쪽 줄 → 2·7·8쪽 동그라미 → rm 명령 → 빨간 ✗가 빠지고 5쪽으로 모임 → '0부터 셈' 경고 → '2'를 넣으면 3쪽이 빠지는 실수 재현 → .bat 1쪽부터 ----
SCENES.case2 = S => {
  const c = [0, 1, 2, 3, 4, 5].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['가상', '관리비', '안내문'], ['*8쪽*']]), caption(c[1] - .1, c[2] - .3, [['2·7쪽', '광고'], ['8쪽', '*빈 쪽*']]),
    caption(c[2] - .1, c[3] - .3, [['*' + f2(R.remove.sec) + '초*', '만에'], ['8쪽 → 5쪽']]), caption(c[3] - .1, c[4] - .3, [['주의:', '쪽 번호를'], ['*0부터*', '셈']]),
    caption(c[4] - .1, c[5] - .3, [["'2'를", '넣으면'], ['*3쪽*이', '빠짐']]), caption(c[5] - .06, null, [['저희', '.bat는'], ['*1쪽부터*', '세는 번호']])];
  const BAD = [1, 6, 7], KEEP = [0, 2, 3, 4, 5];
  const pgs = IM.notice.map((s, i) => pageCard(s, 160, A4, { tag: (i + 1) + '쪽' }));
  const circ = BAD.map(i => pen(ellipsePath(110 + i * 185 + 80, 350 + 113, 100, 140), 6, C.red));
  const tm = term(110, 640, 1080, 200, { fs: 25 });
  const st = stamp(f2(R.remove.sec) + '초', 1330, 690, 58);
  const zero = box(110, 360, 1490, 200, 'card', { padding: '0', background: '#fff' });
  const rows = [['사람이 세는 번호', ['1쪽', '2쪽', '3쪽', '4쪽', '…'], C.ink], ['pdfly가 세는 번호', ['0', '1', '2', '3', '…'], C.orange]].map(([nm, xs, col], r) => {
    label(30, 30 + r * 85, nm, 32, zero); return xs.map((s, i) => label(430 + i * 200, 26 + r * 85, s, 44, zero, { color: col }));
  });
  const hl = el('div', null, { position: 'absolute', left: '815px', top: '16px', width: '150px', height: '170px', border: '6px solid ' + C.red, borderRadius: '18px', opacity: 0 }, zero);
  const mis = R.zero.left_first;
  const mrow = box(110, 600, 1490, 150, 'card', { padding: '0', background: '#FFF0EC' });
  label(24, 14, "숫자 '2'만 넣은 결과 → 7쪽", 26, mrow, { color: C.red });
  const mchips = mis.map((s, i) => chipAt(s.length > 7 ? s.slice(0, 6) + '…' : s, 24 + i * 208, 70, { fontSize: '22px', background: s === '광고' ? C.yellow : '#fff' }, mrow));
  const miss = hand('난방비 안내가 빠짐!', 1100, 770, 44, -4);
  const bat = pill('✓ .bat: 2,7-8 → 알아서 1 6:8로', true, 110, 860, 640);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const g1 = 1 - eIO(P(t, c[3] - .4, c[3] + .1));
    pgs.forEach((p, i) => {
      const k = popIn(t, c[0] + .2 + i * .12, .45), bad = BAD.includes(i), xk = P(t, c[2] + 1.5, c[2] + 1.9), mv = eIO(P(t, c[2] + 2.2, c[2] + 3.0));
      p.cross(bad ? xk : 0);
      const x0 = 110 + i * 185, x1 = bad ? x0 : 110 + KEEP.indexOf(i) * 185 + 140;
      p.at(bad ? x0 : lerp(x0, x1, mv), 350 + (1 - k) * 220 - (bad ? mv * 150 : 0), 1, 0, (k > 0 ? (bad ? 1 - mv : 1) : 0) * g1);
    });
    circ.forEach((pp, i) => { pp.set(P(t, c[1] + .4 + i * .8, c[1] + 1.0 + i * .8) * (1 - P(t, c[2] + 1.3, c[2] + 1.6))); });
    upIn(tm.el, t, c[2] - .2, 300, g1); tm.render(t, [{ at: c[2] + .1, text: 'py -m pdfly rm -o 관리비_광고뺌.pdf "아파트 관리비 안내문 12월.pdf" 1 6:8', dur: 1.2 }, { at: c[2] + 3.0, kind: 'out', text: '✓ 8쪽 → ' + R.remove.out.pages + '쪽 · 원본은 그대로' }]);
    st.render(t, c[2] + 3.2, c[3] - .4);
    upIn(zero, t, c[3] + .1, 300); rows.forEach((r, ri) => r.forEach((e, i) => { e.style.opacity = fadeIn(t, c[3] + .5 + ri * .9 + i * .12); }));
    hl.style.opacity = P(t, c[4] + .2, c[4] + .5) * (1 - P(t, c[5] - .3, c[5]));
    upIn(mrow, t, c[4] + .4, 200); mchips.forEach((e, i) => chipIn(e, t, c[4] + .9 + i * .12)); miss.render(t, c[4] + 2.2);
    pillRender(bat, t, c[5] + .4, true);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'pen' }, { at: c[3] + .6, a: 'oops' }, { at: c[5] + .6, a: 'nod' }]);
  };
};
// ---- 05 상황 ③: 영수증 사진 3장(JPG) → x2pdf → 3쪽 PDF · 0.81초 → 크기 그대로 → A4 종이 옆 거대한 쪽(105.8cm) → '용지에 맞춤' → 메일 첨부 3 → 1 ----
SCENES.case3 = S => {
  const c = [0, 1, 2, 3, 4, 5].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['가상', '영수증', '사진'], ['*3장*']]), caption(c[1] - .1, c[2] - .3, [['*' + f2(R.photos.sec) + '초*', '만에'], ['3쪽', 'PDF']]),
    caption(c[2] - .1, c[3] - .3, [['사진', '화질'], ['*그대로*']]), caption(c[3] - .1, c[4] - .3, [['쪽 크기', '='], ['*' + R.photos.out.size_cm[0] + '×' + R.photos.out.size_cm[1] + 'cm*']]),
    caption(c[4] - .1, c[5] - .3, [['인쇄할 때는'], ['*용지에 맞춤*']]), caption(c[5] - .06, null, [['메일', '첨부'], ['*3개 → 1개*']])];
  const ph = IM.photo.map((s, i) => pageCard(s, 200, PH, { tag: 'JPG ' + (i + 1), col: TAGC.JPG }));
  const ar = big(800, 470, '→', 110);
  const out = box(980, 330, 600, 300, 'card', { padding: '0', overflow: 'hidden', background: '#fff' });
  band(out, 50, '영수증_사진모음.pdf · 3쪽', '#E3EDF8', 'PDF', C.red, 24);
  const op = IM.photo.map((s, i) => { const p = pageCard(s, 150, PH, { par: out }); p.at(30 + i * 185, 75); return p; });
  const st = stamp(f2(R.photos.sec) + '초', 1300, 200, 56);
  const sz = box(110, 660, 860, 120, 'card', { padding: '0', background: '#fff' });
  const s1 = label(30, 30, '', 40, sz), s2 = label(470, 30, '', 40, sz, { color: C.green });
  const cmp = box(980, 660, 620, 270, 'card', { padding: '0', background: '#F7F2E8', overflow: 'hidden' });
  const a4 = el('div', null, { position: 'absolute', left: '40px', top: '170px', width: '42px', height: '60px', background: '#fff', border: '3px solid #141414', fontSize: '16px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center' }, cmp, 'A4');
  const huge = el('div', null, { position: 'absolute', left: '120px', top: '20px', width: '158px', height: '210px', background: '#fff', border: '3px solid #141414', fontSize: '24px', fontWeight: '900', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '8px', boxSizing: 'border-box', transformOrigin: 'left bottom' }, cmp, R.photos.out.size_cm[0] + 'cm');
  const fit = chipAt('🖨 용지에 맞춤', 330, 110, { fontSize: '32px', background: C.yellow }, cmp);
  const mail = box(110, 810, 860, 120, 'card', { padding: '0', background: '#E2F3EA' });
  const m3 = label(30, 32, '📎 JPG × 3', 40, mail), m1 = label(420, 32, '→  📎 PDF × 1', 40, mail, { color: C.green });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    ph.forEach((p, i) => { const k = popIn(t, c[0] + .2 + i * .8, .5); p.at(110 + i * 230, 360 + (1 - k) * -300, 1, (i - 1) * 3, k > 0 ? 1 : 0); });
    ar.style.opacity = fadeIn(t, c[1]); dropIn(out, t, c[1] + .4, -400, 1); st.render(t, c[1] + 1.4);
    upIn(sz, t, c[2] + .1, 200);
    const inKB = R.photos.in.reduce((a, b) => a + b.bytes, 0);
    s1.textContent = '사진 3장 ' + KB(inKB); s1.style.opacity = fadeIn(t, c[2] + .4);
    if (t >= c[2] + 1.0) count(s2, t, c[2] + 1.0, R.photos.out.bytes / 1000, 1.5, v => '→ PDF ' + Math.round(v) + 'KB'); else s2.textContent = '';
    upIn(cmp, t, c[3] - .1, 300); a4.style.opacity = fadeIn(t, c[3] + .3); const gk = eOut(P(t, c[3] + .9, c[3] + 2.2)); huge.style.opacity = gk > 0 ? 1 : 0; huge.style.transform = `scale(${lerp(.2, 1, gk)})`;
    chipIn(fit, t, c[4] + .4);
    upIn(mail, t, c[5] - .1, 200); m3.style.opacity = fadeIn(t, c[5] + .3); m1.style.opacity = fadeIn(t, c[5] + 1.3);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.05, a: 'stamp' }, { at: c[3] + 2.3, a: 'oops' }, { at: c[5] + 1.4, a: 'happy' }]);
  };
};
// ---- 06 안 되는 경우: 자물쇠 명세서 + 합치기 → 빨간 오류 창 → decrypt → 풀린 사본 → 다시 합치기 6쪽 → HWP 꼬리표 ✗ → kordoc·Filee 편 → 없는 쪽 9 경고 → 덮어쓰기 ----
SCENES.fail = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['*안 되는*', '경우']]), caption(c[1] - .1, c[2] - .3, [['비밀번호', '걸린', '명세서'], ['→', '*빨간 오류*']]),
    caption(c[2] - .1, c[3] - .3, [['decrypt', '+', '비밀번호'], ['→', '*잠금 풀린 사본*']]), caption(c[3] - .1, c[4] - .3, [['한/글', '*HWP*'], ['→', '오류']]),
    caption(c[4] - .1, c[5] - .3, [['HWP는', '*kordoc 편*'], ['화면 프로그램은', '*Filee 편*']]), caption(c[5] - .1, c[6] - .3, [['없는', '쪽 번호(9)'], ['→', '*경고만*']]),
    caption(c[6] - .06, null, [['같은 이름이면'], ['*묻지 않고 덮어씀*']])];
  const card = pageCard(IM.card[0], 200, A4, { tag: '🔒 비밀번호', col: C.ink });
  const er = term(380, 340, 980, 300, { fs: 23, prompt: 'C:\\> ' });
  const ok = box(380, 665, 980, 105, 'card', { padding: '0', background: '#E2F3EA' });
  const okl = label(30, 28, '', 34, ok, { color: C.green });
  const hwp = fileTag(1430, 340, 'HWP', '결재표.hwp', { s: 1.05 });
  const hx = big(1455, 380, '✗', 120, null, C.red);
  const links = [chipAt('→ kordoc 편 (12-07): 한/글 문서', 110, 800, { fontSize: '26px', background: '#fff' }), chipAt('→ Filee 편 (10-29): 끌어다 놓는 화면', 640, 800, { fontSize: '26px', background: '#fff' })];
  const w9 = pill('⚠ 9쪽 없음 → 경고만 · 8쪽 그대로', false, 110, 875, 640);
  const ow = pill('⚠ 같은 이름 → 묻지 않고 덮어씀', false, 780, 875, 600);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const k0 = popIn(t, c[0] + .2, .5); card.at(130, 340 + (1 - k0) * -300, 1, -3, k0 > 0 ? 1 : 0);
    upIn(er.el, t, c[1] + .1, 300);
    er.render(t, [{ at: c[1] + .4, text: 'py -m pdfly cat "카드명세서_12월(비밀번호).pdf" 01_의료비_영수증.pdf -o 합침.pdf', dur: 1.1 },
      { at: c[1] + 1.8, kind: 'out', color: '#FF6B6B', text: 'FileNotDecryptedError: File has not been decrypted' }, { at: c[1] + 2.2, kind: 'out', color: '#FF6B6B', text: 'RuntimeError: Error while reading …' },
      { at: c[2] + .3, text: 'py -m pdfly decrypt -p 960101 "카드명세서_12월(비밀번호).pdf" 풀림.pdf', dur: 1.1 }]);
    if (t >= c[1] + 1.8 && t < c[1] + 2.4) er.el.style.transform += ` translateX(${Math.sin(t * 80) * 6}px)`;
    upIn(ok, t, c[2] + 1.8, 200); okl.textContent = '✓ 풀린 사본 ' + f2(R.password.decrypt_sec) + '초 → 다시 합치기 ✓ ' + R.password.merge_after_pages + '쪽';
    card.tg.textContent = t >= c[2] + 2.0 ? '🔓 풀린 사본' : '🔒 비밀번호';
    hwp.show(t, c[3] + .2); hx.style.opacity = fadeIn(t, c[3] + 1.2);
    links.forEach((e, i) => chipIn(e, t, c[4] + .4 + i * .9));
    pillRender(w9, t, c[5] + .4, false); pillRender(ow, t, c[6] + .4, false);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.9, a: 'oops' }, { at: c[2] + 2.0, a: 'nod' }, { at: c[4] + .6, a: 'point', dir: 'right' }]);
  };
};
// ---- 07 Windows 3단계: 명령 창(파이썬·pdfly 설치) → 설치 숫자 → PDF가 .bat 위로 끌려감 → 번호 메뉴 → 결과 PDF + (2) → 블로그·GitHub ----
SCENES.win = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['①', '*파이썬*', '설치']]), caption(c[1] - .1, c[2] - .3, [['②', '*pdfly*', '설치']]),
    caption(c[2] - .1, c[4] - .3, [['리눅스', '시연:', '*' + f1(R.install.sec) + '초*'], ['함께 설치', R.install.deps + '개']]), caption(c[4] - .1, c[5] - .3, [['③', 'PDF를', '*.bat*에'], ['끌어다', '놓기']]),
    caption(c[5] - .1, c[6] - .3, [['같은', '폴더에', '결과'], ['같은 이름이면', '*(2)*']]), caption(c[6] - .06, null, [['자세한', '순서는'], ['*블로그 · GitHub*']])];
  const tm = term(110, 330, 1000, 330, { fs: 27 });
  const info = box(1150, 330, 450, 330, 'card', { padding: '26px 30px', background: '#E3EDF8' });
  const iA = label(30, 26, '', 30, info), iB = label(30, 90, '', 30, info), iC = label(30, 154, '', 30, info), iD = label(30, 230, '', 24, info, { color: '#555', whiteSpace: 'normal', width: '390px', lineHeight: '1.3' });
  const desk = box(110, 700, 1490, 230, 'card', { padding: '0', background: '#fff' });
  const pdf = fileTag(60, 22, 'PDF', '서류 4개', { par: desk, s: .85 });
  const bat = fileTag(440, 22, 'BAT', 'PDF정리.bat', { par: desk, s: .85 });
  const menu = el('div', 'mono', { position: 'absolute', left: '640px', top: '24px', width: '420px', background: '#141414', color: '#EDEDED', borderRadius: '14px', padding: '14px 20px', fontSize: '24px', lineHeight: '1.45', border: '3px solid #141414' }, desk, '1. PDF 합치기 &nbsp;2. 쪽 빼기<br>3. 사진을 PDF로 4. 비밀번호<br><span style="color:#FFB86B">번호: 1</span>');
  const r1 = fileTag(1110, 22, 'PDF', '합친파일.pdf', { par: desk, s: .85 }), r2 = fileTag(1300, 22, 'PDF', '합친파일(2).pdf', { par: desk, s: .85 });
  const links = [chipAt('블로그: Windows에서 쓰는 법', 1150, 400, { background: '#fff', fontSize: '30px' }), chipAt('GitHub 저장소 README', 1150, 500, { background: '#fff', fontSize: '30px' })];
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1, 300);
    tm.render(t, [{ at: c[0] + .5, text: 'winget install Python.Python.3.13', dur: 1.2 }, { at: c[0] + 2.0, kind: 'out', text: '✓ 설치 성공 (명령 창을 새로 엶)' },
      { at: c[1] + .3, text: 'py -m pip install pdfly', dur: 1.0 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed … pdfly-0.7.1 …' }]);
    dropIn(info, t, c[2] - .1, -400, 2); count(iA, t, c[2] + .3, R.install.sec, 1.6, v => '설치 ' + f1(v) + '초'); iA.style.opacity = t >= c[2] + .3 ? 1 : 0;
    iB.textContent = '함께 설치 ' + R.install.deps + '개'; iB.style.opacity = fadeIn(t, c[2] + 1.4); iC.textContent = '크기 약 ' + Math.round(R.install.mb) + 'MB'; iC.style.opacity = fadeIn(t, c[2] + 2.2);
    iD.textContent = '리눅스에서 실행한 화면 · Windows 실행은 시연하지 않음'; iD.style.opacity = fadeIn(t, c[3] + .2);
    const dk = popIn(t, c[4] - .1, .5); tf(desk, 0, (1 - dk) * 200, 1, 0, dk > 0 ? 1 : 0);
    pdf.show(t, c[4] + .2, -200); bat.show(t, c[4] + .6, -200);
    const mv = eIO(P(t, c[4] + 1.4, c[4] + 2.6)); if (t >= c[4] + 1.4) { tf(pdf.el, mv * 380, -mv * 20, 1 - mv * .3, 0, 1 - P(t, c[4] + 2.5, c[4] + 2.8)); pdf.nm.style.opacity = 1 - mv; }
    const mk = popIn(t, c[4] + 2.9, .4); tf(menu, 0, 0, mk, 0, mk > 0 ? 1 : 0);
    r1.show(t, c[5] + .3, -200); r2.show(t, c[5] + 1.5, -200);
    links.forEach((e, i) => chipIn(e, t, c[6] + .3 + i * .8));
    if (t >= c[6]) { const g = eIO(P(t, c[6] - .2, c[6] + .3)); info.style.opacity = 1 - g; }
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.1, a: 'nod' }, { at: c[5] + 1.6, a: 'happy' }, { at: c[6] + .4, a: 'point', dir: 'left' }]);
  };
};
// ---- 08 정리: 전→후(PDF 4개 → 1개 · 8쪽 → 5쪽) · 30개 240쪽 0.74초 카운트 · 쪽 순서 확인 · 댓글 고민 카드 ----
SCENES.outro = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = [caption(c[0] - .1, c[1] - .3, [['합치기', '·', '쪽 빼기'], ['*내 PC 안에서*', '1초 안']]), caption(c[1] - .1, c[2] - .3, [['PDF', '30개', '240쪽도'], ['*' + f2(R.big.sec) + '초*']]),
    caption(c[2] - .1, c[3] - .3, [['결과', '쪽 순서는'], ['*한 번 넘겨 보며*', '확인']]), caption(c[3] - .06, null, [['해결할', '*고민*을'], ['댓글로', '남겨 주시기 바랍니다']])];
  const p1 = pill('PDF 4개 → 1개 · ' + f2(R.merge.sec) + '초', true, 110, 340, 560), p2 = pill('8쪽 → 5쪽 · ' + f2(R.remove.sec) + '초', true, 110, 410, 560), p3 = pill('사진 3장 → PDF · ' + f2(R.photos.sec) + '초', true, 110, 480, 560);
  const bigc = box(720, 330, 880, 240, 'card', { padding: '0', background: '#fff' });
  const tagsB = [...Array(30)].map((_, i) => el('div', null, { position: 'absolute', left: (24 + (i % 15) * 54) + 'px', top: (24 + Math.floor(i / 15) * 70) + 'px', width: '40px', height: '58px', background: '#fff', border: '3px solid #141414', borderRadius: '6px', boxShadow: '3px 3px 0 #141414', opacity: 0 }, bigc));
  const bn = label(24, 170, '', 46, bigc);
  const chk = pill('결과 PDF를 열어 쪽 순서 넘겨 보기', false, 110, 620, 760);
  const q = box(110, 800, 1490, 130, 'card', { padding: '28px 36px', background: C.yellow, fontSize: '40px', fontWeight: '900' }); q.textContent = '💬 댓글로 고민을 남겨 주시기 바랍니다';
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    pillRender(p1, t, c[0] + .3, true); pillRender(p2, t, c[0] + 1.1, true); pillRender(p3, t, c[0] + 1.9, true);
    upIn(bigc, t, c[1] - .1, 300); tagsB.forEach((e, i) => { const k = popIn(t, c[1] + .2 + i * .04, .3); tf(e, 0, (1 - k) * -40, 1, 0, k > 0 ? 1 : 0); });
    if (t >= c[1] + .4) count(bn, t, c[1] + .4, R.big.pages, 1.6, v => Math.round(v) + '쪽 → 1개 · ' + f2(R.big.sec) + '초'); else bn.textContent = '';
    pillRender(chk, t, c[2] + .4, false); upIn(q, t, c[3] + .3, 200);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.2, a: 'happy' }, { at: c[2] + .6, a: 'point', dir: 'left' }, { at: c[3] + .5, a: 'wave' }]);
  };
};
SCENES.end = S => ending(S, { name: 'pdfly · PDF 스테이플러', lines: [['다음에 또 쓸모 있는'], ['*오픈소스*로', '찾아오겠습니다']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 330 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .3, S.V ? [['PDF 4개,', '업로드'], ['없이', '*하나로?*']] : [['PDF 4개,', '업로드 없이'], ['*하나로?*']]),
    caption(c1 - .1, null, S.V ? [['*' + f2(R.merge.sec) + '초*', '만에'], ['5쪽짜리 1개']] : [['*' + f2(R.merge.sec) + '초*', '만에'], ['5쪽짜리', '1개']])];
  const tags = NAMES.map((n, i) => fileTag(L.x + (S.V ? (i % 2) * 470 + 120 : i * 340 + 60), L.y + (S.V ? Math.floor(i / 2) * 300 : 40), 'PDF', n, { s: 1.1 }));
  const pw = S.V ? 170 : 200;
  const pgs = IM.merge.map((s, i) => pageCard(s, pw, A4, { tag: (i + 1) + '쪽', col: MCOL[i] }));
  const sp = staple(L.x - 10, (S.V ? 640 : 330) - 20);
  const st = stamp(f2(R.merge.sec) + '초', S.V ? 620 : 1330, S.V ? 1050 : 700, 70);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const g = eIO(P(t, c1 + .1, c1 + 1.0));
    tags.forEach((k, i) => { k.show(t, c0 + .2 + i * .25); if (t >= c1 + .1) { k.el.style.opacity = 1 - g; k.nm.style.opacity = 1 - g; } });
    pgs.forEach((p, i) => { const k = popIn(t, c1 + .3 + i * .15, .5); p.at(L.x + i * (S.V ? 186 : 240), (S.V ? 640 : 330) + (1 - k) * 250, 1, 0, k > 0 ? 1 : 0); });
    stapleIn(sp, t, c1 + 1.4); st.render(t, c1 + 2.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c1 + 1.65, a: 'stamp' }]);
  };
};
SCENES.s_usual = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['보통은'], ['*사이트에 업로드*']] : [['보통은', '*사이트에 업로드*']]);
  const k1 = box(L.x, L.y + 20, S.V ? 940 : 1000, 360, 'card', { padding: '0', overflow: 'hidden' });
  band(k1, 54, 'PDF 합치기 웹사이트', '#FBE4D6', 'WEB', C.orange, 26);
  const ups = [0, 1, 2].map(i => fileTag(40 + i * 40, 110 + i * 20, 'PDF', '', { par: k1, s: .85 }));
  const fly = el('div', null, { position: 'absolute', left: '270px', top: '170px', fontSize: '60px', fontWeight: '900', color: C.orange }, k1, '→ → →');
  const cloud = el('div', null, { position: 'absolute', left: S.V ? '600px' : '660px', top: '130px', width: '240px', height: '150px', borderRadius: '75px', background: '#E3EDF8', border: '4px solid #141414', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '34px', fontWeight: '900' }, k1, '서버');
  const p1 = pill('✗ 의료비·카드 명세서도 밖으로', false, L.x, S.V ? L.y + 430 : 720, S.V ? 640 : 560);
  const nb = NBX(S);
  return t => {
    cap.render(t); dropIn(k1, t, c0 + .2, -500, -1); ups.forEach((u, i) => u.show(t, c0 + .6 + i * .2, -200));
    const fk = P(t, c0 + 1.4, c0 + 2.6); fly.style.clipPath = `inset(0 ${100 - fk * 100}% 0 0)`; cloud.style.opacity = fadeIn(t, c0 + 1.1);
    pillRender(p1, t, c0 + 2.8, false);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.9, a: 'oops' }]);
  };
};
SCENES.s_demo = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .3, S.V ? [['광고 쪽', '빼기'], ['*8쪽 → 5쪽*']] : [['광고 쪽', '빼기', '*8쪽 → 5쪽*']]),
    caption(c1 - .06, null, S.V ? [['쪽 번호를'], ['*0부터*', '셈']] : [['쪽 번호를', '*0부터*', '셈']])];
  const BAD = [1, 6, 7], KEEP = [0, 2, 3, 4, 5];
  const pw = S.V ? 200 : 160, cols = S.V ? 4 : 8, gx = S.V ? 230 : 185, gy = S.V ? 320 : 0;
  const pgs = IM.notice.map((s, i) => pageCard(s, pw, A4, { tag: (i + 1) + '쪽' }));
  const zero = box(L.x, S.V ? L.y + 700 : L.y + 330, S.V ? 940 : 1000, 200, 'card', { padding: '0', background: '#fff' });
  label(30, 24, '사람: 1쪽 · 2쪽 · 3쪽 …', S.V ? 40 : 40, zero); label(30, 104, 'pdfly: 0 · 1 · 2 …', 40, zero, { color: C.orange });
  const bat = pill('✓ 저희 .bat는 1쪽부터 입력', true, S.V ? L.x : 1150, S.V ? L.y + 940 : L.y + 400, S.V ? 600 : 440);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    const g = S.V ? 1 : 1 - eIO(P(t, c1 - .2, c1 + .2)) * 0;
    pgs.forEach((p, i) => {
      const k = popIn(t, c0 + .2 + i * .12, .45), bad = BAD.includes(i), xk = P(t, c0 + 1.6, c0 + 2.0), mv = eIO(P(t, c0 + 2.4, c0 + 3.2));
      p.cross(bad ? xk : 0); const j = bad ? i : KEEP.indexOf(i);
      const x0 = L.x + (i % cols) * gx, y0 = L.y + Math.floor(i / cols) * gy, x1 = L.x + (j % cols) * gx + (S.V ? 0 : 230), y1 = L.y + Math.floor(j / cols) * gy;
      p.at(bad ? x0 : lerp(x0, x1, mv), (bad ? y0 : lerp(y0, y1, mv)) + (1 - k) * 220 - (bad ? mv * 150 : 0), 1, 0, (k > 0 ? (bad ? 1 - mv : 1) : 0) * g);
    });
    upIn(zero, t, c1 + .1, 300); pillRender(bat, t, c1 + 1.4, true);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 3.3, a: 'nod' }, { at: c1 + .5, a: 'oops' }]);
  };
};
SCENES.s_result = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .3, S.V ? [['무료', '·'], ['*내 PC 안에서*']] : [['무료', '·', '*내 PC 안에서*']]), caption(c1 - .1, null, S.V ? [['일반인', '쓸모'], ['*★3.5*']] : [['일반인', '쓸모', '*★3.5*']])];
  const word = el('div', null, { position: 'absolute', left: L.x + 'px', top: (S.V ? 560 : 340) + 'px', fontSize: (S.V ? 140 : 150) + 'px', fontWeight: '900', letterSpacing: '-6px', whiteSpace: 'nowrap' }, null, 'pdfly<span style="color:#FF5A1F">.</span>');
  const chips = ['합치기 · 쪽 빼기 · 사진 → PDF', 'BSD-3-Clause · 무료', '파일을 밖으로 보내지 않음'].map((s, i) => chipAt(s, L.x, (S.V ? 780 : 540) + i * 76));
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
  band(card, 56, '관련 동영상: PDF 합치기·쪽 빼기, 업로드 없이', '#FFE9A8', '▶', C.red, 26);
  const steps = ['① 파이썬 설치', '② py -m pip install pdfly', '③ PDF를 .bat에 끌어다 놓기'].map((s, i) => label(36, 90 + i * 90, s, 36, card, { fontFamily: i === 1 ? '"DejaVu Sans Mono","Noto Sans CJK KR"' : '' }));
  const nb = NBX(S);
  return t => {
    cap.render(t); upIn(card, t, c0 + .2, 300); steps.forEach((e, i) => { e.style.opacity = fadeIn(t, c0 + .9 + i * .8); });
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.8, a: 'point', dir: 'left' }]);
  };
};
