// matchering 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 waveCard·meter·specCard·dotsCard 같은 도우미를 그대로 씀
// 숫자·소리 모양은 data.js 의 RES(= demo/results.json)·WAVE·SPEC·DOTS 만 (matchering 이 만든 실제 결과 파일, 노래는 시연용 가상 자료)
const FOOT = '2026-12-08 클라우드 시연 결과 · 노래·참고곡은 시연용 가상 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, null, 'matchering<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['내 노래를'], ['*좋아하는 곡*처럼']], { x: 40, y: 30, size: 74 });
    const w1 = waveCard(40, 250, 560, 130, WAVE['내노래'], '내 노래 · ' + f1(T0.lufs) + ' LUFS', { fs: 22, badge: '전', badgeCol: '#777' }); w1.draw(9); w1.b.style.transform = 'rotate(-2deg)';
    const w2 = waveCard(40, 440, 560, 130, WAVE['맞춤_신나는'], '맞춤 · ' + f1(MS.result.lufs) + ' LUFS', { fs: 22, badge: '후', badgeCol: C.green, band: '#E2F3EA' }); w2.draw(9);
    const ar = label(290, 385, '↓', 50, null, { color: C.orange });
    const w3 = waveCard(650, 250, 360, 130, WAVE['신나는'], '참고곡', { fs: 22, band: '#FBE4D6', col: REFC }); w3.draw(9);
    const st = stamp(f2(MS.sec) + '초', 680, 450, 60, -8);
    gname(660, 600, 66);
    const nb = M.buddy(1050, 300, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['내 노래를'], ['*좋아하는 곡*처럼'], [f2(MS.sec) + '초 만에']], { x: 70, y: 280, size: 96 });
    const w1 = waveCard(90, 720, 900, 220, WAVE['내노래'], '내 노래 · ' + f1(T0.lufs) + ' LUFS', { fs: 30, badge: '전', badgeCol: '#777' }); w1.draw(9); w1.b.style.transform = 'rotate(-2deg)';
    const ar = label(500, 990, '↓', 90, null, { color: C.orange });
    const w2 = waveCard(90, 1130, 900, 220, WAVE['맞춤_신나는'], '맞춤 · ' + f1(MS.result.lufs) + ' LUFS', { fs: 30, badge: '후', badgeCol: C.green, band: '#E2F3EA' }); w2.draw(9);
    gname(90, 1460, 100);
    const st = stamp('+' + f1(MS.result.lufs - T0.lufs) + ' LUFS', 600, 1010, 60, -9);
    const nb = M.buddy(780, 120, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1600×900: 소리 크기 ----
  loudness: { w: 1600, h: 900, file: 'loudness.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['신나는', '참고곡에', '맞추자', '소리', '크기', '*' + f1(T0.lufs) + ' → ' + f1(MS.result.lufs) + '*', 'LUFS']], { x: 60, y: 40, size: 54 });
    const a = waveCard(60, 150, 720, 190, WAVE['내노래'], '가상내노래.wav (전)', { badge: f1(T0.lufs), badgeCol: '#777' }); a.draw(9);
    const b = waveCard(820, 150, 720, 190, WAVE['맞춤_신나는'], '맞춤 결과 (후)', { badge: f1(MS.result.lufs), badgeCol: C.green, band: '#E2F3EA' }); b.draw(9);
    const mt = meter(60, 420, 1480, { h: 250 }); mt.needle('내 노래 전', '#777', true).set(T0.lufs); mt.needle('맞춤 결과', TEAL, true).set(MS.result.lufs); mt.needle('참고곡', REFC, false).set(RS.lufs);
    const p = pill('✓ ' + f2(MS.sec) + '초 · 최고점 ' + f1(T0.peak) + ' → ' + f1(MS.result.peak) + 'dB', true, 60, 720, 700, 64); done(p, true);
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 소리 색깔 + 좌우 넓이 ----
  color: { w: 1600, h: 900, file: 'color.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['소리', '색깔과', '*좌우 넓이*도', '참고곡을', '따라감']], { x: 60, y: 40, size: 54 });
    label(60, 140, '높낮이 28칸 · 막대 = 맞춤 결과 · 점선 = 참고곡', 26, null, { color: '#555' });
    const sp = specCard(60, 180, 760, 480, SPEC.edges); sp.draw(9, { to: SPEC['맞춤_신나는'], ref: SPEC['신나는'] });
    label(60, 690, '참고곡과 모양 차이 ' + f1(MS.diff_before) + ' → ' + f1(MS.diff_after) + 'dB', 34);
    [['내 노래', DOTS['내노래'], TEAL, T0.width, '#E3EDF8'], ['맞춤 결과', DOTS['맞춤_신나는'], C.green, MS.result.width, '#E2F3EA'], ['참고곡', DOTS['신나는'], REFC, RS.width, '#FBE4D6']].forEach(([n, d, col, wd, bd], i) => {
      const c = dotsCard(860 + (i % 2) * 350, 140 + Math.floor(i / 2) * 330, 330, 260, d, n, col, { right: f1(wd) + '%', fs: 22, r: 4, band: bd }); c.draw(9); });
    label(1210, 520, '좌우 넓이', 30); label(1210, 565, f1(T0.width) + '% → ' + f1(MS.result.width) + '%', 40, null, { color: C.orange });
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 참고곡을 바꾸면 ----
  twoversions: { w: 1600, h: 900, file: 'twoversions.png', bg: C.mint, scene: S => {
    const cap = caption(-1, null, [['같은', '노래도', '참고곡이', '다르면', '*결과가 다름*']], { x: 60, y: 40, size: 54 });
    const rows = [['내 노래 (전)', WAVE['내노래'], '#777', T0, '#F2F2F2'], ['신나는 참고곡에 맞춤', WAVE['맞춤_신나는'], REFC, MS.result, '#FBE4D6'], ['잔잔한 참고곡에 맞춤', WAVE['맞춤_잔잔한'], CALM, MC.result, '#E2F3EA']];
    rows.forEach(([n, wv, col, r, bd], i) => { const w = waveCard(60, 150 + i * 220, 1000, 150, wv, n, { fs: 24, band: bd, col: i ? col : TEAL, right: f1(r.lufs) + ' LUFS · 넓이 ' + f1(r.width) + '%' }); w.draw(9); });
    const b = box(1110, 150, 430, 590, 'card', { padding: '28px 32px' });
    label(32, 26, '참고곡', 34, b); label(32, 90, '신나는 ' + f1(RS.lufs) + ' LUFS', 30, b, { color: REFC }); label(32, 140, '넓이 ' + f1(RS.width) + '%', 30, b, { color: REFC });
    label(32, 230, '잔잔한 ' + f1(RC.lufs) + ' LUFS', 30, b, { color: CALM }); label(32, 280, '넓이 ' + f1(RC.width) + '%', 30, b, { color: CALM });
    label(32, 380, '처리 시간', 30, b, { color: '#555' }); label(32, 430, f2(MS.sec) + '초 · ' + f2(MC.sec) + '초', 40, b);
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 소리 넘침 막기 ----
  limiter: { w: 1600, h: 900, file: 'limiter.png', bg: C.peach, scene: S => {
    const cap = caption(-1, null, [['소리', '넘침', '막기를', '끄면', '*' + sg(NL.peak) + 'dB*', '넘침']], { x: 60, y: 40, size: 54 });
    const a = waveCard(60, 160, 1480, 230, WAVE['맞춤_신나는'], '소리 넘침 막기 켬 (기본)', { badge: f1(MS.result.lufs) + ' LUFS', badgeCol: C.green, band: '#E2F3EA', over: true, right: '최고점 ' + f1(MS.result.peak) + 'dB' }); a.draw(9);
    const b = waveCard(60, 450, 1480, 230, WAVE['리미터끔'], '소리 넘침 막기 끔', { badge: f1(NL.lufs) + ' LUFS', badgeCol: C.red, band: '#FBE4D6', over: true, right: '최고점 ' + sg(NL.peak) + 'dB' }); b.draw(9);
    label(60, 740, '점선 = 0dB (넘으면 소리가 찢어짐) · 빨강 = 0dB를 넘은 곳 · 참고곡 ' + f1(RS.lufs) + ' LUFS', 30);
    foot();
    return t => cap.render(t);
  } },
};
