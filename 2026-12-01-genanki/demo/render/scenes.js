// genanki (2026-12-01 픽, 2026-12-01 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)만 씀. 단어장·한국사 문장·과일 그림·알림 소리는 시연용으로 직접 만든 가상 자료(demo/mksample.py)
// CARD = Anki 공식 파이썬 라이브러리(anki 26.09.4)로 .apkg 를 불러와 그린 카드 앞·뒤 글자 (mkdata.py) → 영상 속 카드 글자는 이 값 그대로
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '단어 카드 인쇄소' — 단어 목록(원고)을 넣으면 Anki가 읽는 카드 묶음 파일(.apkg)로 찍어 줌
// 이 편에서 새로 만든 연출: 표 줄이 차오르는 CSV 카드(sheet), 앞→뒤로 뒤집히는 암기 카드(flash), 카드가 쌓이며 개수가 오르는 카드 더미(stack)
const { C, P, eOut, eIO, lerp, popIn, shake, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-12-01 클라우드 시연 결과(운영자 직접 검증 아님) · 단어장·문장·그림은 시연용 가상 자료',
  'Anki 화면 프로그램으로 연 결과가 아님(공식 파이썬 라이브러리로 불러와 확인) · 만든 카드는 Anki에서 내용을 꼭 확인'];
const STARS = 2832;                                   // GitHub 별 (2026-12-01 검색 API 확인)
const f2 = v => Number(v).toFixed(2), f1 = v => Number(v).toFixed(1);
const V40 = f2(RES.vocab.sec), BIG = f2(RES.big.sec), BIGI = f2(RES.big.imp_sec);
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

// CSV 카드: 위 초록 띠(파일 이름) + 칸 머리줄 + 줄이 하나씩(잔물결) 차오름. rows: [[앞, 뒤, 예문], …], mark: {줄번호: 'edit'|'new'}
function sheet(x, y, w, name, rows, o = {}) {
  const fs = o.fs || 26, rh = fs + 22, cols = o.cols || [.3, .3, .4], head = o.head || ['앞면', '뒷면', '예문'];
  const b = box(x, y, w, 70 + rh * (rows.length + 1) + (o.more ? rh : 0) + 14, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  el('div', null, { background: '#1D6F42', color: '#fff', fontWeight: '900', fontSize: '26px', padding: '12px 20px', whiteSpace: 'nowrap' }, b,
    `<span style="background:#fff;color:#1D6F42;border-radius:8px;padding:0 10px;margin-right:12px">CSV</span>${M.esc(name)}`);
  const line = (cells, css) => { const r = el('div', null, Object.assign({ display: 'flex', height: rh + 'px', alignItems: 'center', borderBottom: '2px solid #e3e3e3', fontSize: fs + 'px', fontWeight: '700' }, css), b);
    cells.forEach((c, i) => el('div', null, { width: (cols[i] * 100) + '%', padding: '0 14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', borderRight: i < cells.length - 1 ? '2px solid #e3e3e3' : 'none' }, r, M.esc(c))); return r; };
  line(head, { background: '#F1F5F1', fontWeight: '900' });
  const R = rows.map((r, i) => line(r, o.mark && o.mark[i] ? { background: o.mark[i] === 'new' ? '#D6F5E2' : '#FFE9D6', color: o.mark[i] === 'new' ? '#0E7A3E' : '#B8470E' } : {}));
  const more = o.more ? line([o.more, '', ''], { color: '#888', fontWeight: '800', borderBottom: 'none' }) : null;
  return { b, R, render(t, t0, gap = .12) { R.forEach((r, i) => { r.style.opacity = fadeIn(t, t0 + i * gap, .3); }); if (more) more.style.opacity = fadeIn(t, t0 + R.length * gap, .3); } };
}
// 암기 카드: 위 띠(앞면/뒷면) + 큰 글자. tFlip 에 가로로 접혔다 펴지며 뒷면으로 바뀜
function flash(x, y, w, h, front, back, o = {}) {
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  const bar = el('div', null, { background: C.ink, color: '#fff', fontWeight: '900', fontSize: '24px', padding: '10px 20px', whiteSpace: 'nowrap' }, b, '');
  const body = el('div', null, { position: 'absolute', left: '0', right: '0', top: '50px', bottom: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px', wordBreak: 'keep-all' }, b);
  const setTo = side => { bar.innerHTML = side ? (o.backTag || '뒷면 · 정답') : (o.frontTag || '앞면 · 질문'); body.innerHTML = side ? back : front; bar.style.background = side ? C.green : C.ink; };
  let cur = -1;
  return { b, render(t, tIn, tFlip = 1e9, dy = 400) {
    const a = popIn(t, tIn, .5), f = P(t, tFlip, tFlip + .5), side = f >= .5 ? 1 : 0;
    if (side !== cur) { setTo(side); cur = side; }
    const sx = Math.abs(Math.cos(f * Math.PI)); b.style.transform = `translateY(${(1 - a) * dy}px) scaleX(${Math.max(.02, sx)})`; b.style.opacity = a > 0 ? 1 : 0; } };
}
// 카드 더미: 작은 카드가 쌓이며 개수 카운트 (n = 실제 카드 수, 그림은 최대 16장)
function stack(x, y, n, label, o = {}) {
  const g = el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', width: '360px', height: '330px' }, o.par || null);
  const K = Math.min(16, n), cs = [];
  for (let i = 0; i < K; i++) cs.push(el('div', 'card', { left: (i * 7) + 'px', top: (150 - i * 9) + 'px', width: '230px', height: '150px', borderRadius: '16px', boxShadow: '4px 4px 0 #141414', background: i % 2 ? '#fff' : '#FFF5DC', opacity: 0 }, g));
  const num = el('div', null, { position: 'absolute', left: '0', top: '-74px', fontSize: '64px', fontWeight: '900', color: C.orange, textShadow: '4px 4px 0 #141414', whiteSpace: 'nowrap' }, g, '0' + label);
  return { g, render(t, t0, d = 1.6) { cs.forEach((c, i) => { const a = popIn(t, t0 + i / K * d, .3); c.style.opacity = a > 0 ? 1 : 0; c.style.transform = `translateY(${(1 - a) * -80}px)`; });
    num.style.opacity = fadeIn(t, t0, .3); count(num, t, t0, n, d, v => Math.round(v).toLocaleString('en-US') + label); } };
}
// .apkg 파일 카드
function apkg(x, y, name, sub, o = {}) {
  const b = box(x, y, o.w || 430, 130, 'card', { display: 'flex', alignItems: 'center', gap: '20px', padding: '0 26px', background: '#FFF5DC' }, o.par);
  el('div', null, { minWidth: '76px', height: '92px', borderRadius: '12px', background: C.orange, color: '#fff', fontWeight: '900', fontSize: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #141414' }, b, 'apkg');
  const tx = el('div', null, {}, b); el('div', null, { fontSize: '30px', fontWeight: '900', whiteSpace: 'nowrap' }, tx, M.esc(name)); const s2 = el('div', null, { fontSize: '24px', fontWeight: '700', color: '#666', whiteSpace: 'nowrap' }, tx, M.esc(sub));
  return { b, s2 };
}
const W8 = WORDS.slice(0, 8);
const VQ = `<div style="font-size:84px;font-weight:900">${CARD.vocab[0].q}</div>`;
const VA = `<div style="font-size:40px;font-weight:800;color:#999">apple</div><div style="font-size:84px;font-weight:900">사과</div><div style="font-size:28px;color:#666;font-weight:700">I eat an apple every morning.</div>`;
const RQ = `<div style="font-size:84px;font-weight:900">사과</div>`, RA = `<div style="font-size:40px;font-weight:800;color:#999">사과</div><div style="font-size:84px;font-weight:900">apple</div>`;
const clz = s => M.esc(s).replace(/\[\.\.\.\]/g, `<span style="color:${C.orange};font-weight:900">[...]</span>`);
const CQ = `<div style="font-size:44px;font-weight:900;line-height:1.4">${clz(CARD.cloze[0].q)}</div>`;
const CA = `<div style="font-size:44px;font-weight:900;line-height:1.4"><span style="color:#2563EB">세종대왕</span>${M.esc(CARD.cloze[0].a.replace('세종대왕', ''))}</div>`;
const clzLine = s => M.esc(s).replace(/\{\{c(\d)::([^}]+)\}\}/g, `<span style="color:${C.orange};font-weight:900">{{c$1::$2}}</span>`);

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 단어장 CSV → 명령 한 줄 → 카드 80장 쌓임 + 걸린 시간 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['영어', '단어', '*40개*']]), caption(c1 - .1, c2 - .3, [['*명령*', '한', '줄', '→']]), caption(c2 - .06, null, [['Anki', '카드', '*80장*'], [V40 + '초']])];
  const sh = sheet(110, 320, 760, '영어단어장.csv · 40줄', W8, { more: '… 32줄 더' });
  const tm = term(930, 320, 680, 180, { fs: 25 });
  const sk = stack(960, 560, RES.vocab.cards, '장');
  const fl = flash(1250, 560, 340, 260, `<div style="font-size:64px;font-weight:900">apple</div>`, `<div style="font-size:64px;font-weight:900">사과</div>`);
  const st = stamp(V40 + '초', 1300, 860, 56);
  const nb = NB();
  return t => {
    caps.forEach(c => c.render(t));
    dropIn(sh.b, t, c0 - .1, -500, -2); sh.render(t, c0 + .3);
    const a = popIn(t, c1 - .2, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c1 + .1, text: 'py 단어장만들기.py 영어단어장.csv', dur: 1.4 }, { at: c2 - .2, kind: 'out', text: '완료: 영어단어장.apkg (카드 80장)' }]);
    sk.render(t, c2 + .1); fl.render(t, c2 + 1.0, c2 + 2.6, 300);
    st.render(t, c2 + 3.2);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + .4, a: 'point', dir: 'left' }, { at: c2 + 3.2 - .35, a: 'stamp' }, { at: c2 + 4.6, a: 'happy' }]);
  };
};
// ---- 타이틀: 'genanki.' + 별 2,832 → 별점 3/5 → CSV → genanki → .apkg → Anki + '무료' 도장 ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.12.01');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '190px', fontWeight: '900', letterSpacing: '-7px', lineHeight: '1', transformOrigin: 'left top', whiteSpace: 'nowrap' }, null, 'genanki<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/kerrickstaley/genanki', 110, 'mono'], ['★ 0', 830, ''], ['MIT · 무료', 1020, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '540px', fontSize: '25px' }, null, c[0]));
  const rc = box(1080, 190, 520, 330, 'card', { padding: '34px 40px', transformOrigin: 'right top' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 100, 76, 3, 5, rc);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '210px', fontSize: '60px', fontWeight: '900', transformOrigin: 'left center' }, rc, '3 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 640, 1300, 250, 'card', { padding: '24px 36px', display: 'flex', alignItems: 'center', gap: '22px' });
  const step = (s, col, mono) => el('div', mono ? 'mono' : null, { fontSize: '36px', fontWeight: '900', whiteSpace: 'nowrap', padding: '14px 22px', border: `4px ${mono ? 'dashed' : 'solid'} #141414`, borderRadius: '16px', background: col, color: mono ? C.orange : C.ink }, fl, s);
  const arr = () => el('div', null, { fontSize: '56px', fontWeight: '900', color: C.orange }, fl, '→');
  const parts = [step('단어장 CSV', '#E3F3E8'), arr(), step('genanki', '#fff', true), arr(), step('.apkg', '#FFF5DC'), arr(), step('Anki에서 공부', '#fff')];
  const free = stamp('무료', 1440, 700, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); const top = eIO(P(t, c2 - .3, c2 + .3));
    tf(tag, 0, -top * 60, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, -top * 60 + (1 - wi) * 80, 1 - top * .35, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => { const a = popIn(t, c0 + 1.4 + i * .8); tf(c, 0, (1 - a) * 40 - top * 40, a, 0, Math.min(1, a * 2) * (1 - top)); });
    count(chips[1], t, c0 + 2.2, STARS, 1.6, v => '★ ' + Math.round(v).toLocaleString('en-US'));
    const ri = popIn(t, c1 - .1, .55), rmv = eIO(P(t, c2 - .3, c2 + .3)); tf(rc, 0, (1 - ri) * 300 - rmv * 60, 1 - rmv * .45, 0, ri > 0 ? 1 : 0);
    sr.render(t, c1 + .5); score.style.transform = `scale(${popIn(t, c1 + 1.9)})`;
    const li = popIn(t, c2 + .2, .55); tf(fl, 0, (1 - li) * 500, 1, 0, li > 0 ? 1 : 0);
    parts.forEach((e, i) => { e.style.opacity = fadeIn(t, c2 + .6 + Math.ceil(i / 2) * .8); });
    free.render(t, c2 + 4.2);
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + 1.9, a: 'nod' }, { at: c2 + 4.2 - .35, a: 'stamp' }]);
  };
};
// ---- 01 무엇인가: 원고 → 인쇄소 → 카드 묶음 / Anki 반복 / .apkg 열기 / 예제 파일 / 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['genanki', '='], ['*단어 카드 인쇄소*']], [['Anki', '='], ['*무료 암기 카드*']], [['.apkg', '→'], ['*Anki에서 열기*']], [['명령어', '없음'], ['→', '*예제 파일*']], [['2017년', '공개', '·', '별'], ['*2,832개*']]]);
  const sh = sheet(110, 330, 500, '단어 목록 (원고)', W8.slice(0, 4).map(r => r.slice(0, 2)), { cols: [.5, .5], head: ['앞면', '뒷면'], fs: 24 });
  const press = box(660, 380, 330, 200, 'card', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: C.ink, color: '#fff' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#bbb' }, press, '인쇄소'); el('div', 'mono', { fontSize: '44px', fontWeight: '900', color: C.yellow }, press, 'genanki');
  const ar = [pen(arrowPath(615, 470, 655, 470, 0), 6), pen(arrowPath(995, 470, 1040, 470, 0), 6)];
  const pk = apkg(1050, 405, '영어단어장.apkg', '카드 묶음 파일');
  const rep = box(110, 640, 700, 260, 'card', { padding: '24px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, rep, 'Anki — 무료 암기 카드 프로그램');
  const loop = el('div', null, { position: 'absolute', left: '30px', top: '86px', display: 'flex', gap: '16px', alignItems: 'center' }, rep);
  ['외움', '→', '잊을 때쯤', '→', '다시 보여 줌'].forEach(s => el('div', s === '→' ? null : 'chip', s === '→' ? { fontSize: '40px', fontWeight: '900', color: C.orange } : { position: 'static', fontSize: '26px' }, loop, s));
  const os = el('div', null, { position: 'absolute', left: '30px', top: '180px', fontSize: '24px', fontWeight: '700', color: '#666' }, rep, 'PC(Windows·Mac·리눅스) · AnkiDroid 무료 · iPhone 앱 유료');
  const open = pill('✓ .apkg 파일 → Anki에서 열기 (두 번 누르기 · 가져오기)', true, 860, 640, 740, 70);
  const ex = chipAt('genanki 자체는 명령어 없음 → 예제 파일 단어장만들기.py', 860, 740, { fontSize: '25px', background: '#FFE9D6' });
  const hn = hand('예제 파일 필요', 1180, 600, 34, -4);
  const lic = ['2017년 공개 · 파이썬', '별 ' + STARS.toLocaleString('en-US'), 'MIT · 무료', '0.13.1 · 2023-11-12'].map((s, i) => chipAt(s, 860 + (i % 2) * 380, 820 + Math.floor(i / 2) * 64, { fontSize: '25px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sh.b, t, c[0] - .05, 500, 2); sh.render(t, c[0] + .3, .15);
    ar[0].set(eOut(P(t, c[0] + 1.2, c[0] + 1.6))); upIn(press, t, c[0] + 1.5); ar[1].set(eOut(P(t, c[0] + 2.4, c[0] + 2.8))); slideIn(pk.b, t, c[0] + 2.8, 300);
    upIn(rep, t, c[1] - .05); [...loop.children].forEach((e, i) => { e.style.opacity = fadeIn(t, c[1] + .4 + i * .4); }); os.style.opacity = fadeIn(t, c[1] + 2.6);
    pillRender(open, t, c[2] + .3, true);
    chipIn(ex, t, c[3] + .2); hn.render(t, c[3] + 1.4, .6, c[4] - .3);
    lic.forEach((k, i) => chipIn(k, t, c[4] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[2] + .4, a: 'nod' }, { at: c[3] + 1.4, a: 'pen' }]);
  };
};
// ---- 02 설치: 파이썬·Anki 카드 → pip 타이핑 → 시간 카운트 + 함께 설치되는 칩 → 예제 파일 위치 ----
SCENES.install = S => {
  const c = [0, 1, 2, 3].map(S.cue), I = RES.install;
  const caps = capsOf(S, [[['*파이썬*', '+', '*Anki*'], ['먼저', '설치']], [['*명령*', '한', '줄로'], ['설치']], [['시연', '설치'], ['*' + f1(I.sec) + '초*']], [['예제', '파일은'], ['*GitHub 저장소*']]]);
  const K = [['🐍 파이썬 3', 'python.org · 설치 화면에서 Add python.exe to PATH 체크', '#fff'], ['🗂 Anki (무료)', 'apps.ankiweb.net 에서 Windows 설치 파일', '#FFF5DC']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 180, 760, 160, 'card', { padding: '22px 30px', background: k[2] });
    el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, b, k[0]); el('div', null, { fontSize: '23px', fontWeight: '700', color: '#555', marginTop: '10px', whiteSpace: 'nowrap' }, b, k[1]); return b; });
  const tm = term(920, 330, 680, 260, { fs: 25 });
  const num = big(920, 610, '0.0초');
  const pk = I.names.map((k, i) => chipAt(k, 920 + (i % 2) * 300, 760 + Math.floor(i / 2) * 64, { fontSize: '24px' }));
  const sz = chipAt(`함께 설치 ${I.extra_pkgs}개 · 약 ${I.mb}MB`, 1210, 640, { fontSize: '26px' });
  const fl = box(110, 700, 760, 210, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '900', marginBottom: '8px' }, fl, '📁 codekimmy/daily-github-pick (GitHub 저장소)');
  const fls = ['2026-12-01-genanki / demo / tools_win /', '  ├ 단어장만들기.py   (예제 파일)', '  └ 단어장만들기.bat  (끌어다 놓기)'].map(s => el('div', 'mono', { fontSize: '24px', fontWeight: '800', whiteSpace: 'pre', opacity: 0 }, fl, M.esc(s)));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const oc = out1(t, c[3]);
    cards.forEach((b, i) => slideIn(b, t, c[0] + .2 + i * .9, -500, i === 1 ? oc : 1));
    const a = popIn(t, c[1] - .1, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[1] + .3, text: 'py -m pip install genanki', dur: 1.2 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed genanki-0.13.1 …' }]);
    num.style.opacity = fadeIn(t, c[2] - .1); count(num, t, c[2], I.sec, 1.6, v => v.toFixed(1) + '초');
    pk.forEach((k, i) => chipIn(k, t, c[2] + 1.8 + i * .8));
    chipIn(sz, t, c[2] + 5.0);
    upIn(fl, t, c[3] - .1); fls.forEach((e, i) => { e.style.opacity = fadeIn(t, c[3] + .5 + i * .8); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.4, a: 'nod' }, { at: c[2] + .2, a: 'point', dir: 'left' }, { at: c[3] + 1.4, a: 'happy' }]);
  };
};
// ---- 03 시연 ①: CSV → 예제 파일 → 카드 80장 → 두 방향 카드 뒤집기 → 불러오기 확인 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2, 3].map(S.cue), R = RES.vocab;
  const caps = capsOf(S, [[['영어', '단어장'], ['*40줄*']], [['카드', '*' + R.cards + '장*'], [V40 + '초']], [['*두 방향*', '카드'], ['→', '두', '배']], [['불러오기', '→'], ['*그대로*']]]);
  const sh = sheet(110, 320, 820, '영어단어장.csv', WORDS.slice(0, 10), { more: '… 30줄 더 (가상 단어 40개)', fs: 24 });
  const tm = term(980, 320, 620, 170, { fs: 22 });
  const sk = stack(990, 520, R.cards, '장');
  const st = stamp(V40 + '초', 1330, 560, 56);
  const f1c = flash(110, 330, 560, 330, VQ, VA, { frontTag: '카드 ① 영→한 · 질문' });
  const f2c = flash(720, 330, 560, 330, RQ, RA, { frontTag: '카드 ② 한→영 · 질문' });
  const chk = [`✓ 단어(노트) ${R.imp_notes}개`, `✓ 카드 ${R.imp_cards}장`, `✓ 단어장 이름: ${R.deck[0]}`].map((s, i) => pill(s, true, 110 + i * 500, 720, 470, 72));
  const tag = chipAt(`Anki 공식 파이썬 라이브러리 anki ${RES.versions.anki}로 불러와 확인 · ${f2(R.imp_sec)}초`, 110, 820, { fontSize: '25px' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const o1 = out1(t, c[2]);
    dropIn(sh.b, t, c[0] - .05, -500, -2, o1); sh.render(t, c[0] + .5);
    const a = popIn(t, c[1] - .2, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? o1 : 0);
    tm.render(t, [{ at: c[1] + .1, text: 'py 단어장만들기.py 영어단어장.csv', dur: 1.2 }, { at: c[1] + 1.5, kind: 'out', text: `완료: 단어 ${R.words}개 → 카드 ${R.cards}장` }]);
    sk.g.style.opacity = o1; sk.render(t, c[1] + 1.7); st.render(t, c[1] + 3.6, c[2] - .3);
    f1c.render(t, c[2] + .1, c[2] + 1.6); f2c.render(t, c[2] + .9, c[2] + 2.6);
    chk.forEach((p, i) => pillRender(p, t, c[3] + .3 + i * .8, true)); chipIn(tag, t, c[3] + 2.8);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 3.6 - .35, a: 'stamp' }, { at: c[2] + 1.6, a: 'point', dir: 'left' }, { at: c[3] + 1.2, a: 'nod' }]);
  };
};
// ---- 04 시연 ②: 빈칸 표시 문장 → 카드 17장 → [...] 카드 뒤집기 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(S.cue), R = RES.cloze;
  const caps = capsOf(S, [[['*빈칸*', '카드'], ['한국사', '문장', '10개']], [['문장', '10개', '→'], ['카드', '*' + R.cards + '장*']], [['가린', '자리', '→'], ['*[...]*']]]);
  const lst = box(110, 330, 900, 560, 'card', { padding: '20px 28px' });
  el('div', null, { fontSize: '26px', fontWeight: '900', marginBottom: '10px' }, lst, '한국사빈칸.txt (가상 문장 10개)');
  const L = CLOZE.map(s => el('div', null, { fontSize: '25px', fontWeight: '800', whiteSpace: 'nowrap', lineHeight: '48px', opacity: 0, overflow: 'hidden', textOverflow: 'ellipsis' }, lst, clzLine(s)));
  const sk = stack(1060, 360, R.cards, '장');
  const note = chipAt('빈칸(c1·c2)마다 카드 1장 · 빈칸 2개 문장 7개 + 1개 문장 3개', 1060, 720, { fontSize: '22px' });
  const fc = flash(1030, 330, 580, 420, CQ, CA);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    upIn(lst, t, c[0] - .05); L.forEach((e, i) => { e.style.opacity = fadeIn(t, c[0] + .8 + i * .15, .3); });
    const o2 = out1(t, c[2]);
    sk.g.style.opacity = o2; sk.render(t, c[1] + .2); chipIn(note, t, c[1] + 2.4, o2);
    fc.render(t, c[2] + .1, c[2] + 2.2);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 2.0, a: 'nod' }, { at: c[2] + .8, a: 'point', dir: 'left' }]);
  };
};
// ---- 05 시연 ③: 과일 그림 5장 + 소리 → 파일 하나(77KB) → 그림 카드 뒤집기 + 들어간 파일 목록 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2].map(S.cue), R = RES.media;
  const caps = capsOf(S, [[['*그림*', '·', '*소리*'], ['카드', '5장']], [['파일', '*하나*에'], ['6개', '함께']], [['불러오기', '→'], ['*모두 들어감*']]]);
  const F = ['apple', 'banana', 'grape', 'orange', 'melon'];
  const tiles = F.map((f, i) => { const b = box(110 + i * 230, 330, 200, 200, 'card', { padding: '0', overflow: 'hidden' }); el('img', null, { width: '192px', height: '192px', display: 'block' }, b).src = IMG(f + '.png'); return b; });
  const snd = chipAt('🔔 ding.wav (알림 소리 0.4초)', 110, 560, { fontSize: '27px' });
  const pk = apkg(110, 660, '과일.apkg', `${R.kb}KB · 그림 5 + 소리 1`, { w: 560 });
  const fc = flash(760, 600, 420, 300, `<img src="${IMG('apple.png')}" style="width:190px;height:190px">`, `<div style="font-size:70px;font-weight:900">사과 🔊</div>`);
  const ls = box(1230, 600, 370, 300, 'card', { padding: '18px 24px' });
  el('div', null, { fontSize: '24px', fontWeight: '900', marginBottom: '6px' }, ls, 'Anki 그림 폴더 (불러온 뒤)');
  const lr = R.col_media.map(s => el('div', 'mono', { fontSize: '22px', fontWeight: '800', opacity: 0, lineHeight: '36px' }, ls, '✓ ' + s));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    tiles.forEach((b, i) => { const k = popIn(t, c[0] + .3 + i * .15, .45); const fly = eIO(P(t, c[1] + .2 + i * .1, c[1] + .9 + i * .1));
      tf(b, -fly * (i * 230 - 100), fly * 360, 1 - fly * .7, 0, k > 0 ? 1 - fly : 0); });
    chipIn(snd, t, c[0] + 1.4, 1 - eIO(P(t, c[1] + .5, c[1] + 1.1)));
    const pa = popIn(t, c[1] - .1, .5); tf(pk.b, 0, (1 - pa) * 200, 1 + .06 * Math.sin(P(t, c[1] + .9, c[1] + 1.4) * Math.PI), 0, pa > 0 ? 1 : 0);
    fc.render(t, c[2] - .05, c[2] + 1.8, 300);
    upIn(ls, t, c[2] + .4); lr.forEach((e, i) => { e.style.opacity = fadeIn(t, c[2] + .9 + i * .15, .3); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 2.0, a: 'nod' }]);
  };
};
// ---- 06 시연 ④: 고친 단어장 → 기본 방식 48개(중복) vs 번호 고정 45개 ----
SCENES.demo4 = S => {
  const c = [0, 1, 2, 3].map(S.cue), U = RES.update;
  const caps = capsOf(S, [[['고쳐서', '*다시*'], ['넣기']], [['기본', '방식'], ['→', '*' + U.default.notes + '개*']], [['번호', '=', '앞면'], ['→', '*' + U.fixed.notes + '개*']], [['예제', '파일은'], ['*이 방식*']]]);
  const rows = WORDS.slice(0, 3).map(r => [r[0], r[1] + ' (고침)']).concat([['word0', '낱말0'], ['word1', '낱말1'], ['…', '(5개 더함)']]);
  const sh = sheet(110, 330, 640, '영어단어장.csv (고친 뒤)', rows, { cols: [.45, .55], head: ['앞면', '뒷면'], mark: { 0: 'edit', 1: 'edit', 2: 'edit', 3: 'new', 4: 'new', 5: 'new' }, fs: 25 });
  const col = (x, title, n, ok, lines) => { const b = box(x, 330, 410, 560, 'card', { padding: '22px 26px', background: ok ? '#F1FBF5' : '#FFF4F2' });
    el('div', null, { fontSize: '28px', fontWeight: '900', whiteSpace: 'nowrap' }, b, title);
    const num = el('div', null, { fontSize: '96px', fontWeight: '900', color: ok ? C.green : C.red, lineHeight: '1.2' }, b, '0개');
    const L = lines.map(s => el('div', 'mono', { fontSize: '23px', fontWeight: '800', whiteSpace: 'nowrap', lineHeight: '44px', opacity: 0 }, b, M.esc(s))); return { b, num, L, n }; };
  const A = col(790, 'genanki 기본 번호', U.default.notes, false, ['apple · 사과', 'apple · 사과 (고침)', 'borrow · 빌리다', 'borrow · 빌리다 (고침)', '… 같은 단어 3쌍']);
  const B = col(1220, '번호 = 앞면 글자', U.fixed.notes, true, ['apple · 사과 (고침)', 'borrow · 빌리다 (고침)', 'careful · … (고침)', `고친 뜻 ${U.fixed.edited_now}개 바뀜`, `새 단어 ${U.fixed.new}개 더함`]);
  const r = A.L[0], s = M.parent.getBoundingClientRect();
  const ring = pen(ellipsePath(790 + 205, 330 + 178 + 44, 196, 48), 6);
  const code = chipAt('단어장만들기.py → guid=genanki.guid_for(앞면)', 110, 760, { fontSize: '25px', fontFamily: '"DejaVu Sans Mono",monospace' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sh.b, t, c[0] - .05, -500, -2); sh.render(t, c[0] + .8, .3);
    [A, B].forEach((k, j) => { const at = c[1 + j] - .05; upIn(k.b, t, at); count(k.num, t, at + .4, k.n, 1.6, v => Math.round(v) + '개'); k.L.forEach((e, i) => { e.style.opacity = fadeIn(t, at + 2.2 + i * .3, .3); }); });
    ring.set(eOut(P(t, c[1] + 3.6, c[1] + 4.3)));
    chipIn(code, t, c[3] + .2);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 3.6, a: 'oops' }, { at: c[2] + 2.2, a: 'nod' }, { at: c[3] + .8, a: 'happy' }]);
  };
};
// ---- 07 시연 ⑤: 엑셀 CP949 → UTF-8 오류 → CP949로 다시 읽음 ✓ / 단어 1만 개 → 카드 2만 장 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2, 3].map(S.cue), B = RES.big;
  const caps = capsOf(S, [[['엑셀', '저장', 'CSV'], ['*CP949*']], [['UTF-8', '오류', '→'], ['*CP949로 다시*']], [['단어', '*1만 개*'], [BIG + '초']], [['불러오기'], ['*' + BIGI + '초*']]]);
  const xl = sheet(110, 330, 700, '영어단어장_엑셀저장.csv · CP949', WORDS.slice(0, 3), { fs: 24 });
  const tm = term(860, 330, 740, 300, { fs: 22 });
  const o2 = c[2];
  const sk = stack(140, 520, B.cards, '장');
  const n1 = big(560, 520, '0개', 84), lab = chipAt('단어 → 카드 (두 방향)', 560, 640, { fontSize: '26px' });
  const st = stamp(BIG + '초', 610, 740, 60);
  const mb = chipAt(`큰단어장.apkg · ${B.mb}MB`, 900, 700, { fontSize: '26px' });
  const bar = box(900, 790, 700, 70, 'card', { padding: '0', overflow: 'hidden' });
  const fill = el('div', null, { position: 'absolute', left: '0', top: '0', bottom: '0', width: '0', background: C.green }, bar);
  const bl = el('div', null, { position: 'absolute', left: '20px', top: '12px', fontSize: '28px', fontWeight: '900' }, bar, 'Anki로 불러오기');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const oo = out1(t, o2);
    dropIn(xl.b, t, c[0] - .05, -500, -2, oo); xl.render(t, c[0] + .5);
    const a = popIn(t, c[1] - .2, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? oo : 0);
    tm.render(t, [{ at: c[1] + .1, text: "open(…, encoding='utf-8')", dur: .9 }, { at: c[1] + 1.2, kind: 'out', color: '#FF7A6B', text: "UnicodeDecodeError: 'utf-8' codec can't decode byte 0xbe" },
      { at: c[1] + 2.4, text: 'py 단어장만들기.py 영어단어장_엑셀저장.csv', dur: 1.2 }, { at: c[1] + 3.8, kind: 'out', text: `완료 · 단어 ${RES.cp949.words}개 · 읽은 글자 형식 cp949` }]);
    sk.g.style.opacity = fadeIn(t, c[2] - .1); sk.render(t, c[2] + .2);
    n1.style.opacity = fadeIn(t, c[2]); count(n1, t, c[2] + .2, B.words, 1.6, v => Math.round(v).toLocaleString('en-US') + '개'); chipIn(lab, t, c[2] + .4);
    st.render(t, c[2] + 2.4); chipIn(mb, t, c[2] + 3.2);
    upIn(bar, t, c[3] - .05); fill.style.width = (eOut(P(t, c[3] + .4, c[3] + 1.4)) * 100) + '%'; bl.textContent = t > c[3] + 1.4 ? `✓ ${B.imp_cards.toLocaleString('en-US')}장 · ${BIGI}초` : 'Anki로 불러오기';
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'oops' }, { at: c[1] + 3.8, a: 'nod' }, { at: c[2] + 2.4 - .35, a: 'stamp' }]);
  };
};
// ---- 08 예제 파일에서 바꿀 수 있는 것: 카드 3장 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['예제', '파일에서'], ['*바꿀 수 있는 것*']], [['*--한쪽만*'], ['→', RES.vocab_one.cards + '장']], [['단어장', '이름', '='], ['*CSV 파일 이름*']], [['글자', '크기·색'], ['→', '*css 한 줄*']]]);
  const O = [['--한쪽만', `앞→뒤 카드만 · 단어 40개 → ${RES.vocab_one.cards}장`, 'py 단어장만들기.py 영어단어장.csv --한쪽만'], ['단어장 이름', 'CSV 파일 이름 그대로 (영어단어장.csv → 영어단어장)', '파일 이름을 바꾸면 Anki 속 이름도 바뀜'], ['css= 한 줄', '카드 글자 크기·색·가운데 정렬', ".big{font-size:40px;font-weight:bold}"]];
  const cards = O.map((o, i) => { const b = box(110, 340 + i * 190, 1480, 170, 'card', { padding: '20px 30px' });
    el('div', 'mono', { fontSize: '34px', fontWeight: '900', color: C.orange, whiteSpace: 'nowrap' }, b, M.esc(o[0])); el('div', null, { fontSize: '30px', fontWeight: '800', whiteSpace: 'nowrap' }, b, M.esc(o[1]));
    el('div', 'mono', { fontSize: '22px', fontWeight: '700', color: '#777', whiteSpace: 'nowrap' }, b, M.esc(o[2])); return b; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => slideIn(b, t, c[i + 1] + .1, -500));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 1.2, a: 'nod' }, { at: c[3] + 1.6, a: 'happy' }]);
  };
};
// ---- 09 쓸 곳: 카드 3장(0.8초 간격) + 카드마다 예시 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['①', '엑셀', '단어장'], ['→', '*카드*']], [['②', '외울', '문장'], ['→', '*빈칸 카드*']], [['③', '그림·소리', '카드'], ['*파일 하나로*']]]);
  const U = [['file', '엑셀 단어장·용어', '<b>apple</b> → 사과<br><b>receipt</b> → 영수증<br><b>schedule</b> → 일정', '영어 · 자격증 용어'],
    ['check', '외울 문장 → 빈칸', `<span style="color:${C.orange}">[...]</span>은 1443년에<br>훈민정음을 만들었다`, '한국사 · 법조문 · 공식'],
    ['image', '그림·소리 낱말 카드', `<img src="${IMG('grape.png')}" style="width:110px;height:110px"> <img src="${IMG('banana.png')}" style="width:110px;height:110px">`, '.apkg 하나로 가족과 나눔']];
  const cards = U.map((u, i) => { const b = box(110 + i * 500, 340, 460, 560, 'card', { padding: '26px' });
    const hd = el('div', null, { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }, b, iconTile(u[0], 72)); el('div', null, { fontSize: '32px', fontWeight: '900', whiteSpace: 'nowrap' }, hd, u[1]);
    el('div', null, { height: '250px', border: '3px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: '32px', fontWeight: '800', lineHeight: '1.5', background: '#FFFDF6', marginBottom: '22px' }, b, `<div>${u[2]}</div>`);
    const ln = el('div', null, { background: '#F4EFE6', border: '3px dashed #c9bd9c', borderRadius: '14px', padding: '16px', fontSize: '27px', fontWeight: '800', whiteSpace: 'nowrap', overflow: 'hidden' }, b, u[3]); return { b, ln }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => { dropIn(k.b, t, c[i] - .05 + (i === 0 ? .6 : 0), 500, i % 2 ? 5 : -5); const a = P(t, c[i] + 1.0, c[i] + 1.8); k.ln.style.clipPath = `inset(0 ${100 - a * 100}% 0 0)`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[1] + 1.2, a: 'nod' }, { at: c[2] + 1.8, a: 'happy' }]);
  };
};
// ---- 10 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(①) + 밑줄(③) ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['아쉬운', '점도'], ['*짚어*', '보겠습니다']], [['①', '명령어·화면'], ['*없음*']], [['②', '단순 CSV는'], ['Anki *가져오기*로도']], [['③', '고친', '단어'], ['*또 생김*']], [['④', '마지막', '버전'], ['*2023년 11월*']]]);
  const K = [['명령어·화면 없음 · 파이썬 예제 파일 필요', 'genanki는 다른 파이썬 코드가 불러 쓰는 도구 (이 채널 예제: 단어장만들기.py · .bat)'], ['단순한 단어장은 Anki 자체 가져오기로도 됨', 'Anki의 파일 → 가져오기가 CSV·글 파일을 읽음 (Anki 공식 설명서) · 그림·빈칸·여러 장은 genanki가 편함'],
    ['기본 번호로 다시 만들면 고친 단어가 또 생김', `기본: 단어 ${RES.update.default.notes}개(같은 단어 3쌍) · 앞면으로 번호 고정: ${RES.update.fixed.notes}개`], ['마지막 버전 0.13.1 (2023-11-12)', '그 뒤로 새 버전 없음 (2026-12-01 PyPI 확인)']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 150, 1480, 132, 'card', { display: 'flex', alignItems: 'center', gap: '26px', padding: '0 30px' });
    el('div', null, { minWidth: '68px', height: '68px', borderRadius: '16px', background: C.red, color: '#fff', fontWeight: '900', fontSize: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }, b, String(i + 1));
    const tx = el('div', null, {}, b); const sp = k[0].split(' · '); const h = el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, tx, `<span>${M.esc(sp[0])}</span>` + (sp.length > 1 ? ' · ' + M.esc(sp.slice(1).join(' · ')) : '')); el('div', null, { fontSize: '24px', fontWeight: '700', color: '#666', whiteSpace: 'nowrap' }, tx, M.esc(k[1])); return { b, h }; });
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
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['genanki', '='], ['*단어 카드 인쇄소*']], [['40개', V40 + '초,'], ['1만 개 *' + BIG + '초*']], [['다시', '만들 땐'], ['*번호 고정*']]]);
  const L = ['genanki = 단어 목록을 Anki 카드 파일(.apkg)로 찍는 인쇄소', `가상 단어 40개 → 카드 80장 ${V40}초 · 1만 개 → 2만 장 ${BIG}초`, '고쳐 다시 만들 땐 카드 번호(GUID) 고정 · 결과는 Anki에서 확인'];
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
SCENES.end = S => ending(S, { name: 'genanki · 단어 카드 인쇄소', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['엑셀', '단어장'], ['→', '*카드 80장*']] : [['엑셀', '단어장', '→'], ['암기', '*카드 80장*']]);
  const sh = sheet(L.x, S.V ? 520 : 330, S.V ? L.w : 820, '영어단어장.csv', W8, { more: '… 32줄 더' });
  const sk = stack(S.V ? 360 : 1010, S.V ? 1210 : 360, RES.vocab.cards, '장');
  const st = stamp(V40 + '초?', S.V ? 640 : 1300, S.V ? 1380 : 720, 64);
  const nb = NBX(S);
  return t => {
    cap.render(t); dropIn(sh.b, t, c0 + .1, -600, -2); sh.render(t, c0 + .4, .1);
    sk.render(t, c0 + 1.6, 1.4); st.render(t, c0 + 3.4);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.4, a: 'look' }, { at: c0 + 3.4 - .35, a: 'stamp' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['*genanki*'], ['단어 → 카드']] : [['*genanki*', '='], ['단어', '카드', '인쇄소']]), caption(c1 - .1, null, S.V ? [['40개', '→'], ['*80장*']] : [['단어', '40개', '→'], ['카드', '*80장*']])];
  const tm = term(L.x, L.y, S.V ? L.w : 760, 190, { fs: S.V ? 26 : 24 });
  const f1c = flash(L.x, S.V ? 780 : 580, S.V ? 450 : 520, S.V ? 380 : 320, VQ, VA, { frontTag: '영→한' });
  const f2c = flash(S.V ? 560 : 680, S.V ? 780 : 580, S.V ? 450 : 520, S.V ? 380 : 320, RQ, RA, { frontTag: '한→영' });
  const pk = apkg(S.V ? 70 : 920, S.V ? 1220 : 360, '영어단어장.apkg', `카드 ${RES.vocab.cards}장 · ${RES.vocab.kb}KB`, { w: S.V ? 600 : 560 });
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t));
    const a = popIn(t, c0 + .2, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c0 + .6, text: 'py 단어장만들기.py 영어단어장.csv', dur: 1.3 }, { at: c0 + 2.2, kind: 'out', text: '완료: 영어단어장.apkg' }]);
    f1c.render(t, c1 + .1, c1 + 1.6, 300); f2c.render(t, c1 + .9, c1 + 2.4, 300);
    const p = popIn(t, c1 + 3.0, .5); tf(pk.b, 0, (1 - p) * 200, 1, 0, p > 0 ? 1 : 0);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c1 + 1.6, a: 'point', dir: 'left' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, S.V ? [['빈칸·그림'], ['*소리*도', '됨']] : [['빈칸·그림·*소리*'], ['카드도', '됨']]), caption(c1 - .1, null, S.V ? [['1만', '개도'], ['*' + BIG + '초*']] : [['단어', '1만', '개도'], ['*' + BIG + '초*']])];
  const fc = flash(L.x, S.V ? 520 : 330, S.V ? 600 : 700, S.V ? 330 : 300, CQ, CA);
  const pc = flash(S.V ? 700 : 870, S.V ? 520 : 330, 310, S.V ? 330 : 300, `<img src="${IMG('apple.png')}" style="width:170px;height:170px">`, `<div style="font-size:56px;font-weight:900">사과 🔊</div>`);
  const sk = stack(S.V ? 90 : 140, S.V ? 960 : 600, RES.big.cards, '장');
  const n1 = big(S.V ? 520 : 560, S.V ? 1000 : 640, '0개', 84);
  const st = stamp(BIG + '초', S.V ? 560 : 1000, S.V ? 1160 : 700, 64);
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t));
    const o = S.V ? 1 : out1(t, c1);
    fc.render(t, c0 + .1, c0 + 1.8, 300); pc.render(t, c0 + .9, c0 + 2.8, 300); if (!S.V) { fc.b.style.opacity = Math.min(+fc.b.style.opacity, o); pc.b.style.opacity = Math.min(+pc.b.style.opacity, o); }
    sk.g.style.opacity = fadeIn(t, c1 - .1); sk.render(t, c1 + .1, 1.6);
    n1.style.opacity = fadeIn(t, c1); count(n1, t, c1 + .1, RES.big.words, 1.6, v => Math.round(v).toLocaleString('en-US') + '개');
    st.render(t, c1 + 2.2);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.0, a: 'nod' }, { at: c1 + 2.2 - .35, a: 'stamp' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, S.V ? [['예제', '파일', '필요'], ['*번호 고정*']] : [['예제', '파일', '필요', '·'], ['다시 만들 땐 *번호 고정*']]);
  const W = S.V ? L.w : 1000;
  const pills = [['✗ genanki만으로는 명령어·화면 없음', false], ['✓ 예제 파일 단어장만들기.py · .bat', true], [`✗ 기본 번호로 다시 만들면 ${RES.update.default.notes}개 (같은 단어 3쌍)`, false], [`✓ 번호 = 앞면 글자 → ${RES.update.fixed.notes}개`, true]]
    .map((p, i) => pill(p[0], p[1], L.x, (S.V ? 560 : 350) + i * (S.V ? 130 : 120), W, S.V ? 96 : 84));
  const nb = NBX(S);
  return t => {
    cap.render(t); pills.forEach((p, i) => pillRender(p, t, c0 + .3 + i * .9, i % 2 === 1));
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + .8, a: 'oops' }, { at: c0 + 3.4, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['설치는'], ['*명령 한 줄*']]);
  const tm = term(L.x, S.V ? 560 : 360, S.V ? L.w : 880, S.V ? 250 : 220, { fs: S.V ? 32 : 30 });
  const nb = NBX(S); const rc = box(S.V ? L.x : 1060, S.V ? 860 : 360, S.V ? L.w : 540, 300, 'card', { padding: '34px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점'); const sr = stars(40, 100, S.V ? 112 : 78, 3, 5, rc);
  return t => { cap.render(t); const a = popIn(t, c0, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0); tm.render(t, [{ at: c0 + .4, text: 'py -m pip install genanki', dur: 1.4 }]);
    const b = popIn(t, c0 + 1.6, .5); tf(rc, 0, (1 - b) * 200, 1, 0, b > 0 ? 1 : 0); sr.render(t, c0 + 2.0);
    nb.render(t, [{ at: c0 + .2, a: 'enter' }, { at: c0 + .7, a: 'point', dir: 'left' }, { at: c0 + 2.6, a: 'happy' }]); };
};
