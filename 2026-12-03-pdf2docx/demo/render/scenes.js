// pdf2docx (2026-12-03 픽, 2026-12-03 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)만 씀. 문서는 모두 시연용 가상 자료 (demo/mksample.py)
// 그림: mkdata.py 가 만든 img/*.jpg — *_pdf = 원본 PDF 화면, *_docx·*_edit = pdf2docx가 만든 워드 문서를 LibreOffice로 연 모습(워드 화면 아님)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '문서 코팅 벗기개' — PDF = 코팅한 종이(보기 좋지만 고치기 어려움), pdf2docx = 코팅을 벗겨 다시 쓰는 워드 문서로
// 이 편에서 새로 만든 연출: 코팅 벗기기(peel — 반짝이는 막이 대각선으로 걷히며 아래 문서가 드러남) · 문서 카드(doc — 위 파일 이름 띠 + 쪽 그림, 그림 바꾸기)
const { C, P, eOut, eIO, lerp, popIn, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-03 클라우드 시연 결과(운영자 직접 검증 아님) · 문서는 모두 시연용 가상 자료',
  '원본 PDF는 따로 보관하고, 바뀐 워드 문서의 띄어쓰기·표·쪽 수를 원본과 꼭 비교'];
const STARS = 3549;                                  // GitHub 별 (2026-12-03 검색 API 확인)
const f2 = v => Number(v).toFixed(2), f1 = v => Number(v).toFixed(1);
const NS_ = f2(RES.notice_s), PW = f2(RES.pw_s), BIG = f2(RES.big_s), N = RES.notice, FS = RES.font_split;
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
const ratio = k => SIZES[k][1] / SIZES[k][0];

// 문서 카드: 위 파일 이름 띠(PDF = 빨강, 워드 = 파랑) + 쪽 그림. srcs 가 여러 개면 겹쳐 두고 show(i)로 하나만 보임
function doc(x, y, w, srcs, name, kind = 'pdf', o = {}) {
  srcs = [].concat(srcs); const h = o.h || w * ratio(srcs[0].replace('.jpg', '')), bh = 52;
  const b = box(x, y, w, h + bh, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }, o.par);
  const bar = el('div', null, { position: 'absolute', left: '0', right: '0', top: '0', height: bh + 'px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 18px', borderBottom: '3px solid #141414', background: kind === 'pdf' ? '#FBE4D6' : '#E3EDF8', fontSize: (o.fs || 24) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b);
  el('span', null, { background: kind === 'pdf' ? C.red : '#2B579A', color: '#fff', borderRadius: '8px', padding: '2px 10px', fontSize: (o.fs || 24) - 4 + 'px' }, bar, kind === 'pdf' ? 'PDF' : 'DOCX');
  el('span', null, {}, bar, M.esc(name));
  const ims = srcs.map((s, i) => { const im = el('img', null, { position: 'absolute', left: '0', top: bh + 'px', width: w + 'px', height: h + 'px', objectFit: 'cover', objectPosition: 'top', display: 'block', opacity: i ? 0 : 1 }, b); im.src = IMG(s); return im; });
  return { b, ims, h: h + bh, show(i, k = 1) { ims.forEach((m, j) => { m.style.opacity = j === i ? k : (j === 0 && i !== 0 ? 1 - k : 0); }); } };
}
// 코팅 막: 문서 카드 위에 반짝이는 비닐 막을 덮고, peel(k)로 왼쪽 위부터 대각선으로 걷어 냄 (k: 0 = 덮임, 1 = 다 걷힘)
function peel(card) {
  const f = el('div', null, { position: 'absolute', left: '0', top: '0', right: '0', bottom: '0', background: 'linear-gradient(120deg, rgba(255,255,255,.55) 0%, rgba(200,225,255,.35) 35%, rgba(255,255,255,.7) 50%, rgba(200,225,255,.3) 65%, rgba(255,255,255,.5) 100%)', borderRadius: '18px', boxShadow: 'inset 0 0 0 6px rgba(120,160,210,.55)' }, card.b);
  const lk = el('div', null, { position: 'absolute', right: '18px', bottom: '18px', fontSize: '30px', fontWeight: '900', background: '#fff', border: '3px solid #141414', borderRadius: '12px', padding: '4px 14px', whiteSpace: 'nowrap' }, card.b, '코팅됨 · 고치기 어려움');
  return k => { const p = Math.max(0, Math.min(1, k)) * 220; f.style.clipPath = `polygon(${p}% 0, 100% 0, 100% 100%, ${p - 100}% 100%)`; lk.style.opacity = 1 - Math.min(1, k * 3); };
}
const arrowR = (x1, y, x2) => pen(arrowPath(x1, y, x2, y, -40), 7);

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 관리비 안내문 PDF → 명령 한 줄 → 워드 문서 + 0.54초 도장 → 표 칸 숫자 고침 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['PDF', '숫자', '하나'], ['*고치기* 막막']]), caption(c1 - .1, c2 - .3, [['명령', '한', '줄', '→'], ['워드 문서 *' + NS_ + '초*']]), caption(c2 - .06, null, [['표', '*10줄 × 4칸*'], ['그대로', '고침']])];
  const pd = doc(110, 330, 500, 'notice_pdf.jpg', '관리비안내문.pdf');
  const lam = peel(pd);
  const mid = el('div', 'mono', { position: 'absolute', left: '700px', top: '540px', fontSize: '30px', fontWeight: '900', padding: '12px 18px', border: '4px dashed #141414', borderRadius: '14px', color: C.orange, background: '#fff', whiteSpace: 'nowrap' }, null, 'pdf2docx');
  const ar = arrowR(700, 640, 960);
  const wd = doc(1040, 330, 500, ['notice_docx.jpg', 'notice_edit.jpg'], '관리비안내문.docx', 'docx');
  const st = stamp(NS_ + '초', 730, 700, 66);
  const hn = hand('58,700 → 52,700', 1080, 845, 38, -3);
  const pl = pill('✓ 표 10줄 × 4칸 그대로', true, 110, 850, 500, 66);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(pd.b, t, c0 + .1, -500, -2); lam(0);
    mid.style.opacity = fadeIn(t, c1 - .05); ar.set(eOut(P(t, c1 + .2, c1 + .8)));
    upIn(wd.b, t, c1 + .6); st.render(t, c1 + 1.4);
    wd.show(t > c2 + .9 ? 1 : 0, eOut(P(t, c2 + .9, c2 + 1.5))); hn.render(t, c2 + .6, .7); pillRender(pl, t, c2 + 2.0, true);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.4, a: 'look' }, { at: c1 + 1.4 - .35, a: 'stamp' }, { at: c2 + 2.0, a: 'nod' }]);
  };
};
// ---- 타이틀: 이름 + 별 수 + 별점 + 흐름(PDF → pdf2docx → 워드 문서) ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.03');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '150px', fontWeight: '900', letterSpacing: '-6px', lineHeight: '1', transformOrigin: 'left top', whiteSpace: 'nowrap' }, null, 'pdf2docx<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/ArtifexSoftware/pdf2docx', 110, 'mono'], ['★ 0', 830, ''], ['MIT · 무료', 990, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '515px', fontSize: '25px' }, null, c[0]));
  const rc = box(1100, 190, 500, 300, 'card', { padding: '30px 40px', transformOrigin: 'right top' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 72, 3, 5, rc);
  const half = el('div', null, { position: 'absolute', left: (40 + 3 * 84) + 'px', top: '96px', width: '36px', height: '72px', overflow: 'hidden', fontSize: '72px', lineHeight: '72px', color: '#FFC531', WebkitTextStroke: '3px #141414', opacity: 0 }, rc, '★');
  const score = el('div', null, { position: 'absolute', left: '40px', top: '196px', fontSize: '56px', fontWeight: '900', transformOrigin: 'left center' }, rc, '3.5 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 620, 1400, 290, 'card', { padding: '22px 30px', display: 'flex', alignItems: 'center', gap: '22px' });
  const ph = (s, k) => { const d = el('div', null, { width: '260px', height: '230px', border: '4px solid ' + (k === 'pdf' ? C.red : '#2B579A'), borderRadius: '12px', overflow: 'hidden', flex: 'none' }, fl); el('img', null, { width: '260px', display: 'block' }, d).src = IMG(s); return d; };
  const arr = () => el('div', null, { fontSize: '56px', fontWeight: '900', color: C.orange }, fl, '→');
  const mid = el('div', 'mono', { fontSize: '38px', fontWeight: '900', whiteSpace: 'nowrap', padding: '14px 22px', border: '4px dashed #141414', borderRadius: '16px', color: C.orange }, null, 'pdf2docx');
  const parts = [ph('notice_pdf.jpg', 'pdf'), arr(), fl.appendChild(mid), arr(), ph('notice_edit.jpg', 'docx')];
  const lab = el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap', lineHeight: '1.4' }, fl, 'PDF를<br><span style="color:#FF5A1F">고칠 수 있는</span><br>워드 문서로');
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
// ---- 01 무엇인가: 코팅한 종이(PDF) → 코팅을 벗겨 냄 → 글자·표 칸·그림 자리 → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['pdf2docx', '='], ['*문서 코팅 벗기개*']], [['PDF', '=', '코팅한', '종이'], ['보기 좋지만 *고치기 어려움*']], [['글자·표', '칸·그림', '자리'], ['→', '*워드로* 다시 짬']], [['2019년', '공개', '·', '별'], ['*3,549개*']]]);
  const pd = doc(110, 330, 600, ['notice_pdf.jpg', 'notice_docx.jpg'], '관리비안내문.pdf → .docx');
  const lam = peel(pd);
  const hn = hand('어디서 열어도 같은 모양', 140, 870, 32, -3);
  const K = [['글자', '제목·문단 497자 → 워드 문단'], ['표 칸', '선으로 그린 표 → 워드 표 (줄·칸)'], ['그림 자리', '그림 → 워드 그림 (같은 자리)']];
  const ks = K.map((k, i) => { const b = box(800, 340 + i * 130, 790, 110, 'card', { display: 'flex', alignItems: 'center', gap: '22px', padding: '0 26px' });
    el('div', null, { minWidth: '150px', fontSize: '34px', fontWeight: '900', color: C.orange, whiteSpace: 'nowrap' }, b, k[0]); el('div', null, { fontSize: '27px', fontWeight: '800', whiteSpace: 'nowrap' }, b, k[1]); return b; });
  const lic = ['2019년 공개 · 파이썬', '별 ' + STARS.toLocaleString('en-US'), 'MIT · 무료', '0.5.13 · 2026-05-01'].map((s, i) => chipAt(s, 800 + (i % 2) * 400, 760 + Math.floor(i / 2) * 70, { fontSize: '26px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(pd.b, t, c[0] + .1, 500, 2); hn.render(t, c[1] + 1.0, .7, c[2]);
    const k = eIO(P(t, c[2] + .1, c[2] + 1.6)); lam(k); pd.show(k > .5 ? 1 : 0, eOut(P(t, c[2] + .9, c[2] + 1.6)));
    ks.forEach((b, i) => slideIn(b, t, c[2] + 1.2 + i * .8, 300, out1(t, c[3] + .1)));
    lic.forEach((e, i) => chipIn(e, t, c[3] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'oops' }, { at: c[2] + .3, a: 'point', dir: 'left' }, { at: c[3] + 1.4, a: 'nod' }]);
  };
};
// ---- 02 설치: 파이썬 카드 → pip 타이핑 → 시간 카운트 + 함께 설치 칩 → .bat 위치 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(S.cue), I = RES.install;
  const caps = capsOf(S, [[['*파이썬*', '먼저'], ['설치']], [['*명령*', '한', '줄로'], ['설치']], [['시연', '설치'], ['*' + f1(I.seconds) + '초*']], [['끌어다', '놓는'], ['*.bat* 파일']]]);
  const py = box(110, 330, 760, 160, 'card', { padding: '22px 30px' });
  el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, py, '🐍 파이썬 3 (무료)');
  el('div', null, { fontSize: '23px', fontWeight: '700', color: '#555', marginTop: '10px', whiteSpace: 'nowrap' }, py, 'python.org · 설치 화면에서 Add python.exe to PATH 체크');
  const tm = term(920, 330, 680, 260, { fs: 22 });
  const num = big(920, 610, '0.0초');
  const pk = ['PyMuPDF 2.2', 'python-docx 1.2.0', 'opencv-python-headless', 'numpy · fonttools 등'].map((k, i) => chipAt(k, 920 + (i % 2) * 340, 750 + Math.floor(i / 2) * 60, { fontSize: '23px' }));
  const sz = chipAt(`함께 설치 ${I.extra_packages}개 · 약 ${I.size_mb}MB`, 1250, 650, { fontSize: '26px' });
  const lx = hand('리눅스 시연 · Windows 실행 안 함', 110, 520, 30, -3);
  const fl = box(110, 690, 760, 220, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '900', marginBottom: '8px' }, fl, '📁 codekimmy/daily-github-pick (GitHub 저장소)');
  const fls = ['2026-12-03-pdf2docx / demo / tools_win /', '  ├ PDF워드로.bat  (PDF 끌어다 놓기)', '  └ PDF워드로.py   (예제 파일)'].map(s => el('div', 'mono', { fontSize: '24px', fontWeight: '800', whiteSpace: 'pre', opacity: 0 }, fl, M.esc(s)));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    slideIn(py, t, c[0] + .2, -500);
    const a = popIn(t, c[1] - .1, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[1] + .3, text: 'py -m pip install pdf2docx', dur: 1.2 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed … pdf2docx-0.5.13' }]);
    num.style.opacity = fadeIn(t, c[2] - .1); count(num, t, c[2], I.seconds, 1.6, v => v.toFixed(1) + '초');
    pk.forEach((k, i) => chipIn(k, t, c[2] + 1.8 + i * .8)); chipIn(sz, t, c[2] + 5.0);
    lx.render(t, c[2] + 6.2, .6);
    upIn(fl, t, c[3] - .1); fls.forEach((e, i) => { e.style.opacity = fadeIn(t, c[3] + .5 + i * .8); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.0, a: 'nod' }, { at: c[2] + .2, a: 'point', dir: 'left' }, { at: c[3] + 1.4, a: 'happy' }]);
  };
};
// ---- 03 시연 ①: 안내문 PDF → 명령 → 워드 문서 + 0.54초 → 표·글자·띄어쓰기 숫자 ✓ ----
SCENES.demo1 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['가상', '관리비'], ['*안내문 PDF*']], [['convert', '→'], ['*' + NS_ + '초*']], [['표·글자·띄어쓰기'], ['*모두* 남음']]]);
  const pd = doc(110, 330, 520, 'notice_pdf.jpg', '관리비안내문.pdf');
  const tm = term(680, 330, 920, 230, { fs: 23 });
  const wd = doc(680, 330, 520, 'notice_docx.jpg', '관리비안내문.docx', 'docx');
  const st = stamp(NS_ + '초', 1320, 620, 70);
  const P3 = [[`✓ 표 ${N.table_shapes[0][0]}줄 × ${N.table_shapes[0][1]}칸`, 860], [`✓ 글자 ${N.pdf_chars} → ${N.docx_chars}자`, 860 + 0], [`✓ 띄어쓰기 ${N.pdf_spaces} → ${N.docx_spaces}곳`, 0]];
  const pls = P3.map((p, i) => pill(p[0], true, 1240, 330 + i * 90, 360, 70));
  pls.forEach(p => { p.style.fontSize = '27px'; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(pd.b, t, c[0] + .2, -500, -2);
    const o = out1(t, c[2]);
    upIn(tm.el, t, c[1] - .1, 300, o);
    tm.render(t, [{ at: c[1] + .2, text: 'pdf2docx convert 관리비안내문.pdf 관리비안내문.docx', dur: 1.4 }, { at: c[1] + 1.7, kind: 'out', text: '[INFO] (1/1) Page 1' }, { at: c[1] + 2.0, kind: 'out', text: '[INFO] Terminated in ' + NS_ + 's.' }]);
    st.render(t, c[1] + 2.4, c[2] - .3);
    upIn(wd.b, t, c[2] - .05);
    pls.forEach((p, i) => pillRender(p, t, c[2] + .9 + i * .8, true));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.4 - .35, a: 'stamp' }, { at: c[2] + .9, a: 'point', dir: 'right' }, { at: c[2] + 3.0, a: 'nod' }]);
  };
};
// ---- 04 시연 ②: 워드 표에서 난방비 칸 고치기 (빨간 펜 동그라미 → 바뀐 표) ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(S.cue), W = 1000, H = W * ratio('table_docx');
  const caps = capsOf(S, [[['난방비', '58,700원', '→'], ['*52,700원*']], [['표', '칸', '*4곳*', '글자만'], ['바꿈']], [['표', '모양·색', '그대로'], ['*숫자만* 바뀜']]]);
  const tb = doc(110, 330, W, ['table_docx.jpg', 'table_edit.jpg'], '관리비안내문.docx (표 부분, LibreOffice로 연 모습)', 'docx', { h: H, fs: 22 });
  const ry = 330 + 52 + H * .525, rx = 110 + W * .6;
  const ring = pen(ellipsePath(rx, ry, 120, 30), 6), ring2 = pen(ellipsePath(110 + W * .6, 330 + 52 + H * .935, 130, 28), 6);
  const hn = hand('58,700 → 52,700', 1150, 380, 40, -4);
  const ch = ['난방비 12월', '난방비 증감', '합계 12월', '합계 증감'].map((s, i) => chipAt(s, 1150, 470 + i * 64, { fontSize: '25px' }));
  const pl = pill('✓ 표 모양·머리줄 색 그대로', true, 1150, 760, 450, 70);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(tb.b, t, c[0] + .1, -500, -1);
    ring.set(eOut(P(t, c[0] + 1.2, c[0] + 1.9))); hn.render(t, c[0] + 1.8, .7);
    ch.forEach((e, i) => chipIn(e, t, c[1] + .3 + i * .8));
    tb.show(t > c[2] + .2 ? 1 : 0, eOut(P(t, c[2] + .2, c[2] + .9))); ring2.set(eOut(P(t, c[2] + 1.0, c[2] + 1.6)));
    pillRender(pl, t, c[2] + 1.8, true);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.2, a: 'pen' }, { at: c[1] + .5, a: 'point', dir: 'left' }, { at: c[2] + 1.8, a: 'nod' }]);
  };
};
// ---- 05 시연 ③: 쪽 고르기(0부터 세기 주의) → 암호 PDF(✗ → ✓) → 20쪽 2.05초 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['회의록', '2쪽', '가운데'], ['*2쪽만*']], [['쪽', '번호는'], ['*0부터* 셈']], [['암호', 'PDF는'], ['*--password*']], [['20쪽', '문서'], ['*' + BIG + '초*']]]);
  const pg = [0, 1].map(i => doc(110 + i * 290, 330, 260, 'min_pdf_' + i + '.jpg', (i + 1) + '쪽', 'pdf', { h: 300, fs: 22 }));
  const pick = pen(ellipsePath(110 + 290 + 130, 330 + 176, 150, 190), 6);
  const tm = term(720, 330, 880, 300, { fs: 22 });
  const zero = el('div', null, { position: 'absolute', left: '110px', top: '730px', display: 'flex', gap: '20px' });
  const zs = [['사람이 세는 쪽', '1쪽', '2쪽'], ['pdf2docx 기본', '0', '1']].map(r => { const row = el('div', null, { display: 'flex', flexDirection: 'column', gap: '8px' }, zero);
    r.forEach((s, j) => el('div', 'chip', { position: 'relative', fontSize: '24px', background: j ? '#fff' : C.ink, color: j ? C.ink : '#fff' }, row, s)); return row; });
  const lk = box(720, 660, 420, 250, 'card', { padding: '22px 26px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap' }, lk, '🔒 암호 PDF (암호 1234)');
  const p1 = pill('✗ 암호 없이 → 오류', false, 22, 80, 370, 60, lk), p2 = pill(`✓ --password=1234 → ${PW}초`, true, 22, 156, 370, 60, lk);
  [p1, p2].forEach(p => { p.style.fontSize = '24px'; lk.appendChild(p); });
  const bg = big(1190, 700, '0.00초', 92);
  const st = stamp('20쪽', 1440, 640, 54, 8);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    pg.forEach((d, i) => dropIn(d.b, t, c[0] + .1 + i * .8, -500, i ? 2 : -2));
    pick.set(eOut(P(t, c[0] + 1.8, c[0] + 2.5)));
    upIn(tm.el, t, c[0] + .4);
    tm.render(t, [{ at: c[0] + 1.0, text: 'pdf2docx convert 회의록.pdf 2쪽만.docx --pages=1', dur: 1.4 }, { at: c[1] + .5, text: '… --pages=2 --zero_based_index=False', dur: 1.2 }, { at: c[2] + .3, text: 'pdf2docx convert 암호.pdf 결과.docx', dur: 1.0 }, { at: c[2] + 1.5, kind: 'out', text: '[ERROR] Require password for 암호.pdf.' }]);
    zs.forEach((r, i) => { r.style.opacity = fadeIn(t, c[1] + .3 + i * .8); });
    upIn(lk, t, c[2] - .05); pillRender(p1, t, c[2] + 1.5, false); pillRender(p2, t, c[2] + 2.5, true);
    bg.style.opacity = fadeIn(t, c[3] - .05); count(bg, t, c[3] + .1, RES.big_s, 1.6, v => v.toFixed(2) + '초'); st.render(t, c[3] + 1.9);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .4, a: 'look' }, { at: c[2] + 1.5, a: 'oops' }, { at: c[2] + 2.5, a: 'nod' }]);
  };
};
// ---- 06 시연 ④: 스캔본 → 워드 문서는 나오지만 글자 0자 (그림 1장) → OCR 먼저 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['스캔한', 'PDF'], ['*그림만* 있음']], [['결과:', '글자'], ['*0자* · 그림 1장']], [['스캔본은', '사진'], ['→', '*글자 인식* 먼저']]]);
  const pd = doc(110, 330, 540, 'scan_pdf.jpg', '스캔본.pdf (그림만 든 PDF)');
  const wd = doc(720, 330, 540, 'scan_pdf.jpg', '스캔본.docx', 'docx');
  const cover = el('div', null, { position: 'absolute', left: '0', right: '0', top: '52px', bottom: '0', background: 'rgba(20,20,20,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }, wd.b);
  const zero = el('div', null, { fontSize: '120px', fontWeight: '900', color: C.red, background: '#fff', border: '6px solid #141414', borderRadius: '24px', padding: '0 40px', whiteSpace: 'nowrap' }, cover, '글자 0자');
  const pl = pill('✗ 쪽 전체 = 그림 1장', false, 720, 860, 540, 64);
  const hn = hand('OCR(글자 인식) 먼저', 1290, 450, 34, -6);
  const ch = chipAt('예: OCRmyPDF (Day 20 소개)', 1290, 540, { fontSize: '24px' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(pd.b, t, c[0] + .1, -500, -2);
    upIn(wd.b, t, c[1] - .05); zero.style.transform = `scale(${popIn(t, c[1] + .9)})`; zero.style.opacity = t > c[1] + .9 ? 1 : 0; pillRender(pl, t, c[1] + 1.8, false);
    hn.render(t, c[2] + .4, .8); chipIn(ch, t, c[2] + 1.4);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .9, a: 'oops' }, { at: c[2] + .6, a: 'point', dir: 'left' }]);
  };
};
// ---- 07 시연 ⑤: 띄어쓰기 79 → 25 (제목이 붙음) → 두 칸 배치 회의록 2쪽 → 3쪽 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2].map(S.cue), w = 900, h = w * ratio('fs_pdf');
  const caps = capsOf(S, [[['같은', '안내문,'], ['*다른 글꼴* 방식']], [['띄어쓰기'], ['*' + FS.pdf_spaces + ' → ' + FS.docx_spaces + '곳*']], [['두', '칸', '배치'], ['*2쪽 → 3쪽*']]]);
  const a = doc(110, 330, w, 'fs_pdf.jpg', '글꼴조각본.pdf', 'pdf', { h, fs: 22 }), b = doc(110, 330 + h + 70, w, 'fs_docx.jpg', '글꼴조각본.docx', 'docx', { h, fs: 22 });
  const ring = pen(ellipsePath(110 + 330, 330 + h + 70 + 52 + 48, 320, 44), 6);
  const sp = big(1080, 400, '79곳', 110);
  const pl = pill('✗ "관리비안내문"처럼 붙음', false, 1060, 580, 540, 66);
  const pg = [['min_pdf_0', 'pdf'], ['min_pdf_1', 'pdf'], ['min_docx_0', 'docx'], ['min_docx_1', 'docx'], ['min_docx_2', 'docx']].map((k, i) => doc(110 + i * 300 + (i > 1 ? 60 : 0), 380, 250, k[0] + '.jpg', (i > 1 ? i - 1 : i + 1) + '쪽', k[1], { h: 330, fs: 20 }));
  const lb = [chipAt('원본 PDF 2쪽', 110, 790, { fontSize: '26px' }), chipAt('워드 문서 3쪽 (LibreOffice로 연 모습)', 770, 790, { fontSize: '26px' })];
  const ring2 = pen(ellipsePath(770 + 300 + 125, 380 + 190, 150, 210), 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const o = out1(t, c[2]);
    dropIn(a.b, t, c[0] + .1, -500, -1, o); upIn(b.b, t, c[0] + 1.0, 300, o);
    sp.style.opacity = fadeIn(t, c[1] - .05) * o; count(sp, t, c[1] + .2, FS.docx_spaces, 1.8, v => Math.round(v) + '곳', FS.pdf_spaces);
    ring.set(eOut(P(t, c[1] + 1.4, c[1] + 2.1))); ring.el.style.opacity = Math.min(+ring.el.style.opacity, o); pillRender(pl, t, c[1] + 2.3, false); pl.style.opacity = Math.min(+pl.style.opacity || 0, o);
    pg.forEach((d, i) => upIn(d.b, t, c[2] + .1 + (i < 2 ? 0 : .9 + (i - 2) * .3), 300));
    lb.forEach((e, i) => chipIn(e, t, c[2] + .6 + i * 1.2)); ring2.set(eOut(P(t, c[2] + 2.6, c[2] + 3.3)));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.4, a: 'oops' }, { at: c[2] + 2.6, a: 'pen' }, { at: c[2] + 4.6, a: 'look' }]);
  };
};
// ---- 08 옵션: 명령 창에 옵션 줄이 하나씩 + 설명 칩 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['자주', '쓰는', '*옵션*']], [['결과', '이름', '생략'], ['→', '*같은 이름*.docx']], [['*--pages*', '·', '--start'], ['·', '--end']], [['*--password*', '·'], ['예제 파일은 *여러 개*']]]);
  const tm = term(110, 340, 1480, 330, { fs: 27 });
  const K = [['이름 생략', '회의록.pdf 옆에 회의록.docx (같은 이름이 있으면 덮어씀)'], ['쪽 고르기', '--pages=1,3 · --start=0 --end=2 (0부터 셈)'], ['암호 · 여러 개', '--password=암호 · 예제 파일: py PDF워드로.py 가.pdf 나.pdf 폴더']];
  const ch = K.map((k, i) => chipAt(`<b>${k[0]}</b> · ${M.esc(k[1])}`, 110, 700 + i * 70, { fontSize: '26px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tm.el, t, c[0] + .1);
    tm.render(t, [{ at: c[1] + .2, text: 'pdf2docx convert 회의록.pdf', dur: 1.0 }, { at: c[2] + .2, text: 'pdf2docx convert 회의록.pdf 앞쪽.docx --start=0 --end=1', dur: 1.4 }, { at: c[3] + .2, text: 'pdf2docx convert 잠긴문서.pdf 결과.docx --password=1234', dur: 1.4 }, { at: c[3] + 2.0, text: 'py PDF워드로.py 서류폴더', dur: .8 }]);
    ch.forEach((k, i) => chipIn(k, t, c[i + 1] + 1.6));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.6, a: 'point', dir: 'left' }, { at: c[3] + 2.6, a: 'nod' }]);
  };
};
// ---- 09 쓸 곳: 타일 카드 3장 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['①', '서식', 'PDF'], ['→', '*빈칸 채우기*']], [['②', '옛', '안내문'], ['*날짜·숫자*만 고침']], [['③', 'PDF', '속', '표'], ['→', '*워드 표*']]]);
  const U = [['file', '서식 PDF → 워드', 'min_pdf_1.jpg', '신청서 · 동의서 · 학교 양식'], ['check', '옛 안내문 다시 쓰기', 'notice_edit.jpg', '원본 파일을 잃어버렸을 때'], ['image', 'PDF 속 표 꺼내기', 'table_docx.jpg', '가계부 · 회비 정산 · 견적']];
  const cards = U.map((u, i) => { const b = box(110 + i * 500, 340, 460, 560, 'card', { padding: '26px' });
    const hd = el('div', null, { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }, b, iconTile(u[0], 72)); el('div', null, { fontSize: '31px', fontWeight: '900', whiteSpace: 'nowrap' }, hd, u[1]);
    const fr = el('div', null, { height: '250px', border: '3px solid #141414', borderRadius: '14px', overflow: 'hidden', background: '#fff', marginBottom: '22px' }, b);
    el('img', null, { width: '100%', display: 'block' }, fr).src = IMG(u[2]);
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
  const caps = capsOf(S, [[['아쉬운', '점도'], ['*짚어*', '보겠습니다']], [['①', '스캔본은'], ['글자 *0자*']], [['②', '띄어쓰기·칸', '배치'], ['*흐트러짐*']], [['③', '명령어', '도구'], ['쪽 번호 *0부터*']], [['④', '회사', '일엔'], ['*라이선스* 확인']]]);
  const K = [['스캔본은 글자 0자 · OCR 먼저', '글자 정보가 없는 PDF는 쪽 전체가 그림 1장으로 들어감'], [`PDF에 따라 띄어쓰기 사라짐 · 두 칸 배치 흐트러짐`, `글꼴 조각본 띄어쓰기 ${FS.pdf_spaces} → ${FS.docx_spaces}곳 · 두 칸 회의록 2쪽 → 3쪽 (LibreOffice로 연 모습)`],
    ['명령어 도구 · 쪽 번호는 0부터', '화면 대신 .bat 끌어다 놓기 (이 채널 예제) · --zero_based_index=False 로 1부터'], ['회사 일에 쓰기 전 라이선스 확인', 'pdf2docx는 MIT, 함께 설치되는 PyMuPDF는 AGPL-3.0 또는 유료 상용 라이선스']];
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
// ---- 정리: 체크리스트 3줄 + 고친 안내문 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['pdf2docx', '='], ['*문서 코팅 벗기개*']], [['안내문', '*' + NS_ + '초*'], ['표', '그대로']], [['스캔본·띄어쓰기'], ['*꼭 확인*']]]);
  const L = ['pdf2docx = PDF를 고칠 수 있는 워드 문서로', `안내문 1쪽 ${NS_}초 · 표 10줄 × 4칸 그대로`, '스캔본은 안 됨 · 띄어쓰기·칸 배치는 꼭 확인'];
  const cd = box(110, 340, 1050, 540, 'card', { padding: '40px 44px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '26px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '72px', height: '72px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '54px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: '32px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b }; });
  const ph = doc(1200, 400, 400, 'notice_edit.jpg', '고친 안내문.docx', 'docx', { fs: 20 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .2, 400); upIn(ph.b, t, c[2] + .2);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? '✓' : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'pdf2docx · 문서 코팅 벗기개', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['숫자', '하나', '때문에'], ['*처음부터*?']] : [['PDF', '숫자', '하나', '때문에'], ['*처음부터* 다시?']]);
  const pd = doc(L.x, S.V ? 520 : 330, S.V ? 940 : 620, 'notice_pdf.jpg', '관리비안내문.pdf');
  const lam = peel(pd);
  const hn = hand('58,700원 → ?', S.V ? 520 : 800, S.V ? 1420 : 520, 44, -5);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    dropIn(pd.b, t, c0 + .1, -500, -2); lam(0); hn.render(t, c0 + 1.8, .7);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 1.2, a: 'look' }, { at: c0 + 3.4, a: 'oops' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['*pdf2docx*'], ['PDF → 워드']] : [['*pdf2docx*', '='], ['PDF', '→', '워드', '문서']]), caption(c1 - .1, null, S.V ? [['명령', '한', '줄'], ['*' + NS_ + '초*']] : [['명령', '한', '줄', '→'], ['*' + NS_ + '초*', '표', '그대로']])];
  const pd = doc(L.x, S.V ? 520 : 330, S.V ? 940 : 620, ['notice_pdf.jpg', 'notice_docx.jpg'], '관리비안내문.pdf → .docx');
  const lam = peel(pd);
  const tm = term(S.V ? 70 : 780, S.V ? 1430 : 330, S.V ? 940 : 820, S.V ? 140 : 200, { fs: S.V ? 22 : 24 });
  const st = stamp(NS_ + '초', S.V ? 680 : 1200, S.V ? 1200 : 640, 70);
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(pd.b, t, c0 + .1, -500, -2);
    const k = eIO(P(t, c1 + .6, c1 + 1.8)); lam(k); pd.show(k > .5 ? 1 : 0, eOut(P(t, c1 + 1.2, c1 + 1.8)));
    upIn(tm.el, t, c0 + 1.6); tm.render(t, [{ at: c0 + 2.0, text: 'pdf2docx convert 안내문.pdf', dur: 1.0 }, { at: c1 + .4, kind: 'out', text: '[INFO] Terminated in ' + NS_ + 's.' }]);
    st.render(t, c1 + 2.0);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.0, a: 'point', dir: 'left' }, { at: c1 + 2.0 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S), W = S.V ? 940 : 1000, H = W * ratio('table_docx');
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['난방비', '칸만'], ['*52,700원*']] : [['난방비', '칸만', '고침'], ['→', '*52,700원*']]), caption(c1 - .1, null, S.V ? [['암호', 'PDF도'], ['*' + PW + '초*']] : [['암호', 'PDF도'], ['*--password*', PW + '초']])];
  const tb = doc(L.x, S.V ? 520 : 330, W, ['table_docx.jpg', 'table_edit.jpg'], '관리비안내문.docx (표)', 'docx', { h: H, fs: 22 });
  const ring = pen(ellipsePath(L.x + W * .6, (S.V ? 520 : 330) + 52 + H * .525, 110, 28), 6);
  const lk = box(S.V ? 70 : 1150, S.V ? 1120 : 330, S.V ? 940 : 450, S.V ? 220 : 260, 'card', { padding: '22px 26px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap' }, lk, '🔒 암호 PDF');
  const p1 = pill('✗ 암호 없이 → 오류', false, 22, 70, S.V ? 880 : 400, 58, lk), p2 = pill(`✓ 암호 넣고 → ${PW}초`, true, 22, 140, S.V ? 880 : 400, 58, lk);
  [p1, p2].forEach(p => { p.style.fontSize = '25px'; lk.appendChild(p); });
  const nb = NBX(S);
  return t => {
    caps.forEach(k => k.render(t));
    upIn(tb.b, t, c0 + .1, 300, S.V ? 1 : out1(t, c1));
    ring.set(eOut(P(t, c0 + .8, c0 + 1.4))); ring.el.style.opacity = Math.min(+ring.el.style.opacity, S.V ? 1 : out1(t, c1)); tb.show(t > c0 + 1.8 ? 1 : 0, eOut(P(t, c0 + 1.8, c0 + 2.4)));
    upIn(lk, t, c1 + .05); pillRender(p1, t, c1 + .8, false); pillRender(p2, t, c1 + 1.8, true);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + .8, a: 'pen' }, { at: c1 + .8, a: 'oops' }, { at: c1 + 1.8, a: 'nod' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S), w = S.V ? 940 : 720;
  const cap = caption(c0 - .1, null, S.V ? [['스캔본은', '*0자*'], ['띄어쓰기도', '확인']] : [['스캔본은', '글자', '*0자*'], ['띄어쓰기도', '*꼭 확인*']]);
  const sc = doc(L.x, S.V ? 520 : 330, S.V ? 940 : 720, 'scan_pdf.jpg', '스캔본.docx', 'docx', { h: S.V ? 420 : 380, fs: 22 });
  const zero = el('div', null, { position: 'absolute', left: '50%', top: '55%', transform: 'translate(-50%,-50%)', fontSize: '90px', fontWeight: '900', color: C.red, background: '#fff', border: '6px solid #141414', borderRadius: '20px', padding: '0 30px', whiteSpace: 'nowrap', opacity: 0 }, sc.b, '글자 0자');
  const fy = S.V ? 1020 : 330, fx = S.V ? 70 : 870, fw = S.V ? 940 : 720, fh = fw * ratio('fs_docx');
  const fs = doc(fx, fy, fw, 'fs_docx.jpg', '글꼴조각본.docx', 'docx', { h: fh, fs: 22 });
  const pl = pill(`✗ 띄어쓰기 ${FS.pdf_spaces} → ${FS.docx_spaces}곳`, false, fx, fy + fh + 52 + 24, fw, 62);
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(sc.b, t, c0 + .1); zero.style.opacity = t > c0 + .9 ? 1 : 0; zero.style.transform = `translate(-50%,-50%) scale(${popIn(t, c0 + .9)})`;
    upIn(fs.b, t, c0 + 2.0); pillRender(pl, t, c0 + 2.9, false);
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + .9, a: 'oops' }, { at: c0 + 2.9, a: 'look' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['명령', '한', '줄', '설치'], ['별점', '*★3.5*']] : [['명령', '한', '줄로', '설치'], ['일반인', '쓸모', '*★3.5*']]);
  const tm = term(L.x, S.V ? 560 : 340, S.V ? L.w : 1000, 200, { fs: S.V ? 25 : 28 });
  const rc = box(L.x, S.V ? 820 : 600, S.V ? L.w : 700, 260, 'card', { padding: '30px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 96, 76, 3, 5, rc);
  const half = el('div', null, { position: 'absolute', left: (40 + 3 * 88) + 'px', top: '96px', width: '38px', height: '76px', overflow: 'hidden', fontSize: '76px', lineHeight: '76px', color: '#FFC531', opacity: 0 }, rc, '★');
  const nb = NBX(S);
  return t => {
    cap.render(t);
    upIn(tm.el, t, c0 + .1); tm.render(t, [{ at: c0 + .5, text: 'py -m pip install pdf2docx', dur: 1.2 }, { at: c0 + 2.0, kind: 'out', text: 'Successfully installed pdf2docx-0.5.13' }]);
    upIn(rc, t, c0 + 1.2); sr.render(t, c0 + 1.8); half.style.opacity = t > c0 + 3.0 ? 1 : 0; half.style.transform = `scale(${popIn(t, c0 + 3.0, .4)})`;
    nb.render(t, [{ at: c0 + .4, a: 'enter' }, { at: c0 + 2.0, a: 'nod' }, { at: c0 + 3.6, a: 'happy' }]);
  };
};
