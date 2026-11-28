// seewav (2026-11-29 픽, 2026-11-29 시연) 모션 장면 — tools/motion 키트 (GUIDE 5-4)
// 숫자: data.js 의 RES (= demo/results.json 시연 측정값)만 씀. 소리는 코드로 합성한 가상 노래·가상 말소리(demo/mksample.py)
// WAVE = seewav 0.1.1 이 같은 소리로 그린 막대 높이(프레임마다, mkdata.py) → M.waveBars 로 재생 (색·배치만 모션 스타일)
// img/* = seewav 가 실제로 만든 영상에서 뽑은 정지 화면 (bench.py)
// 시간: 모두 S.cue(i)(자막 i 의 시작 초) 기준 → 음성 길이에 맞춰 구간이 바뀌어도 그대로 따라감
// 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦 (기본 장면 없음), end 를 뺀 모든 장·장면에 냥봇(2~4번 반응)
// 비유 하나: '음악 분수' — 소리가 커지면 물줄기(막대)가 솟고, 조용하면 낮게, 멈추면 잔잔. 펌프 = ffmpeg
const { C, P, eOut, eIO, lerp, popIn, shake, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 2026-11-29 클라우드 시연 결과(운영자 직접 검증 아님) · 소리는 코드로 만든 가상 자료',
  'ffmpeg 따로 설치 필요 · 내 노래·허락받은 소리만 쓰기 (다른 사람 노래를 올리면 저작권 문제)'];
const STARS = 340;                                    // GitHub 별 (2026-11-29 검색 API 확인)
const f1 = v => Number(v).toFixed(1), f0 = v => String(Math.round(v));
const mmss = v => { const r = Math.round(v); return r >= 60 ? `${Math.floor(r / 60)}분 ${r % 60}초` : r + '초'; };
const YT = f0(RES.youtube.sec), SH = f0(RES.shorts.sec), DEF = f0(RES.default.sec);   // 화면·대본은 반올림한 초 (README 에는 소수 첫째 자리)
const SONG = WAVE.song, TALK = WAVE.talk, ST = WAVE.stereo;
const GREEN = '#0FA55A';
const CH = [14, 24];   // 가상 노래의 후렴(큰 소리) 구간 — 되풀이해 보여 줌
const SCENES = {};

// ---------- 공통 도우미 ----------
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0, o = 1) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? o : 0); return k; };
const slideIn = (e, t, a, dx = -300, o = 1) => { const k = popIn(t, a, .5); tf(e, (1 - k) * dx, 0, 1, 0, k > 0 ? Math.min(1, k * 2) * o : 0); return k; };
const FMT = { mp3: ['MP3', '#0E7490'], mp4: ['MP4', '#7C3AED'], wav: ['WAV', '#475569'] };
// 파일 카드: 위 색 띠(형식 + 파일 이름) + 몸통
function fcard(x, y, w, h, kind, name, o = {}) {
  const [lab, col] = FMT[kind];
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden' }, o.par);
  el('div', null, { background: col, color: '#fff', fontWeight: '900', fontSize: (o.fs || 26) + 'px', padding: '8px 20px', display: 'flex', gap: '14px', alignItems: 'center', whiteSpace: 'nowrap' }, b,
    `<span style="background:#fff;color:${col};border-radius:8px;padding:0 10px">${lab}</span><span>${M.esc(name)}</span>`);
  const top = (o.fs || 26) + 26;
  const body = el('div', null, { position: 'absolute', left: '0', right: '0', top: top + 'px', bottom: '0', overflow: 'hidden', background: o.bg || '#000' }, b);
  return { b, body, bw: w - 8, bh: h - 8 - top };
}
// 영상 카드: 막대가 실제로 움직임 (WAVE)
function vcard(x, y, w, h, name, o = {}) {
  const k = fcard(x, y, w, h, 'mp4', name, o);
  k.wv = M.waveBars(0, 0, k.bw, k.bh, k.body);
  return k;
}
// 정지 화면 카드: seewav 결과 영상에서 뽑은 실제 화면
function icard(x, y, w, h, name, src, o = {}) {
  const k = fcard(x, y, w, h, 'mp4', name, o);
  const img = el('img', null, { width: '100%', height: '100%', display: 'block', objectFit: o.fit || 'cover' }, k.body); img.src = src;
  return k;
}
// 노래 파일 카드: 이름 + 재생 막대 + 길이
function acard(x, y, w, name, len, o = {}) {
  const k = fcard(x, y, w, o.h || 230, 'mp3', name, Object.assign({ bg: '#fff' }, o));
  const row = el('div', null, { position: 'absolute', left: '26px', right: '26px', top: '34px', display: 'flex', alignItems: 'center', gap: '22px' }, k.body);
  el('div', null, { width: '72px', height: '72px', borderRadius: '50%', background: C.ink, color: '#fff', fontSize: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center' }, row, '▶');
  const bar = el('div', null, { flex: '1', height: '14px', borderRadius: '7px', background: '#e5e0d4', position: 'relative', overflow: 'hidden' }, row);
  const fill = el('div', null, { position: 'absolute', left: '0', top: '0', bottom: '0', width: '0%', background: C.orange }, bar);
  el('div', 'mono', { fontSize: '30px', fontWeight: '900' }, row, len);
  el('div', null, { position: 'absolute', left: '26px', top: '128px', fontSize: '24px', fontWeight: '800', color: '#777' }, k.body, o.sub || '코드로 합성한 가상 노래');
  k.play = p => { fill.style.width = (p * 100) + '%'; };
  return k;
}
const arrow = (x1, y1, x2, y2, b = 30) => pen(arrowPath(x1, y1, x2, y2, b), 7, C.orange);
const chipAt = (s, x, y, css = {}) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px', fontSize: '27px' }, css), null, s);
const chipIn = (e, t, a, o = 1) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? o : 0); };
const grow = (t, a) => eOut(P(t, a, a + .8));

// ======================= 롱폼 (1920×1080) =======================
// ---- 미리보기: 노래 파일 → 명령 한 줄 → 막대가 춤추는 영상(후렴) + 걸린 시간 도장 ----
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['노래', '파일'], ['*한*', '개']]),
    caption(c1 - .1, c2 - .3, [['*명령*', '한', '줄', '→']]),
    caption(c2 - .06, null, [['막대가', '*춤추는*'], ['영상', YT + '초']])];
  const au = acard(110, 340, 640, '가상노래.mp3', '0:30');
  const tm = term(110, 620, 640, 200, { fs: 25 });
  const vd = vcard(800, 330, 800, 500, '유튜브.mp4 · 1920×1080');
  const st = stamp(YT + '초', 1330, 790, 56);
  const nb = NB();
  return t => {
    caps.forEach(c => c.render(t));
    dropIn(au.b, t, c0 - .1, -500, -3); au.play(P(t, c0 + .5, c0 + 30));
    const a = popIn(t, c1 - .2, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c1 + .1, text: 'seewav -W 1920 -H 1080 -r 30 가상노래.mp3 유튜브.mp4', dur: 1.6 }]);
    const v = popIn(t, c2 - .1, .5); tf(vd.b, 0, (1 - v) * 300, 1, 0, v > 0 ? 1 : 0);
    vd.wv.draw(t, { frames: SONG, t0: c2 - 14, loop: CH, grow: grow(t, c2) });
    st.render(t, c2 + 2.2);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c1 + .4, a: 'point', dir: 'left' }, { at: c2 + 2.2 - .35, a: 'stamp' }, { at: c2 + 4, a: 'happy' }]);
  };
};
// ---- 타이틀: 'seewav.' + 별 340 → 별점 3/5 → mp3 → seewav → mp4 흐름 + '무료' 도장 ----
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = el('div', 'chip', { left: '110px', top: '200px', background: C.ink, color: '#fff', fontSize: '30px' }, null, '오늘의 오픈소스 · 2026.11.29');
  const word = el('div', null, { position: 'absolute', left: '100px', top: '260px', fontSize: '200px', fontWeight: '900', letterSpacing: '-7px', lineHeight: '1', transformOrigin: 'left top', whiteSpace: 'nowrap' }, null, 'seewav<span style="color:#FF5A1F">.</span>');
  const chips = [['github.com/adefossez/seewav', 110, 'mono'], ['★ 0', 760, ''], ['Unlicense · 무료', 950, '']].map(c => el('div', 'chip ' + c[2], { left: c[1] + 'px', top: '540px', fontSize: '25px' }, null, c[0]));
  const rc = box(1000, 190, 600, 330, 'card', { padding: '34px 40px', transformOrigin: 'right top' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점');
  const sr = stars(40, 100, 90, 3, 5, rc);
  const score = el('div', null, { position: 'absolute', left: '40px', top: '220px', fontSize: '60px', fontWeight: '900', transformOrigin: 'left center' }, rc, '3 <span style="color:#999;font-size:40px">/ 5</span>');
  const fl = box(110, 650, 1150, 250, 'card', { padding: '30px 40px', display: 'flex', alignItems: 'center', gap: '30px' });
  const st1 = el('div', null, { fontSize: '40px', fontWeight: '900', whiteSpace: 'nowrap' }, fl, '🎵 노래.mp3');
  const ar1 = el('div', null, { fontSize: '70px', fontWeight: '900', color: C.orange }, fl, '→');
  const mid = el('div', 'mono', { fontSize: '38px', fontWeight: '900', whiteSpace: 'nowrap', padding: '10px 20px', border: '4px dashed #141414', borderRadius: '16px', color: C.orange }, fl, 'seewav');
  const ar2 = el('div', null, { fontSize: '70px', fontWeight: '900', color: C.orange }, fl, '→');
  const wvBox = el('div', null, { width: '250px', height: '120px', border: '4px solid #141414', borderRadius: '14px', overflow: 'hidden', position: 'relative', flex: 'none' }, fl);
  const wv = M.waveBars(0, 0, 242, 112, wvBox);
  const free = stamp('무료', 1400, 720, 70, -10);
  const nb = NB();
  return t => {
    const ti = popIn(t, c0 + .2); const top = eIO(P(t, c2 - .3, c2 + .3));
    tf(tag, 0, -top * 60, ti, 0, ti > 0 ? 1 : 0);
    const wi = popIn(t, c0 + .3, .6); tf(word, 0, -top * 60 + (1 - wi) * 80, 1 - top * .35, 0, wi > 0 ? Math.min(1, wi * 2) : 0);
    chips.forEach((c, i) => { const a = popIn(t, c0 + 1.4 + i * .8); tf(c, 0, (1 - a) * 40 - top * 40, a, 0, Math.min(1, a * 2) * (1 - top)); });
    count(chips[1], t, c0 + 2.2, STARS, 1.6, v => '★ ' + Math.round(v));
    const ri = popIn(t, c1 - .1, .55), rmv = eIO(P(t, c2 - .3, c2 + .3)); tf(rc, 0, (1 - ri) * 300 - rmv * 60, 1 - rmv * .45, 0, ri > 0 ? 1 : 0);
    sr.render(t, c1 + .5); score.style.transform = `scale(${popIn(t, c1 + 1.9)})`;
    const li = popIn(t, c2 + .2, .55); tf(fl, 0, (1 - li) * 500, 1, 0, li > 0 ? 1 : 0);
    [st1, ar1, mid, ar2, wvBox].forEach((e, i) => { e.style.opacity = fadeIn(t, c2 + .6 + i * .8); });
    wv.draw(t, { frames: SONG, t0: c2 + 3.8 - 14, loop: CH, grow: grow(t, c2 + 3.8) });
    free.render(t, c2 + 4.6);
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + 1.9, a: 'nod' }, { at: c2 + 4.6 - .35, a: 'stamp' }]);
  };
};
// ---- 01 무엇인가: 음악 분수(물색 막대 + 분수대) → 큰 소리·작은 소리·멈춤 → 결과 mp4 카드 → 정보 칩 ----
SCENES.what = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['seewav', '='], ['*음악 분수*']], [['소리가', '커지면'], ['*높이*', '솟음']], [['조용하면', '낮게,'], ['멈추면', '*잔잔*']], [['결과는', '*mp4*'], ['소리까지', '함께']], [['2020년', '공개', '·', '별'], ['*' + STARS + '개*']]]);
  const fo = box(110, 330, 1000, 560, 'card', { padding: '0', overflow: 'hidden', background: '#DDEEFF' });
  const wv = M.waveBars(20, 30, 960, 400, fo);
  const basin = el('div', null, { position: 'absolute', left: '0', right: '0', bottom: '0', height: '120px', background: '#7FA8C9', borderTop: '6px solid #141414' }, fo);
  el('div', null, { position: 'absolute', left: '30px', top: '30px', fontSize: '28px', fontWeight: '900', color: '#fff' }, basin, '⛲ 분수대 = 노래 파일');
  const lab = el('div', 'chip', { left: '1150px', top: '340px', fontSize: '30px' }, null, '지금: ');
  const out = fcard(1150, 460, 450, 290, 'mp4', 'out.mp4');
  const ow = M.waveBars(0, 0, out.bw, out.bh, out.body);
  const snd = el('div', 'chip', { left: '1180px', top: '780px', fontSize: '28px', background: '#D6F5E2' }, null, '🔊 원래 소리도 들어감');
  const lic = ['2020년 공개 · 파이썬', '별 ' + STARS, 'Unlicense · 무료', '0.1.1 · 2025-03-07'].map((s, i) => chipAt(s, 1150 + (i % 2) * 0, 460 + i * 90, { fontSize: '30px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(fo, t, c[0] - .05, 500, 2);
    // 1: 후렴(큰 소리) 2: 앞부분(조용) → 쉼(24.5초)
    let t0 = c[0] - 14, col = '#2F7FD0';
    if (t >= c[2]) t0 = t < c[2] + 3 ? c[2] - 2 : c[2] + 3 - 24.4;
    const lp = t >= c[3] ? CH : t >= c[2] + 3 ? false : null; if (t >= c[3]) t0 = c[3] - 14;
    wv.draw(t, { frames: SONG, t0, col, bg: '#DDEEFF', grow: grow(t, c[0] + .4), loop: lp === null ? CH : lp });
    lab.textContent = t < c[1] ? '지금: 후렴' : t < c[2] ? '지금: 큰 소리 → 높이' : t < c[2] + 3 ? '지금: 조용한 앞부분 → 낮게' : '지금: 소리 멈춤 → 잔잔';
    chipIn(lab, t, c[1] - .1, 1 - eIO(P(t, c[3] - .3, c[3])));
    const o = popIn(t, c[3] - .1, .5), oo = 1 - eIO(P(t, c[4] - .3, c[4]));
    tf(out.b, 0, (1 - o) * 300, 1, 0, o > 0 ? oo : 0); ow.draw(t, { frames: SONG, t0: c[3] - 14, loop: CH }); chipIn(snd, t, c[3] + 1.2, oo);
    lic.forEach((k, i) => chipIn(k, t, c[4] + .2 + i * .8));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'point', dir: 'left' }, { at: c[2] + 3.2, a: 'look' }, { at: c[3] + 1.2, a: 'nod' }]);
  };
};
// ---- 02 설치: 파이썬 + ffmpeg(펌프) 카드 → pip 타이핑 → 시간 카운트 + 함께 설치 칩 ----
SCENES.install = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['*파이썬*', '+'], ['*ffmpeg*', '먼저']], [['*명령*', '한', '줄로'], ['설치']], [['시연', '설치'], ['*' + f1(RES.install.first_pip_sec) + '초*']]]);
  const K = [['🐍 파이썬 3', 'winget install Python.Python.3.13'], ['⛽ ffmpeg (분수의 펌프)', 'winget install Gyan.FFmpeg']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 180, 760, 160, 'card', { padding: '22px 30px' });
    el('div', null, { fontSize: '36px', fontWeight: '900' }, b, k[0]); el('div', 'mono', { fontSize: '24px', fontWeight: '700', color: '#555', marginTop: '10px' }, b, k[1]); return b; });
  const warn = hand('없으면 작동 안 함!', 470, 690, 40, -4);
  const tm = term(920, 330, 680, 300, { fs: 26 });
  const num = el('div', null, { position: 'absolute', left: '920px', top: '660px', fontSize: '110px', fontWeight: '900', color: C.orange, textShadow: '5px 5px 0 #141414' }, null, '0.0초');
  const pk = Object.keys(RES.install.packages).filter(k => !['pip', 'seewav'].includes(k)).map((k, i) => chipAt(`${k} ${RES.install.packages[k]}`, 920 + (i % 2) * 330, 800 + Math.floor(i / 2) * 70, { fontSize: '26px' }));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => slideIn(b, t, c[0] + .2 + i * .9, -500));
    warn.render(t, c[0] + 2.4);
    const a = popIn(t, c[1] - .1, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[1] + .3, text: 'py -m pip install seewav', dur: 1.2 }, { at: c[1] + 2.0, kind: 'out', text: 'Successfully installed seewav-0.1.1' }, { at: c[2] + .2, text: 'py -m seewav -h', dur: .8 }, { at: c[2] + 1.3, kind: 'out', color: '#ddd', text: 'usage: seewav [-h] [-r RATE] …' }]);
    num.style.opacity = fadeIn(t, c[2] - .1); count(num, t, c[2], RES.install.first_pip_sec, 1.6, v => v.toFixed(1) + '초');
    pk.forEach((k, i) => chipIn(k, t, c[2] + 1.8 + i * .8));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 2.4, a: 'oops' }, { at: c[1] + 2.0, a: 'nod' }, { at: c[2] + 2.4, a: 'happy' }]);
  };
};
// ---- 03 시연 ①: 기본 실행 → 작은 out.mp4(480×300) + 정보 칩 ----
SCENES.demo1 = S => {
  const c = [0, 1, 2].map(S.cue), D = RES.default;
  const caps = capsOf(S, [[['옵션', '없이'], ['*' + DEF + '초*']], [['기본은', '*작음*'], [D.w + '×' + D.h]], [['길이', '*30초*', '·'], ['소리도', '함께']]]);
  const tm = term(110, 330, 760, 250, { fs: 27 });
  const vd = vcard(110, 610, 480, 300, 'out.mp4', { fs: 22 });
  const real = box(920, 330, 680, 420, 'card', { padding: '0', overflow: 'hidden', background: '#000' });
  const rw = M.waveBars(0, 0, 672, 412, real);
  const hint = hand('유튜브 화면에는 작음', 960, 780, 40, -3);
  const info = [`${D.w}×${D.h}`, `초당 ${D.fps.split('/')[0]}장`, `길이 ${f1(D.len)}초`, `🔊 소리 포함`, `${D.mb}MB`].map((s, i) => chipAt(s, 620 + (i % 2) * 260, 620 + Math.floor(i / 2) * 80, { fontSize: '27px' }));
  const st = stamp(DEF + '초', 600, 420, 56);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const a = popIn(t, c[0] - .1, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c[0] + .4, text: 'seewav 가상노래.mp3', dur: 1.0 }, { at: c[0] + 1.6, kind: 'out', color: '#ddd', text: 'Generating the frames... 1800/1800' }, { at: c[0] + 2.4, kind: 'out', text: 'Encoding the animation video...' }]);
    st.render(t, c[0] + 3.0);
    const v = popIn(t, c[0] + 3.2, .5); tf(vd.b, 0, (1 - v) * 200, 1, 0, v > 0 ? 1 : 0); vd.wv.draw(t, { frames: SONG, t0: c[0] + 3.2 - 14, loop: CH });
    const r = popIn(t, c[1] - .1, .5), rs = lerp(480 / 680, 1, eOut(P(t, c[1] + .3, c[1] + 1.2)));
    tf(real, 0, 0, rs, 0, r > 0 ? 1 : 0); real.style.transformOrigin = 'left top'; rw.draw(t, { frames: SONG, t0: c[0] + 3.2 - 14, loop: CH });
    hint.render(t, c[1] + 1.6);
    info.forEach((k, i) => chipIn(k, t, c[2] + .2 + i * .5));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 3.0 - .35, a: 'stamp' }, { at: c[1] + 1.6, a: 'look' }, { at: c[2] + 1.6, a: 'nod' }]);
  };
};
// ---- 04 시연 ②: 유튜브 가로 + 쇼츠 세로 (실제 정지 화면) + 시간 막대 ----
SCENES.demo2 = S => {
  const c = [0, 1, 2].map(S.cue), R = RES;
  const caps = capsOf(S, [[['유튜브', '크기'], ['*' + YT + '초*']], [['쇼츠', '세로'], ['*' + SH + '초*']], [['크기·장수를'], ['*직접*', '적어야', '함']]]);
  const yt = icard(110, 330, 900, 540, '유튜브.mp4 · 1920×1080', 'img/yt-loud.png');
  const sh = icard(1060, 330, 300, 560, '쇼츠 1080×1920', 'img/shorts-loud.png', { fs: 20 });
  const bars = box(1060, 330, 540, 560, 'card', { padding: '26px 30px' });
  el('div', null, { fontSize: '28px', fontWeight: '900', marginBottom: '20px' }, bars, '30초 노래 · 걸린 시간');
  const mx = Math.max(R.default.sec, R.youtube.sec, R.shorts.sec);
  const rows = [['기본 480×300 · 60장', R.default.sec], ['가로 1920×1080 · 30장', R.youtube.sec], ['세로 1080×1920 · 30장', R.shorts.sec]].map((q) => {
    const r = el('div', null, { marginBottom: '26px' }, bars); el('div', null, { fontSize: '24px', fontWeight: '800', color: '#555' }, r, q[0]);
    const bb = el('div', null, { height: '44px', background: C.orange, borderRadius: '10px', border: '3px solid #141414', width: '0px', marginTop: '6px' }, r);
    const n = el('div', 'mono', { fontSize: '30px', fontWeight: '900', marginTop: '4px' }, r, f1(q[1]) + '초'); return { r, bb, v: q[1] }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(yt.b, t, c[0] - .05, -500, -2);
    const s = popIn(t, c[1] - .1, .5), so = 1 - eIO(P(t, c[2] - .3, c[2]));
    tf(sh.b, 0, (1 - s) * 400, 1, 0, s > 0 ? so : 0);
    const b = popIn(t, c[2] - .1, .5); tf(bars, 0, (1 - b) * 300, 1, 0, b > 0 ? 1 : 0);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[2] + .3 + i * .8); k.bb.style.width = (eOut(P(t, c[2] + .4 + i * .8, c[2] + 2.0 + i * .8)) * 470 * k.v / mx) + 'px'; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.2, a: 'point', dir: 'left' }, { at: c[1] + .8, a: 'nod' }, { at: c[2] + 2.6, a: 'happy' }]);
  };
};
// ---- 05 시연 ③: 조용한 3초 · 큰 18초 · 멈춘 25초 (실제 정지 화면 3장) + 노래 크기 줄 ----
SCENES.demo3 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['조용한', '앞부분'], ['막대', '*낮음*']], [['큰', '후렴'], ['막대', '*높이 솟음*']], [['소리', '멈춤'], ['막대', '*거의 사라짐*']]]);
  const F = [['3초 · 조용', 'img/yt-quiet.png', 3], ['18초 · 후렴', 'img/yt-loud.png', 18], ['25초 · 멈춤', 'img/yt-silent.png', 25]];
  const cards = F.map((f, i) => icard(110 + i * 500, 330, 470, 300, f[0], f[1], { fs: 24 }));
  const tl = box(110, 680, 1470, 210, 'card', { padding: '20px 30px' });
  el('div', null, { fontSize: '24px', fontWeight: '800', color: '#666' }, tl, '가상 노래 30초 — 소리 크기 (막대 높이 평균)');
  const cv = el('canvas', null, { position: 'absolute', left: '30px', top: '60px' }, tl); cv.width = 1400; cv.height = 120; const g = cv.getContext('2d');
  const avg = SONG.map(s => { let a = 0; for (let k = 0; k < s.length; k += 2) a += +s.substr(k, 2); return a / (s.length / 2) / 99; });
  const mk = F.map(f => el('div', null, { position: 'absolute', left: (30 + f[2] / 30 * 1400 - 3) + 'px', top: '52px', width: '6px', height: '136px', background: C.red }, tl));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => dropIn(k.b, t, c[i] - .05, -500, i % 2 ? 3 : -3));
    const sl = slideIn(tl, t, c[0] + .4, 0); const p = eOut(P(t, c[0] + .6, c[0] + 2.4));
    g.clearRect(0, 0, 1400, 120); g.fillStyle = GREEN;
    const n = Math.floor(avg.length * p); for (let i = 0; i < n; i += 3) { const h = avg[i] * 110 / .6; g.fillRect(i / avg.length * 1400, 120 - Math.min(118, h), 4, Math.min(118, h)); }
    mk.forEach((m, i) => { m.style.opacity = fadeIn(t, c[i] + .4); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.2, a: 'look' }, { at: c[1] + .8, a: 'happy' }, { at: c[2] + .8, a: 'nod' }]);
  };
};
// ---- 06 시연 ④: 색·흰 바탕 → 막대 100·20 → 스테레오 두 줄 (움직이는 막대 + 실제 정지 화면) ----
SCENES.demo4 = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['흰', '바탕'], ['*주황*', '막대']], [['막대', '*100개*', '·'], ['*20개*']], [['--stereo', '→'], ['*두 줄*']]]);
  const cw = vcard(110, 330, 720, 440, '-c 1,0.45,0.1 --white', { fs: 24, bg: '#fff' });
  const real = icard(860, 330, 360, 230, '실제 화면', 'img/color-white.png', { fs: 20 });
  const b1 = icard(110, 330, 720, 440, '-B 100 (실제 화면)', 'img/bars100.png', { fs: 24 });
  const b2 = icard(860, 330, 720, 440, '-B 20 (실제 화면)', 'img/bars20.png', { fs: 24 });
  const stv = vcard(110, 330, 1100, 560, '--stereo · 위 = 왼쪽(멜로디) · 아래 = 오른쪽(베이스·박자)', { fs: 24 });
  const err = el('div', 'chip', { left: '1240px', top: '760px', fontSize: '22px', background: '#FFE0DE', whiteSpace: 'normal', width: '360px' }, null, '한쪽 소리(모노) 파일 → AssertionError: stereo requires stereo audio file');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const o1 = 1 - eIO(P(t, c[1] - .3, c[1]));
    const a = popIn(t, c[0] - .05, .5); tf(cw.b, 0, (1 - a) * 300, 1, 0, a > 0 ? o1 : 0);
    cw.wv.draw(t, { frames: SONG, t0: c[0] - 14, loop: CH, col: '#FF7319', bg: '#fff', grow: grow(t, c[0] + .2) });
    const r = popIn(t, c[0] + 1.6, .5); tf(real.b, 0, 0, r, 3, r > 0 ? o1 : 0);
    const o2 = 1 - eIO(P(t, c[2] - .3, c[2]));
    const x1 = popIn(t, c[1] - .1, .5); tf(b1.b, 0, (1 - x1) * -400, 1, 0, x1 > 0 ? o2 : 0);
    const x2 = popIn(t, c[1] + .8, .5); tf(b2.b, 0, (1 - x2) * -400, 1, 0, x2 > 0 ? o2 : 0);
    const s = popIn(t, c[2] - .05, .5); tf(stv.b, 0, (1 - s) * 400, 1, 0, s > 0 ? 1 : 0);
    stv.wv.draw(t, { rows: [ST.map(f => f[0]), ST.map(f => f[1])], t0: c[2], col: GREEN, col2: '#9B6BE8', grow: grow(t, c[2] + .2) });
    chipIn(err, t, c[2] + 2.4);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[1] + 1.2, a: 'nod' }, { at: c[2] + 2.4, a: 'oops' }]);
  };
};
// ---- 07 시연 ⑤: 말소리(움직임) → 구간만(-s -d) → 3분 노래 시간 막대 ----
SCENES.demo5 = S => {
  const c = [0, 1, 2, 3].map(S.cue), R = RES;
  const caps = capsOf(S, [[['말할', '때만'], ['막대가', '*솟음*']], [['후렴', '*10초*만'], [f0(R.seek.sec) + '초']], [['3분', '노래'], ['*' + mmss(R.long_youtube.sec) + '*']], [['임시', '파일'], ['최대', '*' + Math.round(R.long_youtube.tmp_peak_mb) + 'MB*']]]);
  const tk = vcard(110, 330, 900, 400, '말소리.mp4 · 가상 말소리 20초', { fs: 24 });
  const au = acard(1060, 330, 540, '가상노래.mp3', '0:30', { h: 200 });
  const cut = el('div', null, { position: 'absolute', left: (1086 + 14 / 30 * 300) + 'px', top: '420px', width: (10 / 30 * 300) + 'px', height: '40px', border: '5px solid ' + C.red, borderRadius: '10px' }, null);
  const seekT = term(1060, 560, 540, 170, { fs: 22 });
  const lb = box(110, 760, 1490, 150, 'card', { padding: '18px 30px' });
  const mx = R.long_youtube.sec;
  const rows = [['3분 · 기본 480×300', R.long_default.sec], ['3분 · 유튜브 1920×1080', R.long_youtube.sec]].map((q, i) => {
    const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '18px', height: '56px' }, lb);
    el('div', null, { width: '330px', fontSize: '26px', fontWeight: '800', whiteSpace: 'nowrap' }, r, q[0]);
    const bb = el('div', null, { height: '36px', background: i ? C.orange : GREEN, borderRadius: '8px', border: '3px solid #141414', width: '0px' }, r);
    const n = el('div', 'mono', { fontSize: '28px', fontWeight: '900' }, r, ''); return { r, bb, n, v: q[1] }; });
  const tmp = hand(`다 만들면 저절로 지워짐`, 1190, 915, 30, -3);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const oT = 1 - eIO(P(t, c[2] - .3, c[2]));
    const a = popIn(t, c[0] - .05, .5); tf(tk.b, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tk.wv.draw(t, { frames: TALK, t0: c[0], loop: [0, 18.5], grow: grow(t, c[0] + .2) });
    const b = popIn(t, c[1] - .1, .5); tf(au.b, 0, (1 - b) * 300, 1, 0, b > 0 ? 1 : 0); au.play(14 / 30);
    cut.style.opacity = fadeIn(t, c[1] + .5);
    const s = popIn(t, c[1] + .9, .5); tf(seekT.el, 0, (1 - s) * 200, 1, 0, s > 0 ? 1 : 0);
    seekT.render(t, [{ at: c[1] + 1.1, text: 'seewav -s 14 -d 10 …', dur: .9 }, { at: c[1] + 2.2, kind: 'out', text: `✓ ${f0(R.seek.len)}초 영상 · ${f0(R.seek.sec)}초` }]);
    const l = popIn(t, c[2] - .1, .5); tf(lb, 0, (1 - l) * 300, 1, 0, l > 0 ? 1 : 0);
    rows.forEach((k, i) => { const p = eOut(P(t, c[2] + .3 + i * .9, c[2] + 1.9 + i * .9)); k.bb.style.width = (p * 900 * k.v / mx) + 'px'; k.n.textContent = p > 0 ? mmss(k.v * p) : ''; });
    tmp.render(t, c[3] + .3);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.4, a: 'point', dir: 'left' }, { at: c[1] + 2.2, a: 'nod' }, { at: c[3] + .3, a: 'look' }]);
  };
};
// ---- 08 옵션: 옵션 카드(0.8초 간격) 3줄 ----
SCENES.opts = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['자주', '쓰는'], ['*옵션*', '모음']], [['*-W*', '·', '*-H*', '·', '*-r*']], [['*-c*', '·', '*--white*', '·'], ['*-B*']], [['*--stereo*', '·'], ['*-s*', '·', '*-d*']]]);
  const O = [[['-W 1920', '가로 크기'], ['-H 1080', '세로 크기 (짝수)'], ['-r 30', '초당 장수 (기본 60)']], [['-c 1,0.45,0.1', '막대 색 (0~1)'], ['--white', '흰 바탕'], ['-B 100', '막대 개수 (기본 50)']], [['--stereo', '왼쪽·오른쪽 두 줄'], ['-s 14', '시작 위치(초)'], ['-d 10', '길이(초)']]];
  const cards = O.map((row, r) => row.map((o, i) => { const b = box(110 + i * 500, 340 + r * 195, 470, 175, 'card', { padding: '20px 24px' });
    el('div', 'mono', { fontSize: '34px', fontWeight: '900', color: C.orange, whiteSpace: 'nowrap' }, b, M.esc(o[0])); el('div', null, { fontSize: '30px', fontWeight: '800' }, b, o[1]); return { b, r, i }; })).flat();
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach(k => { const at = c[k.r + 1] + .1 + k.i * .8; const a = popIn(t, at, .45); tf(k.b, 0, (1 - a) * 200, 1, 0, a > 0 ? Math.min(1, a * 2) : 0); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 1.6, a: 'nod' }, { at: c[3] + 1.6, a: 'happy' }]);
  };
};
// ---- 09 쓸 곳: 카드 3장(0.8초 간격) + 카드마다 예시 명령 ----
SCENES.uses = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['①', '내', '노래를'], ['*유튜브* 영상으로']], [['②', '팟캐스트를'], ['*쇼츠·릴스*로']], [['③', '후렴만'], ['*미리 듣기*']]]);
  const U = [['music', '내 노래 → 유튜브', 'img/yt-loud.png', '-W 1920 -H 1080 -r 30'], ['person', '낭독 → 쇼츠·릴스', 'img/talk.png', '-W 1080 -H 1920 -r 30'], ['bolt', '후렴만 미리 듣기', 'img/color-white.png', '-s 14 -d 10']];
  const cards = U.map((u, i) => { const b = box(110 + i * 500, 340, 460, 580, 'card', { padding: '26px' });
    const hd = el('div', null, { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }, b, iconTile(u[0], 72)); el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, hd, u[1]);
    const im = el('img', null, { width: '100%', height: '250px', objectFit: 'cover', border: '3px solid #141414', borderRadius: '12px', display: 'block', marginBottom: '22px' }, b); im.src = u[2];
    const ln = el('div', 'mono', { background: '#F4EFE6', border: '3px dashed #c9bd9c', borderRadius: '14px', padding: '16px', fontSize: '24px', fontWeight: '800', whiteSpace: 'nowrap', overflow: 'hidden' }, b, M.esc(u[3])); return { b, ln }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => { dropIn(k.b, t, c[i] - .05, 500, i % 2 ? 5 : -5); const a = P(t, c[i] + .6, c[i] + 1.4); k.ln.style.clipPath = `inset(0 ${100 - a * 100}% 0 0)`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.6, a: 'point', dir: 'left' }, { at: c[1] + 1.2, a: 'nod' }, { at: c[2] + 1.8, a: 'happy' }]);
  };
};
// ---- 10 아쉬운 점: 카드 4장 + 빨간 펜 동그라미(①) + 밑줄(③) ----
SCENES.cons = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['아쉬운', '점도'], ['*짚어*', '보겠습니다']], [['①', '*파이썬*', '+'], ['*ffmpeg*', '둘 다']], [['②', '모양은'], ['*막대* 하나뿐']], [['③', '영상 파일 ✗'], ['*홀수 크기* ✗']], [['④', '마지막', '버전'], ['*2025년 3월*']]]);
  const K = [['파이썬과 ffmpeg 둘 다 설치 · 명령어 도구', 'ffmpeg가 없으면 FileNotFoundError: … \'ffprobe\''], ['모양은 막대 하나뿐 · 제목·그림·글자 못 넣음', '바꿀 수 있는 것: 색·흰 바탕·막대 개수·두 줄'],
    ['화면 있는 영상 ✗ · 홀수 크기 ✗ · 같은 이름 덮어씀', 'should contain only audio · 1281×720 → 영상 안 만들어짐 · 묻지 않음'], ['마지막 버전 0.1.1 (2025-03-07)', '그 뒤로 새 버전 없음 (2026-11-29 확인)']];
  const cards = K.map((k, i) => { const b = box(110, 330 + i * 150, 1480, 132, 'card', { display: 'flex', alignItems: 'center', gap: '26px', padding: '0 30px' });
    el('div', null, { minWidth: '68px', height: '68px', borderRadius: '16px', background: C.red, color: '#fff', fontWeight: '900', fontSize: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }, b, String(i + 1));
    const tx = el('div', null, {}, b); const sp = k[0].split(' · '); const h = el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, tx, `<span>${M.esc(sp[0])}</span>` + (sp.length > 1 ? ' · ' + M.esc(sp.slice(1).join(' · ')) : '')); el('div', null, { fontSize: '25px', fontWeight: '700', color: '#666', whiteSpace: 'nowrap' }, tx, M.esc(k[1])); return { b, h }; });
  const r0 = cards[0].h.firstChild.getBoundingClientRect(), r1 = cards[2].h.firstChild.getBoundingClientRect(), s = M.parent.getBoundingClientRect();
  const ring = pen(ellipsePath((r0.left + r0.right) / 2 - s.left, (r0.top + r0.bottom) / 2 - s.top + 2, r0.width / 2 + 26, r0.height / 2 + 16), 6);
  const ul = pen(`M${r1.left - s.left - 6} ${r1.bottom - s.top + 2} C ${r1.left - s.left + r1.width * .4} ${r1.bottom - s.top - 4}, ${r1.left - s.left + r1.width * .7} ${r1.bottom - s.top + 6}, ${r1.right - s.left + 8} ${r1.bottom - s.top}`, 6);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((k, i) => slideIn(k.b, t, c[i + 1] - .1, -500));
    ring.set(eOut(P(t, c[1] + .6, c[1] + 1.3))); ul.set(eOut(P(t, c[3] + .6, c[3] + 1.2)));
    nb.render(t, [{ at: c[1] + .4, a: 'enter' }, { at: c[1] + .6, a: 'pen' }, { at: c[3] + .6, a: 'oops' }, { at: c[4] + .8, a: 'look' }]);
  };
};
// ---- 정리: 체크리스트 3줄(✓가 하나씩) + 작은 막대 영상 ----
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['seewav', '='], ['*음악 분수*']], [['유튜브', YT + '초,'], ['쇼츠', '*' + SH + '초*']], [['*ffmpeg* 필수,'], ['내 노래만']]]);
  const L = ['seewav = 소리 크기만큼 막대가 솟는 음악 분수', `30초 노래 → 유튜브 ${YT}초 · 쇼츠 세로 ${SH}초`, 'ffmpeg 필수 · 크기는 짝수 · 내 노래·허락받은 소리만'];
  const cd = box(110, 340, 1480, 540, 'card', { padding: '40px 50px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '30px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '76px', height: '76px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '58px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: '40px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] + .2, 400);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? '✓' : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.8, a: 'happy' }]);
  };
};
// ---- 엔딩 (유의사항 2줄) ----
SCENES.end = S => ending(S, { name: 'seewav · 음악 분수', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 · 과정 애니메이션 (세로 1080×1920 / 가로 1920×1080 둘 다) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['노래', '파일', '하나로'], ['*이런 영상*이?']], { size: S.V ? 84 : 78 });
  const vd = vcard(L.x, S.V ? 540 : 330, S.V ? L.w : 1000, S.V ? 940 : 580, '쇼츠.mp4 · 1080×1920');
  const nb = NBX(S);
  return t => {
    cap.render(t); dropIn(vd.b, t, c0 + .2, -600, -2);
    vd.wv.draw(t, { frames: SONG, t0: c0 - 14, loop: CH, grow: grow(t, c0 + .4) });
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.4, a: 'look' }, { at: c0 + 3.4, a: 'happy' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['*seewav*'], ['소리 → 막대']]), caption(c1 - .1, null, [['30초', '노래'], ['*' + SH + '초*']])];
  const au = acard(L.x, L.y, S.V ? L.w : 700, '가상노래.mp3', '0:30');
  const tm = term(L.x, S.V ? 790 : 600, S.V ? L.w : 700, S.V ? 230 : 230, { fs: S.V ? 26 : 25 });
  const vd = vcard(S.V ? 300 : 860, S.V ? 1060 : 330, S.V ? 480 : 360, S.V ? 520 : 600, '쇼츠.mp4', { fs: 22 });
  const st = stamp(SH + '초', S.V ? 660 : 1250, S.V ? 1440 : 860, 64);
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t));
    dropIn(au.b, t, c0 + .1, -400, -2); au.play(P(t, c0 + .5, c0 + 30));
    const a = popIn(t, c0 + 1.0, .5); tf(tm.el, 0, (1 - a) * 300, 1, 0, a > 0 ? 1 : 0);
    tm.render(t, [{ at: c0 + 1.4, text: 'seewav -W 1080 -H 1920 -r 30 가상노래.mp3 쇼츠.mp4', dur: 1.6 }]);
    const v = popIn(t, c1 + .2, .5); tf(vd.b, 0, (1 - v) * 300, 1, 0, v > 0 ? 1 : 0); vd.wv.draw(t, { frames: SONG, t0: c1 - 14, loop: CH, grow: grow(t, c1 + .4) });
    st.render(t, c1 + 1.6);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.4, a: 'point', dir: 'left' }, { at: c1 + 1.6 - .35, a: 'stamp' }]);
  };
};
SCENES.s_conv = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['조용하면', '낮게,'], ['*후렴*은', '높게']]), caption(c1 - .1, null, [['색·개수·두', '줄'], ['*옵션 하나*']])];
  const F = [['3초 조용', 'img/yt-quiet.png'], ['18초 후렴', 'img/yt-loud.png'], ['25초 멈춤', 'img/yt-silent.png']];
  const W = S.V ? L.w : 470, H = S.V ? 280 : 280;
  const cards = F.map((f, i) => icard(S.V ? L.x : L.x + i * 500, S.V ? 520 + i * 310 : 330, W, H, f[0], f[1], { fs: 22 }));
  const G = [['흰 바탕 주황', 'img/color-white.png'], ['막대 100개', 'img/bars100.png'], ['두 줄', 'img/stereo.png']];
  const opts = G.map((f, i) => icard(S.V ? L.x : L.x + i * 500, S.V ? 520 + i * 310 : 650, W, H, f[0], f[1], { fs: 22 }));
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t));
    const o = S.V ? 1 - eIO(P(t, c1 - .3, c1)) : 1;
    cards.forEach((k, i) => { const a = popIn(t, c0 + .2 + i * .9, .5); tf(k.b, 0, (1 - a) * -400, 1, 0, a > 0 ? o : 0); });
    opts.forEach((k, i) => { const a = popIn(t, c1 + .1 + i * .9, .5); tf(k.b, 0, (1 - a) * 400, 1, 0, a > 0 ? 1 : 0); });
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.2, a: 'nod' }, { at: c1 + 2.2, a: 'happy' }]);
  };
};
SCENES.s_limit = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['*ffmpeg*', '따로,'], ['모양은', '막대뿐']]);
  const pills = [['✗ ffmpeg 없으면 작동 안 함', false], ['✗ 제목·그림은 못 넣음', false], ['✗ 화면 있는 영상 파일 안 됨', false], ['✓ 소리 파일이면 mp3·wav 다 됨', true]]
    .map((p, i) => { const e = pill(p[0], p[1], L.x, (S.V ? 560 : 360) + i * (S.V ? 110 : 100), S.V ? L.w : 900, S.V ? 80 : 74); e.style.fontSize = S.V ? '34px' : '32px'; return e; });
  const nb = NBX(S);
  return t => {
    cap.render(t); pills.forEach((p, i) => pillRender(p, t, c0 + .4 + i * .9, i === 3));
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + .8, a: 'oops' }, { at: c0 + 3.4, a: 'nod' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['설치는'], ['*명령 한 줄*']]);
  const tm = term(L.x, S.V ? 560 : 360, S.V ? L.w : 880, S.V ? 250 : 220, { fs: S.V ? 32 : 30 });
  const nb = NBX(S); const rc = box(S.V ? L.x : 1060, S.V ? 860 : 360, S.V ? L.w : 540, 300, 'card', { padding: '34px 40px' });
  el('div', null, { fontSize: '32px', fontWeight: '800', color: '#666' }, rc, '일반인 쓸모 별점'); const sr = stars(40, 100, S.V ? 112 : 78, 3, 5, rc);
  return t => { cap.render(t); const a = popIn(t, c0, .5); tf(tm.el, 0, (1 - a) * 200, 1, 0, a > 0 ? 1 : 0); tm.render(t, [{ at: c0 + .4, text: 'py -m pip install seewav', dur: 1.4 }]);
    const b = popIn(t, c0 + 1.6, .5); tf(rc, 0, (1 - b) * 200, 1, 0, b > 0 ? 1 : 0); sr.render(t, c0 + 2.0);
    nb.render(t, [{ at: c0 + .2, a: 'enter' }, { at: c0 + .7, a: 'point', dir: 'left' }, { at: c0 + 2.6, a: 'happy' }]); };
};
