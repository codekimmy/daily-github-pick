// kordoc (2026-12-07 픽, 2026-12-07 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES(= demo/results.json 시연 측정값)만 씀. 글: TXT(kordoc 실제 입출력 글), 그림: img/(kordoc render 가 실제로 그린 쪽 그림을 잘라 줄인 것)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '한글 문서 민원 창구' — 창구 하나에서 ① 풀어 읽기 ② 양식 꾸미기 ③ 가림 도장 ④ 대조
// 이 편에서 새로 만든 연출: 문서 카드(docCard — 실제 쪽 그림이 위에서부터 인쇄되듯 드러남, 가린 사본이 띠를 따라 덮임)
//   · 글 카드(textCard — 변환된 글이 한 줄씩 찍힘, 줄 강조) · 파일 꼬리표(fileTag — HWP·HWPX·MD·PDF 색 꼬리표) · 창구(counter — 번호 창 4개에 차례로 불)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, icon, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-07 클라우드 시연 결과(운영자 직접 검증 아님) · 문서는 모두 시연용 가상·합성 자료',
  '원본 문서는 따로 보관하고 결과를 원본과 비교해 확인 · 개인정보 가리기는 자동 검출 보조 도구(사람이 최종 확인)'];
const f2 = v => Number(v).toFixed(2), f1 = v => Number(v).toFixed(1);
const R = RES;
const SCENES = {};

// ---------- 공통 도우미 ----------
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const upIn = (e, t, a, dy = 300, o = 1) => { const k = popIn(t, a, .5); tf(e, 0, (1 - k) * dy, 1, 0, k > 0 ? o : 0); return k; };
const chipAt = (s, x, y, css = {}, par) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), par || null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const big = (x, y, s, size = 100, par, col = C.orange) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', color: col, textShadow: '5px 5px 0 #141414', whiteSpace: 'nowrap' }, par || null, s);
const label = (x, y, s, size = 30, par, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: size + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, css), par || null, s);
const TAGC = { HWP: '#2D6CDF', HWPX: '#1E8FB8', MD: '#18A058', PDF: '#E5482D', PNG: '#8A4FD8', DOCX: '#2B579A' };
const SEC = k => Number(R[k].sec);

// 파일 꼬리표: 종이 모양 + 아래 색 띠(HWP·HWPX·MD·PDF)
function fileTag(x, y, ext, name, o = {}) {
  const s = o.s || 1, w = 150 * s, h = 190 * s;
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden', borderRadius: (14 * s) + 'px', background: '#fff' }, o.par);
  for (let i = 0; i < 4; i++) el('div', null, { position: 'absolute', left: (18 * s) + 'px', right: (i === 3 ? 60 * s : 18 * s) + 'px', top: ((22 + i * 22) * s) + 'px', height: (8 * s) + 'px', background: '#DDD', borderRadius: '4px' }, b);
  el('div', null, { position: 'absolute', left: 0, right: 0, bottom: 0, height: (64 * s) + 'px', background: TAGC[ext] || C.ink, color: '#fff', fontSize: (34 * s) + 'px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '3px solid #141414' }, b, ext);
  const nm = name ? label(0, h + 14 * s, name, Math.round(24 * s), null, { left: x + 'px', top: (y + h + 14 * s) + 'px', width: w + 'px', textAlign: 'center', fontSize: Math.round(24 * s) + 'px' }) : null;
  if (nm && o.par) o.par.appendChild(nm);
  return { el: b, nm, show(t, a) { const k = dropIn(b, t, a, -400, -4); if (nm) nm.style.opacity = fadeIn(t, a + .3); return k; } };
}
// 문서 카드: kordoc 가 그린 실제 쪽 그림. draw(t, { reveal: 0~1 위에서부터 인쇄, over: 0~1 가린 사본이 위에서부터 덮임 })
function docCard(x, y, w, src, ratio, o = {}) {
  const h = Math.round(w * ratio), bh = o.band ? 50 : 0;
  const b = box(x, y, w + 8, h + 8 + bh, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }, o.par);
  if (o.band) { const bar = el('div', null, { position: 'absolute', left: 0, right: 0, top: 0, height: bh + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: o.bandCol || '#E3EDF8', fontSize: (o.fs || 25) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b);
    if (o.badge) el('span', null, { background: TAGC[o.badge] || C.ink, color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (o.fs || 25) - 4 + 'px' }, bar, o.badge);
    el('span', null, {}, bar, M.esc(o.band)); }
  const wrapI = el('div', null, { position: 'absolute', left: '0', top: bh + 'px', width: w + 'px', height: h + 'px', overflow: 'hidden' }, b);
  const im = el('img', null, { position: 'absolute', left: 0, top: 0, width: w + 'px', height: h + 'px' }, wrapI); im.src = src;
  const ov = o.over ? el('img', null, { position: 'absolute', left: 0, top: 0, width: w + 'px', height: h + 'px' }, wrapI) : null; if (ov) ov.src = o.over;
  const band = el('div', null, { position: 'absolute', left: 0, right: 0, height: '10px', background: C.orange, opacity: 0 }, wrapI);
  return { b, h, draw(t, d = {}) {
    const rv = d.reveal ?? 1; wrapI.style.clipPath = `inset(0 0 ${(1 - rv) * 100}% 0)`;
    if (ov) { const k = d.over ?? 0; ov.style.clipPath = `inset(0 0 ${(1 - k) * 100}% 0)`; band.style.top = (k * h - 5) + 'px'; band.style.opacity = k > 0 && k < 1 ? .9 : 0; }
    else { band.style.top = (rv * h - 5) + 'px'; band.style.opacity = rv > 0 && rv < 1 ? .9 : 0; }
  } };
}
// 글 카드: 변환된 글이 한 줄씩 찍힘. lines = 문자열 배열. draw(t, a, gap) — a초부터 gap초마다 한 줄. mark = { 줄번호: 색 }
function textCard(x, y, w, h, lines, o = {}) {
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden', background: o.bg || '#fff' }, o.par);
  const bh = o.band ? 50 : 0;
  if (o.band) { const bar = el('div', null, { position: 'absolute', left: 0, right: 0, top: 0, height: bh + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: o.bandCol || '#E2F3EA', fontSize: (o.fs2 || 25) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b);
    if (o.badge) el('span', null, { background: TAGC[o.badge] || C.ink, color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (o.fs2 || 25) - 4 + 'px' }, bar, o.badge);
    el('span', null, {}, bar, M.esc(o.band)); }
  const fs = o.fs || 24;
  const rows = lines.map((s, i) => el('div', 'mono', { position: 'absolute', left: '22px', right: '16px', top: (bh + 14 + i * fs * 1.5) + 'px', fontSize: fs + 'px', lineHeight: '1.4', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', padding: '0 6px', borderRadius: '6px' }, b, M.esc(s) || '&nbsp;'));
  return { b, rows, rowY: i => y + bh + 14 + i * fs * 1.5, draw(t, a, gap = .12, mark = {}, markAt = 1e9) {
    rows.forEach((r, i) => { r.style.opacity = t >= a + i * gap ? 1 : 0; const m = mark[i]; r.style.background = m && t >= markAt ? m : 'transparent'; });
  } };
}
// 창구: 번호 창 4개 (on: 몇 번째까지 불이 켜졌는지)
function counter(x, y, w, items, o = {}) {
  const b = box(x, y, w, o.h || 300, 'card', { padding: '0', background: '#FFF6D6' }, o.par);
  el('div', null, { position: 'absolute', left: 0, right: 0, top: 0, height: '58px', background: C.ink, color: '#fff', fontSize: '30px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '18px 18px 0 0' }, b, o.title || '한글 문서 민원 창구');
  const ww = (w - 40 - (items.length - 1) * 18) / items.length;
  const wins = items.map(([n, s], i) => { const e = box(20 + i * (ww + 18), 80, ww, (o.h || 300) - 100, 'card', { padding: '0', boxShadow: 'none', background: '#fff' }, b);
    el('div', null, { position: 'absolute', left: 0, right: 0, top: '14px', textAlign: 'center', fontSize: '46px', fontWeight: '900' }, e, n);
    el('div', null, { position: 'absolute', left: 0, right: 0, top: '82px', textAlign: 'center', fontSize: (o.fs || 28) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, e, s); return e; });
  return { b, wins, light(on) { wins.forEach((e, i) => { e.style.background = i < on ? C.yellow : '#fff'; }); } };
}
const curve = (x1, y1, x2, y2, bend = 60) => pen(arrowPath(x1, y1, x2, y2, bend), 7, C.red);
// 반 개 별: stars(정수) 옆에 반만 채운 별 하나
function halfStar(par, x, y, size) {
  const S2 = `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><defs><clipPath id="hs"><rect x="0" y="0" width="12" height="24"/></clipPath></defs><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#FFC531" clip-path="url(#hs)" stroke="none"/></svg>`;
  return el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px' }, par, S2);
}
const MDL = TXT.md_src.trim().split('\n'), BACK = TXT.md_back.split('\n').filter(s => s.trim()), HWPL = TXT.hwp_md.split('\n').filter(s => s.trim()), PDFL = TXT.pdf_md.split('\n').filter(s => s.trim());
const CMP = R.compare.out.split('\n');
const RED_N = R.redact.items.length, RED_BODY = R.redact.items.filter(s => s.includes('body')).length, RED_PRV = RED_N - RED_BODY;

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: HWP 꼬리표 → 글 0.34초 / 메모장 글 → 공문서 쪽 그림 / 가린 사본 6곳 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['한/글', 'HWP', '→'], ['글로', '*' + f2(SEC('hwp_md')) + '초*']]), caption(c1 - .1, c2 - .3, [['메모장', '글', '→'], ['*공문서*', 'HWPX']]), caption(c2 - .06, null, [['전화번호·이메일'], ['*' + RED_N + '곳*', '가림']])];
  const ft = fileTag(110, 360, 'HWP', '결재표.hwp');
  const tc = textCard(330, 340, 560, 560, HWPL.slice(0, 15), { band: '결재표.md', badge: 'MD', fs: 22 });
  const st = stamp(f2(SEC('hwp_md')) + '초', 640, 760, 70, -8);
  const dc = docCard(960, 330, 640, 'img/notice.png', 613 / 900, { over: 'img/notice_redact.png', band: '안내문.hwpx (kordoc 그림)', badge: 'HWPX' });
  const md = textCard(960, 330, 640, 300, MDL.slice(0, 9), { band: '안내문.md (메모장)', badge: 'MD', fs: 22, bandCol: '#FFF6D6' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    ft.show(t, c0 + .1); dropIn(tc.b, t, c0 + .6, -500, 2); tc.draw(t, c0 + 1.0, .1); st.render(t, c0 + 2.6);
    dropIn(md.b, t, c1 - .1, -500, -2); md.draw(t, c1 + .1, .1);
    const k = popIn(t, c1 + 1.6, .55); tf(dc.b, 0, (1 - k) * 400, 1, 0, k > 0 ? 1 : 0); dc.draw(t, { reveal: eIO(P(t, c1 + 1.8, c1 + 3.6)), over: eIO(P(t, c2 + .6, c2 + 2.6)) });
    md.b.style.opacity = t > c1 + 2.2 ? 0 : md.b.style.opacity;
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.3, a: 'stamp' }, { at: c1 + 1.9, a: 'point', dir: 'left' }, { at: c2 + 2.0, a: 'nod' }]);
  };
};
// ---- 타이틀: 이름 + 별점 3.5 + 꼬리표 5개가 창구로 들어감 ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.07');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', whiteSpace: 'nowrap' }, null, 'kordoc<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/chrisryugj/kordoc', 110, 'mono'], ['★ 3,249', 660, ''], ['MIT · 무료', 830, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '440px', fontSize: '25px' }, null, c[0]));
  const rc = box(1180, 190, 420, 290, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 62, 3, 5, rc); const hs = halfStar(rc, 40 + 3 * 74, 96, 62);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '186px', fontSize: '56px', fontWeight: '900' }, rc, '3.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const tags = ['HWP', 'HWPX', 'PDF', 'DOCX', 'MD'].map((e, i) => fileTag(130 + i * 200, 600, e, '', { s: .8 }));
  const arr = curve(1130, 700, 1290, 700, 40);
  const out = box(1300, 590, 300, 250, 'card', { padding: '26px 30px', background: '#E2F3EA' });
  el('div', null, { fontSize: '34px', fontWeight: '900', lineHeight: '1.5' }, out, '글로 읽기<br>공문서 만들기<br>가리기 · 대조');
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); tf(tag, 0, 0, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, (1 - wi) * 80, 1, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => chipIn(c, t, c0 + 1.2 + i * .8));
    dropIn(rc, t, c1 - .1, -400, 3); sr.render(t, c1 + .4, .4); hs.style.transform = `scale(${popIn(t, c1 + 1.6, .4)})`; score.style.opacity = fadeIn(t, c1 + 2.0);
    tags.forEach((g, i) => g.show(t, c2 + .1 + i * .5)); arr.set(eOut(P(t, c2 + 2.4, c2 + 3.0))); dropIn(out, t, c2 + 2.9, -400, 2);
    nb.render(t, [{ at: c0 + .6, a: 'enter' }, { at: c0 + 1.3, a: 'wave' }, { at: c1 + 1.8, a: 'nod' }, { at: c2 + 3.2, a: 'happy' }]);
  };
};
// ---- 무엇인가: 창구 4개 불 + 읽는 파일 꼬리표 + 별·라이선스 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['kordoc', '='], ['한글 문서', '*민원 창구*']], [['창구', '*네 곳*']], [['HWP·PDF·워드·엑셀', '*읽기*']], [['별 3,249', '·'], ['*무료* (MIT)']]]);
  const ct = counter(110, 330, 1490, [['①', '풀어 읽기'], ['②', '양식 꾸미기'], ['③', '가림 도장'], ['④', '대조']], { h: 280 });
  const tags = ['HWP', 'HWPX', 'PDF', 'DOCX'].map((e, i) => fileTag(130 + i * 190, 650, e, '', { s: .68 }));
  const xl = fileTag(130 + 4 * 190, 650, 'XLSX', '', { s: .68 });
  const info = box(1120, 650, 480, 240, 'card', { padding: '24px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', lineHeight: '1.7' }, info, '★ ' + '3,249 · 포크 566<br>MIT 라이선스 (무료)<br>버전 ' + R.version + ' · TypeScript');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(ct.b, t, c[0] + .1, -500, -1); ct.light(t < c[1] + .3 ? 0 : 1 + Math.min(3, Math.floor((t - c[1] - .3) / .9)));
    tags.forEach((g, i) => g.show(t, c[2] + .1 + i * .8)); xl.show(t, c[2] + 3.3);
    dropIn(info, t, c[3] + .1, -500, 2);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[2] + 1.5, a: 'nod' }, { at: c[3] + 1.0, a: 'happy' }]);
  };
};
// ---- 설치: Node.js 카드 → npm 명령 타이핑 → 18.77초 카운트 · 크기 막대 → .bat 카드 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['준비물:'], ['*Node.js*', '하나']], [['명령', '*한 줄*로'], ['설치']], [['*' + f2(R.install.sec) + '초*', '·'], ['약 *700MB*']], [['끌어다', '놓는'], ['*.bat* 파일']]]);
  const nd = box(110, 340, 470, 250, 'card', { padding: '30px 36px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '14px' }, nd, '① Node.js LTS (무료)');
  el('div', 'mono', { fontSize: '25px', lineHeight: '1.6', color: '#333' }, nd, 'winget install<br>OpenJS.NodeJS.LTS');
  const tm = term(640, 340, 980, 300, { fs: 27 });
  const nS = big(660, 680, '0.00초', 90), lab = label(1010, 690, '함께 설치되는 프로그램 ' + R.install.packages + '개', 30);
  const bar = box(1010, 740, 600, 56, 'card', { padding: '0', overflow: 'hidden', boxShadow: 'none' });
  const fillA = el('div', null, { position: 'absolute', left: 0, top: 0, bottom: 0, width: '0%', background: '#8A4FD8' }, bar), fillB = el('div', null, { position: 'absolute', top: 0, bottom: 0, width: '0%', background: C.orange }, bar);
  const bl = label(1010, 806, '전체 ' + f1(R.install.mb) + 'MB · 그중 글자 인식용(onnxruntime) ' + f1(R.install.onnx_mb) + 'MB', 24, null, { color: '#444' });
  const note = label(660, 860, '※ 리눅스 화면 · Windows 실행 확인 전', 26, null, { color: '#777' });
  const bat = box(110, 650, 470, 250, 'card', { padding: '26px 32px', background: '#FFF6D6' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '10px' }, bat, '② 한글문서변환.bat');
  el('div', null, { fontSize: '25px', fontWeight: '700', lineHeight: '1.5' }, bat, '문서를 끌어다 놓기<br>→ 번호 고르기 (1 글로 … 4 가리기)<br>→ 같은 폴더에 결과');
  const share = R.install.onnx_mb / R.install.mb;
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(nd, t, c[0] + .2, -500, -2);
    upIn(tm.el, t, c[1] - .1, 400);
    tm.render(t, [{ at: c[1] + .4, text: 'npm install -g kordoc' }, { at: c[2] - .3, kind: 'out', text: R.install.line, color: '#3DDC84' }, { at: c[2] - .1, kind: 'out', text: 'kordoc --version → ' + R.cli_version, color: '#3DDC84' }]);
    nS.style.opacity = fadeIn(t, c[2] + .2); count(nS, t, c[2] + .2, R.install.sec, 1.6, v => f2(v) + '초');
    lab.style.opacity = fadeIn(t, c[2] + 1.0); bar.style.opacity = fadeIn(t, c[2] + 1.0); bl.style.opacity = fadeIn(t, c[2] + 2.6);
    const k = eOut(P(t, c[2] + 1.2, c[2] + 2.8)); fillA.style.width = (share * 100 * k) + '%'; fillB.style.left = (share * 100 * k) + '%'; fillB.style.width = ((1 - share) * 100 * k) + '%';
    note.style.opacity = fadeIn(t, c[2] + 4.0);
    dropIn(bat, t, c[3] + .1, -500, 2);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[2] + 2.9, a: 'oops' }, { at: c[3] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 시연 ①: 결재표 쪽 그림 → kordoc → 글(표 13개) → HWPX ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['한/글로', '저장한'], ['*HWP* 결재표']], [['kordoc', '→'], ['*' + f2(SEC('hwp_md')) + '초*']], [['표', '*' + R.hwp_md.tables + '개*', '·'], ['글 ' + R.hwp_md.texts.length + '곳 모두']], [['HWP', '→', 'HWPX'], ['*' + f2(R.to_hwpx.sec) + '초*']]]);
  const dc = docCard(110, 330, 720, 'img/approval.png', 436 / 900, { band: '결재표.hwp (kordoc가 그린 쪽)', badge: 'HWP' });
  const tc = textCard(900, 330, 700, 420, HWPL.slice(0, 16), { band: '결재표.md · ' + R.hwp_md.md_chars + '자', badge: 'MD', fs: 20 });
  const tm = term(110, 790, 760, 120, { fs: 26 });
  const cnt = big(910, 770, '0', 84), cl = label(1050, 790, '표 (칸 속 작은 표 포함)', 30);
  const pills = ['글상자 앞 본문', '결재 구분', '협조 의견란'].map((s, i) => pill('✓ ' + s, true, 900 + i * 236, 870, 224, 46));
  pills.forEach(p => p.style.fontSize = '21px');
  const hx = box(110, 790, 760, 120, 'card', { padding: '22px 30px', background: '#E2F3EA' });
  el('div', null, { fontSize: '30px', fontWeight: '900', lineHeight: '1.45' }, hx, '<span style="background:#1E8FB8;color:#fff;border-radius:8px;padding:2px 10px">HWPX</span> 결재표.hwpx · ' + R.to_hwpx.bytes.toLocaleString('en-US') + '바이트<br><span style="font-size:26px;color:#444">to-hwpx · ' + f2(R.to_hwpx.sec) + '초 · 서식 그대로</span>');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(dc.b, t, c[0] + .1, -500, -2); dc.draw(t, { reveal: eIO(P(t, c[0] + .5, c[0] + 2.3)) });
    upIn(tm.el, t, c[1] - .1, 300); tm.render(t, [{ at: c[1] + .2, text: 'kordoc 결재표.hwp -o 결재표.md' }]);
    dropIn(tc.b, t, c[1] + 1.4, -500, 2); tc.draw(t, c[1] + 1.8, .1);
    cnt.style.opacity = fadeIn(t, c[2] + .1); cl.style.opacity = fadeIn(t, c[2] + .1); count(cnt, t, c[2] + .1, R.hwp_md.tables, 1.6);
    pills.forEach((p, i) => pillRender(p, t, c[2] + 2.0 + i * .15, true));
    dropIn(hx, t, c[3] + .2, 300, 0);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.0, a: 'point', dir: 'left' }, { at: c[2] + 2.2, a: 'nod' }, { at: c[3] + 1.0, a: 'happy' }]);
  };
};
// ---- 시연 ②: 메모장 글 21줄 → generate → 쪽 그림 · 번호 자동 · 표기법 경고 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['메모장', '글'], ['*' + R.generate.md_lines + '줄*']], [['generate', '→'], ['*' + f2(SEC('generate')) + '초*']], [['가.', '나.', '다.', '+'], ['*끝.*', '자동']], [['표기법', '검사'], ['*1건*', '알림']]]);
  const md = textCard(110, 330, 640, 590, MDL, { band: '안내문.md (메모장)', badge: 'MD', fs: 20, bandCol: '#FFF6D6' });
  const arr = curve(770, 560, 880, 560, 40);
  const dc = docCard(900, 330, 700, 'img/notice.png', 613 / 900, { band: '안내문.hwpx (kordoc 그림)', badge: 'HWPX' });
  const DH = dc.h;  // 쪽 그림 안 자리(900px 그림 기준 → 700px): 가.나.다 줄은 y≈150~215, '끝.'은 y≈590
  const k = 700 / 900;
  const p1 = pen(ellipsePath(900 + 4 + 86 * k, 330 + 54 + 210 * k, 34, 54), 6);
  const p2 = pen(ellipsePath(900 + 4 + 72 * k, 330 + 54 + 588 * k, 36, 22), 6);
  const wcard = box(110, 780, 640, 140, 'card', { padding: '20px 26px', background: '#FFF0EC' });
  el('div', null, { fontSize: '26px', fontWeight: '900', color: C.red, marginBottom: '8px' }, wcard, '⚠ 표기법 [TILDE_SPACE] 5번째 줄');
  el('div', null, { fontSize: '24px', fontWeight: '700' }, wcard, '물결표(∼) 앞뒤는 붙여 씀 · 예) 09:00∼18:00');
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    dropIn(md.b, t, c[0] + .1, -500, -2); md.draw(t, c[0] + .5, .09);
    arr.set(eOut(P(t, c[1] + .2, c[1] + .8)));
    const kk = popIn(t, c[1] + .6, .55); tf(dc.b, 0, (1 - kk) * 400, 1, 0, kk > 0 ? 1 : 0); dc.draw(t, { reveal: eIO(P(t, c[1] + .8, c[1] + 2.8)) });
    p1.set(eOut(P(t, c[2] + .8, c[2] + 1.5))); p2.set(eOut(P(t, c[2] + 2.2, c[2] + 2.8)));
    dropIn(wcard, t, c[3] + .1, -400, -2);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + .8, a: 'pen' }, { at: c[3] + .8, a: 'look' }]);
  };
};
// ---- 시연 ③: 가린 사본이 띠를 따라 덮임 → 6곳 카운트 · 본문 3 + 미리보기 3 · 이름은 그대로 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['개인정보'], ['*가리기*']], [['redact', '→'], ['*' + RED_N + '곳*', '가림']], [['본문 ' + RED_BODY, '+'], ['숨은 미리보기', '*' + RED_PRV + '*']], [['이름은'], ['기본으로', '*안 가림*']]]);
  const dc = docCard(110, 330, 860, 'img/notice.png', 613 / 900, { over: 'img/notice_redact.png', band: '안내문.hwpx → 안내문_가림.hwpx', badge: 'HWPX' });
  const k = 860 / 900, Y0 = 330 + 54;
  const nS = big(1020, 330, '0곳', 110), nl = label(1030, 470, '가린 곳 · ' + f2(SEC('redact')) + '초', 32);
  const rows = R.redact.items.map((s, i) => { const m = s.match(/\[(\w+)\] (\S+) \((\w+)/); const where = m[3] === 'body' ? '본문' : '미리보기';
    return pill((m[1] === 'phone' ? '☎ ' : '✉ ') + m[2] + ' · ' + where, true, 1020, 540 + i * 62, 580, 50); });
  rows.forEach(e => { e.style.fontSize = '22px'; e.style.justifyContent = 'flex-start'; e.style.paddingLeft = '16px'; });
  const pn = pen(ellipsePath(110 + 4 + 410 * k, Y0 + 522 * k, 70, 30), 6);
  const hn = hand('이름은 --rules name', 1250, 370, 34, -4);
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    dropIn(dc.b, t, c[0] + .1, -500, -2); dc.draw(t, { reveal: 1, over: eIO(P(t, c[1] + .3, c[1] + 2.3)) });
    nS.style.opacity = fadeIn(t, c[1] + .3); nl.style.opacity = fadeIn(t, c[1] + .3); count(nS, t, c[1] + .3, RED_N, 2.0, v => Math.round(v) + '곳');
    rows.forEach((e, i) => pillRender(e, t, (i < RED_BODY ? c[2] + .2 : c[2] + 1.3) + (i % RED_BODY) * .15, true));
    pn.set(eOut(P(t, c[3] + .4, c[3] + 1.1))); hn.render(t, c[3] + 1.2, .7);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.4, a: 'nod' }, { at: c[2] + 1.5, a: 'point', dir: 'left' }, { at: c[3] + .4, a: 'oops' }]);
  };
};
// ---- 시연 ④: 두 문서 대조 → 변경 2 · 표는 [표]만 · PDF 글 카드에서 합쳐진 줄 빨간 펜 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['대조', '→'], ['바뀐 곳', '*2*']], [['40명', '→', '*45명*'], ['표는', '[표]만']], [['PDF', '→', '글'], ['*2곳* 줄 합쳐짐']]]);
  const a = textCard(110, 330, 470, 260, ['다. 대상: 1~2학년', '   신청 학생 40명', '', '12:00~13:00', '점심 식사'], { band: '안내문.hwpx', badge: 'HWPX', fs: 26 });
  const b = textCard(620, 330, 470, 260, ['다. 대상: 1~2학년', '   신청 학생 45명', '', '12:00~13:00', '점심 식사(도시락 지참)'], { band: '안내문_수정.hwpx', badge: 'HWPX', fs: 26, bandCol: '#FBE4D6' });
  const res = textCard(110, 620, 980, 300, CMP, { band: 'kordoc compare · ' + f2(SEC('compare')) + '초', fs: 25, bg: '#17181C' });
  res.rows.forEach(r => r.style.color = '#EDEDED');
  const pdf = textCard(1130, 330, 470, 590, PDFL.slice(0, 14), { band: '안내문.pdf → 글 · ' + f2(SEC('pdf_md')) + '초', badge: 'PDF', fs: 17, bandCol: '#FBE4D6' });
  const mi = PDFL.slice(0, 14).map((s, i) => R.pdf_md.merged_lines.includes(s) ? i : -1).filter(i => i >= 0);
  const pens = mi.map(i => pen(`M${1150} ${pdf.rowY(i) + 30} L${1590} ${pdf.rowY(i) + 30}`, 5));
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    dropIn(a.b, t, c[0] + .1, -500, -2); a.draw(t, c[0] + .4, .08, { 1: '#FFE6A8' }, c[0] + 2.5);
    dropIn(b.b, t, c[0] + .9, -500, 2); b.draw(t, c[0] + 1.2, .08, { 1: '#FFE6A8', 4: '#FFE6A8' }, c[0] + 2.5);
    upIn(res.b, t, c[1] - .2, 300); res.draw(t, c[1] + .1, .6, { 3: '#5a2a1a', 4: '#5a2a1a' }, c[1] + 3.0);
    dropIn(pdf.b, t, c[2] + .1, -500, 2); pdf.draw(t, c[2] + .4, .08);
    pens.forEach((p, i) => p.set(eOut(P(t, c[2] + 2.4 + i * .8, c[2] + 3.0 + i * .8))));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 2.6, a: 'point', dir: 'left' }, { at: c[1] + 3.1, a: 'look' }, { at: c[2] + 2.4, a: 'pen' }]);
  };
};
// ---- 시연 ⑤: 가상 보고서 100개 절 → 시간 막대 3개 → 21쪽 그림 격자 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['가상', '보고서'], ['절', '*100개*', '·', '표 100개']], [['만들기·읽기'], ['*1초*', '안']], [['21쪽', '그림'], ['*' + f2(R.big.render_sec) + '초*']]]);
  const ft = fileTag(110, 340, 'MD', '보고서.md', { s: .9 });
  const info = box(290, 340, 560, 200, 'card', { padding: '24px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', lineHeight: '1.6' }, info, '## 1. 사업 1 … ## 100. 사업 100<br>절마다 목록 2줄 + 표 1개<br>→ 공문서 ' + Math.round(R.big.bytes / 1000) + 'KB');
  const rows = [['만들기', R.big.gen_sec, C.orange], ['다시 읽기', R.big.parse_sec, '#18A058'], ['쪽 그림 21장', R.big.render_sec, '#8A4FD8']];
  const hb = box(110, 590, 740, 330, 'card', { padding: '0' });
  const bars = rows.map(([n, v, col], i) => { label(26, 28 + i * 84, n, 30, hb);
    const b2 = el('div', null, { position: 'absolute', left: '230px', top: (24 + i * 84) + 'px', height: '50px', width: '0px', background: col, border: '3px solid #141414', borderRadius: '10px' }, hb);
    const nn = label(240, 30 + i * 84, '', 30, hb); return { b2, nn, v }; });
  const ok = pill('✓ 표 ' + R.big.tables_back + '개 모두 다시 나옴', true, 136, 856, 420, 46);
  const grid = box(900, 330, 700, 590, 'card', { padding: '0', background: '#ECE6F7' });
  const pages = Array.from({ length: 21 }, (_, i) => { const e = box(24 + (i % 7) * 96, 24 + Math.floor(i / 7) * 186, 80, 164, 'card', { padding: '0', boxShadow: '4px 4px 0 #141414', borderWidth: '3px', borderRadius: '8px' }, grid);
    for (let j = 0; j < 6; j++) el('div', null, { position: 'absolute', left: '10px', right: (j % 3 === 2 ? 26 : 10) + 'px', top: (16 + j * 20) + 'px', height: '6px', background: j === 2 ? '#B9C7F0' : '#DDD', borderRadius: '3px' }, e);
    el('div', null, { position: 'absolute', left: 0, right: 0, bottom: '4px', textAlign: 'center', fontSize: '16px', fontWeight: '900' }, e, String(i + 1)); return e; });
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    ft.show(t, c[0] + .1); dropIn(info, t, c[0] + .8, -500, 2);
    upIn(hb, t, c[1] - .2, 300);
    bars.forEach((r, i) => { const a = c[1] + .3 + i * .9, k = eOut(P(t, a, a + 1.6)), mx = 2.2, ww = Math.max(6, 340 * Math.min(1, r.v / mx) * k);
      r.b2.style.width = ww + 'px'; r.b2.style.opacity = t >= a ? 1 : 0; r.nn.style.left = (230 + ww + 16) + 'px'; r.nn.textContent = t >= a ? f2(r.v * k) + '초' : ''; });
    pillRender(ok, t, c[1] + 2.8, true);
    dropIn(grid, t, c[2] - .3, -500, 1);
    pages.forEach((e, i) => { const a = c[2] + .2 + i * (R.big.render_sec / 21) * 1.2, kk = popIn(t, a, .35); tf(e, 0, (1 - kk) * -40, kk, 0, kk > 0 ? 1 : 0); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 2.9, a: 'nod' }, { at: c[2] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 3.4, a: 'happy' }]);
  };
};
// ---- 명령 정리: 명령 카드 6장 (0.8초 간격, 자막마다 묶음) ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['자주', '쓰는'], ['*명령*', '모음']], [['파일', '이름만', '→'], ['*글로*']], [['만들기·가리기'], ['*대조*']], [['쪽 그림', '·'], ['*표기법* 검사']]]);
  const items = [['kordoc 문서.hwp -o 문서.md', 'HWP·HWPX·PDF·DOCX·XLSX → 글', 1], ['kordoc to-hwpx 문서.hwp', '옛 HWP → HWPX (서식 그대로)', 1],
    ['kordoc generate 글.md -o 문서.hwpx', '메모장 글 → 공문서', 2], ['kordoc redact 문서.hwpx -o 가림.hwpx', '전화·이메일·주민번호 등 가리기', 2], ['kordoc compare 옛.hwpx 새.hwpx', '두 문서 대조 (바뀐 곳)', 2],
    ['kordoc render 문서.hwpx --format png -d 폴더', 'HWP·HWPX 쪽 그림', 3], ['kordoc lint 문서.hwpx', '공문서 표기법 검사', 3]];
  const cards = items.map(([cmd, s], i) => { const b = box(110 + (i % 2) * 755, 330 + Math.floor(i / 2) * 150, 735, 130, 'card', { padding: '18px 24px', background: i % 2 ? '#fff' : '#FFFDF4' });
    el('div', 'mono', { fontSize: '23px', fontWeight: '700', color: '#B4371E', whiteSpace: 'nowrap', overflow: 'hidden' }, b, M.esc(cmd)); el('div', null, { fontSize: '27px', fontWeight: '900', marginTop: '12px' }, b, s); return b; });
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    let n = 0; items.forEach((it, i) => { const grp = it[2], first = items.findIndex(x => x[2] === grp); dropIn(cards[i], t, c[grp] + .2 + (i - first) * .8, -400, i % 2 ? 2 : -2); });
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + .8, a: 'point', dir: 'left' }, { at: c[2] + 1.4, a: 'nod' }, { at: c[3] + 1.2, a: 'happy' }]);
  };
};
// ---- 쓸 곳: 아이콘 타일 3장 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(i => S.cue(i));
  const caps = capsOf(S, [[['학교·관공서', 'HWP'], ['→', '*글로*']], [['메모장', '초안', '→'], ['*공문서*']], [['올리기', '전'], ['*가리기*']]]);
  const it = [['file', '① HWP 안내문 → 글', '학교·관공서 문서를 글로 바꿔\nAI 대화창에 붙여 넣기'], ['term', '② 메모장 초안 → 공문서', '번호·표·끝. 이 붙은\nHWPX 공문서 파일'], ['lock', '③ 올리기 전 가리기', '전화번호·이메일을\n한 번에 ●●● (시연 ' + RED_N + '곳)']];
  const cards = it.map(([ic, h, s], i) => { const b = box(110 + i * 505, 360, 475, 520, 'card', { padding: '40px 34px' });
    el('div', null, {}, b, iconTile(ic, 110)); el('div', null, { fontSize: '36px', fontWeight: '900', marginTop: '34px', whiteSpace: 'nowrap' }, b, h);
    el('div', null, { fontSize: '28px', fontWeight: '700', marginTop: '18px', lineHeight: '1.55', color: '#444' }, b, s.replace('\n', '<br>')); return b; });
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    cards.forEach((b, i) => dropIn(b, t, c[i] + .2, -500, i - 1));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'happy' }]);
  };
};
// ---- 아쉬운 점: 카드 4장 + 빨간 펜 + 손글씨 ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(i => S.cue(i));
  const caps = capsOf(S, [[['아쉬운', '점'], ['*네 가지*']], [['설치', '*약 700MB*']], [['스캔 문서(OCR)'], ['*확인 못 함*']], [['PDF 줄 합쳐짐', '·'], ['이름은 *옵션*']], [['같은 이름', '→'], ['*덮어씀*']]]);
  const items = [['① 명령어 · 설치 ' + f1(R.install.mb) + 'MB', '화면 없음 · 글자 인식용 프로그램이 ' + f1(R.install.onnx_mb) + 'MB'], ['② 스캔 문서 읽기(OCR) 확인 못 함', '인식 모델을 Hugging Face에서 받아야 함 → 시연 환경에서 막힘'],
    ['③ PDF 줄 합쳐짐 · 이름 안 가림', 'PDF ' + R.pdf_md.merged_lines.length + '곳 두 줄이 한 줄로 · 이름은 --rules name'], ['④ -o 같은 이름이면 덮어씀', '묻지 않고 덮어씀 (to-hwpx는 -o 없으면 거부)']];
  const cards = items.map(([h, s], i) => { const b = box(110 + (i % 2) * 750, 340 + Math.floor(i / 2) * 290, 710, 250, 'card', { padding: '30px 36px' });
    label(36, 30, h, 34, b); el('div', null, { position: 'absolute', left: '36px', top: '100px', right: '36px', fontSize: '27px', fontWeight: '700', color: '#444', lineHeight: '1.5' }, b, s); return b; });
  const pe = pen(ellipsePath(860 + 355, 340 + 125, 380, 150));
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    cards.forEach((b, i) => dropIn(b, t, c[i + 1] + .1, -500, i % 2 ? 2 : -2));
    pe.set(eOut(P(t, c[2] + 1.6, c[2] + 2.4)));
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[2] + 1.6, a: 'pen' }, { at: c[3] + .8, a: 'look' }, { at: c[4] + 1.0, a: 'oops' }]);
  };
};
// ---- 정리: 체크 3줄 + 도장 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(i => S.cue(i));
  const caps = capsOf(S, [[['오늘', '내용'], ['*정리*']], [['kordoc', '='], ['한글 문서', '*민원 창구*']], [['명령 하나', '*1초* 안']], [['결과는'], ['*원본과 비교*']]]);
  const ct = counter(110, 330, 980, [['①', '읽기'], ['②', '만들기'], ['③', '가리기'], ['④', '대조']], { h: 250, fs: 30 });
  const rows = [['HWP → 글', SEC('hwp_md')], ['메모장 → 공문서', SEC('generate')], ['가리기 ' + RED_N + '곳', SEC('redact')], ['대조', SEC('compare')], ['100개 절 읽기', R.big.parse_sec]];
  const tb = box(1130, 330, 470, 400, 'card', { padding: '26px 30px' });
  const rl = rows.map(([n, v], i) => label(30, 26 + i * 70, n + ' · <span style="color:#FF5A1F">' + f2(v) + '초</span>', 30, tb));
  const chk = box(110, 620, 980, 280, 'card', { padding: '34px 40px', background: '#FFF6D6' });
  el('div', null, { fontSize: '34px', fontWeight: '900', lineHeight: '1.7' }, chk, '✔ 원본 문서는 따로 보관<br>✔ 결과 글·공문서는 원본과 비교<br>✔ 가린 사본은 사람이 한 번 더 확인');
  const st = stamp('무료 · MIT', 1220, 780, 64, -8);
  const nb = NB();
  return t => {
    caps.forEach(k2 => k2.render(t));
    dropIn(ct.b, t, c[1] - .1, -500, -1); ct.light(t < c[1] + .4 ? 0 : 1 + Math.min(3, Math.floor((t - c[1] - .4) / .8)));
    dropIn(tb, t, c[2] - .1, -500, 2); rl.forEach((e, i) => { e.style.opacity = t >= c[2] + .3 + i * .8 ? 1 : 0; });
    dropIn(chk, t, c[3] + .1, -400, -1); st.render(t, c[3] + 2.0);
    nb.render(t, [{ at: c[0] + .5, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[3] + 1.65, a: 'stamp' }, { at: c[3] + 3.5, a: 'happy' }]);
  };
};
SCENES.end = S => ending(S, { name: 'kordoc · 한글 문서 민원 창구', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940 } : { x: 110, w: 1480 };
SCENES.s_hook = S => {
  const c0 = S.cue(0);
  const cap = caption(c0 - .1, null, S.V ? [['한컴오피스', '없이'], ['*HWP*를 연다?']] : [['한컴오피스', '없이'], ['*HWP*를', '연다?']]);
  const ft = fileTag(S.V ? 380 : 300, S.V ? 640 : 380, 'HWP', '결재표.hwp', { s: S.V ? 2 : 1.6 });
  const no = box(S.V ? 140 : 900, S.V ? 1180 : 420, S.V ? 800 : 640, 150, 'card', { padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px', fontWeight: '900' });
  no.innerHTML = '한컴오피스 설치';
  const ln = pen(S.V ? 'M170 1255 L910 1255' : 'M930 495 L1510 495', 9);
  const q = big(S.V ? 760 : 1400, S.V ? 1380 : 620, '?', 150);
  const nb = NBX(S);
  return t => {
    cap.render(t); ft.show(t, c0 + .1);
    dropIn(no, t, c0 + 1.2, -400, -2); ln.set(eOut(P(t, c0 + 2.0, c0 + 2.6))); q.style.opacity = fadeIn(t, c0 + 2.8);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c0 + 2.6, a: 'oops' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['kordoc:'], ['한글 문서', '*무료*']] : [['kordoc:', '한글', '문서'], ['*무료* 프로그램']]), caption(c1 - .1, null, S.V ? [['HWP → 글'], ['*' + f2(SEC('hwp_md')) + '초*']] : [['HWP', '→', '글'], ['*' + f2(SEC('hwp_md')) + '초*', '· 표 13개']])];
  const dc = docCard(L.x, S.V ? 520 : 330, S.V ? 932 : 720, 'img/approval.png', 436 / 900, { band: '결재표.hwp', badge: 'HWP' });
  const tc = textCard(S.V ? L.x : 900, S.V ? 1060 : 330, S.V ? 940 : 700, S.V ? 420 : 560, HWPL.slice(0, S.V ? 12 : 16), { band: '결재표.md · 표 ' + R.hwp_md.tables + '개', badge: 'MD', fs: S.V ? 22 : 20 });
  const st = stamp(f2(SEC('hwp_md')) + '초', S.V ? 640 : 1300, S.V ? 1330 : 760, 80, -8);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(dc.b, t, c0 + .1, -500, -2); dc.draw(t, { reveal: eIO(P(t, c0 + .5, c0 + 2.3)) });
    dropIn(tc.b, t, c1 + .1, -500, 2); tc.draw(t, c1 + .5, .1); st.render(t, c1 + 2.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + .8, a: 'point', dir: S.V ? 'left' : 'left' }, { at: c1 + 2.05, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['메모장 21줄', '→'], ['*공문서*', '0.37초']].map((l, i) => i ? ['*공문서*', f2(SEC('generate')) + '초'] : l) : [['메모장', R.generate.md_lines + '줄', '→'], ['*공문서*', f2(SEC('generate')) + '초']]),
    caption(c1 - .1, null, S.V ? [['전화·이메일'], ['*' + RED_N + '곳* 가림']] : [['전화번호·이메일'], ['*' + RED_N + '곳*', '가림']])];
  const md = textCard(L.x, S.V ? 520 : 330, S.V ? 940 : 640, S.V ? 330 : 590, MDL.slice(0, S.V ? 9 : 21), { band: '안내문.md (메모장)', badge: 'MD', fs: S.V ? 22 : 20, bandCol: '#FFF6D6' });
  const dc = docCard(S.V ? L.x : 820, S.V ? 900 : 330, S.V ? 932 : 780, 'img/notice.png', 613 / 900, { over: 'img/notice_redact.png', band: '안내문.hwpx', badge: 'HWPX' });
  const nS = big(S.V ? 640 : 1300, S.V ? 1500 : 770, '0곳', S.V ? 110 : 90);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(md.b, t, c0 + .1, -500, -2); md.draw(t, c0 + .4, .08);
    const kk = popIn(t, c0 + 1.4, .55); tf(dc.b, 0, (1 - kk) * 400, 1, 0, kk > 0 ? 1 : 0); dc.draw(t, { reveal: eIO(P(t, c0 + 1.6, c0 + 3.4)), over: eIO(P(t, c1 + .3, c1 + 2.3)) });
    nS.style.opacity = fadeIn(t, c1 + .3); count(nS, t, c1 + .3, RED_N, 2.0, v => Math.round(v) + '곳');
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.0, a: 'point', dir: 'left' }, { at: c1 + 2.4, a: 'nod' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['명령어', '프로그램'], ['설치 *약 700MB*']] : [['명령어', '프로그램', '·'], ['설치', '*약 700MB*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? 940 : 900, S.V ? 300 : 300, { fs: S.V ? 30 : 28 });
  const bar = box(L.x, S.V ? 940 : 700, S.V ? 940 : 900, 70, 'card', { padding: '0', overflow: 'hidden', boxShadow: 'none' });
  const share = R.install.onnx_mb / R.install.mb;
  const fA = el('div', null, { position: 'absolute', left: 0, top: 0, bottom: 0, width: '0%', background: '#8A4FD8' }, bar), fB = el('div', null, { position: 'absolute', top: 0, bottom: 0, width: '0%', background: C.orange }, bar);
  const bl = label(L.x, S.V ? 1030 : 790, '전체 ' + f1(R.install.mb) + 'MB · 글자 인식용 ' + f1(R.install.onnx_mb) + 'MB', S.V ? 32 : 30, null, { color: '#444' });
  const hn = hand('.bat에 끌어다 놓기도 됨', S.V ? 130 : 1050, S.V ? 1160 : 360, S.V ? 44 : 40, -4);
  const nb = NBX(S);
  return t => {
    cap.render(t); upIn(tm.el, t, c0 + .1, 300);
    tm.render(t, [{ at: c0 + .4, text: 'npm install -g kordoc' }, { at: c0 + 1.6, kind: 'out', text: R.install.line, color: '#3DDC84' }]);
    bar.style.opacity = fadeIn(t, c0 + 1.8); const k = eOut(P(t, c0 + 2.0, c0 + 3.6)); fA.style.width = (share * 100 * k) + '%'; fB.style.left = (share * 100 * k) + '%'; fB.style.width = ((1 - share) * 100 * k) + '%';
    bl.style.opacity = fadeIn(t, c0 + 3.4); hn.render(t, c0 + 4.2, .7);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 3.6, a: 'oops' }, { at: c0 + 4.6, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['설치는'], ['*명령 한 줄*']] : [['설치는', '*명령 한 줄*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? 940 : 900, 200, { fs: S.V ? 32 : 30 });
  const rc = box(S.V ? L.x : 1080, S.V ? 830 : 340, S.V ? 940 : 520, 300, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '34px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 100, 70, 3, 5, rc); const hs = halfStar(rc, 40 + 3 * 82, 100, 70);
  el('div', null, { position: 'absolute', left: '40px', top: '196px', fontSize: '56px', fontWeight: '900' }, rc, '3.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const gh = el('div', 'chip mono', { left: L.x + 'px', top: (S.V ? 1180 : 600) + 'px', fontSize: S.V ? '30px' : '27px' }, null, 'github.com/chrisryugj/kordoc');
  const nb = NBX(S);
  return t => {
    cap.render(t); upIn(tm.el, t, c0 + .1, 300); tm.render(t, [{ at: c0 + .4, text: 'npm install -g kordoc' }]);
    dropIn(rc, t, c0 + 1.4, -400, 2); sr.render(t, c0 + 1.8, .4); hs.style.transform = `scale(${popIn(t, c0 + 3.0, .4)})`;
    chipIn(gh, t, c0 + 3.4);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.5, a: 'wave' }, { at: c0 + 3.6, a: 'happy' }]);
  };
};
