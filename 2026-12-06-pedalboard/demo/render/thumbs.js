// pedalboard 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 waveCard·pedal·pitchGraph·specBars 같은 도우미를 그대로 씀
// 숫자·소리 모양은 data.js 의 RES(= demo/results.json)·WAVE·PITCH·SPEC 만 (pedalboard 가 만든 실제 결과 파일, 소리는 시연용 가상 자료)
const FOOT = '2026-12-06 클라우드 시연 결과 · 목소리·기타는 시연용 가상 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, css), null, 'pedalboard<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const FXC = { 동굴: '#5B6CD9', 메아리: '#2FA3C7', 전화기: '#3E9E64', 라디오: '#C98A2B', 다람쥐: '#E5482D', 굵은목소리: '#7A4B2A', 로봇: '#8A4FD8', 다듬기: '#18A058' };
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['내 목소리에'], ['*효과 페달*', '8개']], { x: 40, y: 30, size: 74 });
    const w = waveCard(40, 250, 560, 150, WAVE['원본'], '원본 목소리', { sec: O.sec, fs: 22, secFull: 22 }); w.draw(9); w.b.style.transform = 'rotate(-2deg)';
    const p = pedal(640, 230, '다람쥐', '+7음', FXC['다람쥐'], { w: 230, h: 280, fs: 40 }); p.light(1);
    const w2 = waveCard(40, 480, 560, 150, WAVE['다람쥐'], '다람쥐 · ' + f1(FX['다람쥐'].f0) + 'Hz', { sec: FX['다람쥐'].sec, fs: 22, band: '#E2F3EA', secFull: 22, col: C.red }); w2.draw(9);
    const st = stamp(f2(FX['다람쥐'].proc_sec) + '초', 640, 540, 56, -8);
    gname(900, 600, 66, { fontSize: '66px' });
    const nb = M.buddy(1040, 260, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['내 목소리가'], ['*다람쥐*', '목소리로'], ['0.67초']].map((l, i) => i === 2 ? [f2(FX['다람쥐'].proc_sec) + '초 만에'] : l), { x: 70, y: 280, size: 96 });
    const w = waveCard(90, 720, 900, 230, WAVE['원본'], '원본 · ' + f1(O.f0) + 'Hz', { sec: O.sec, fs: 30, secFull: 22 }); w.draw(9); w.b.style.transform = 'rotate(-2deg)';
    const p = pedal(380, 990, '다람쥐', '+7음', FXC['다람쥐'], { w: 320, h: 300, fs: 50 }); p.light(1);
    const w2 = waveCard(90, 1320, 900, 230, WAVE['다람쥐'], '결과 · ' + f1(FX['다람쥐'].f0) + 'Hz', { sec: FX['다람쥐'].sec, fs: 30, band: '#E2F3EA', secFull: 22, col: C.red }); w2.draw(9);
    gname(0, 1580, 90, { left: '90px' });
    const st = stamp('+50Hz', 740, 1080, 72, -9);
    const nb = M.buddy(780, 120, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1600×900: 효과 8가지 소리 모양 ----
  effects: { w: 1600, h: 900, file: 'effects.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['가상 목소리 21.8초에', '*효과 8가지*']], { x: 60, y: 40, size: 58 });
    Object.keys(FXC).forEach((n, i) => { const f = FX[n];
      const w = waveCard(60 + (i % 2) * 750, 150 + Math.floor(i / 2) * 175, 720, 100, WAVE[n], n + ' · ' + f2(f.proc_sec) + '초 처리', { sec: f.sec, fs: 22, secFull: 25, col: FXC[n], band: '#fff' }); w.draw(9); });
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 목소리 높이 ----
  pitch: { w: 1600, h: 900, file: 'pitch.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['목소리', '높이만', '바꿈', '·', '길이는', '*그대로*']], { x: 60, y: 40, size: 58 });
    const g = pitchGraph(60, 160, 1000, 640, [['원본', PITCH['원본'], TEAL], ['다람쥐', PITCH['다람쥐'], C.red], ['굵은목소리', PITCH['굵은목소리'], '#7A4B2A']], 50, 200); g.draw(9, { reveal: [1, 1, 1] });
    [['원본', O.f0, TEAL], ['다람쥐 (+7음)', FX['다람쥐'].f0, C.red], ['굵은목소리 (−5음)', FX['굵은목소리'].f0, '#7A4B2A']].forEach(([n, v, col], i) => {
      const b = box(1100, 160 + i * 170, 440, 145, 'card', { padding: '16px 24px', borderLeft: '16px solid ' + col }); label(24, 14, n, 28, b, { color: '#555' }); label(24, 56, f1(v) + 'Hz', 54, b); });
    const p = pill('✓ 세 파일 모두 ' + f1(O.sec) + '초', true, 1100, 690, 440, 64); done(p, true);
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 전화기 효과 높낮이 막대 ----
  phone: { w: 1600, h: 900, file: 'phone.png', bg: C.mint, scene: S => {
    const cap = caption(-1, null, [['전화기', '효과', '→', '3.4kHz', '위', '소리가', '*사라짐*']], { x: 60, y: 40, size: 58 });
    label(60, 150, '원본', 32); const a = specBars(60, 200, 720, 520, SPEC.edges); a.draw(9, { from: SPEC['원본'], cutHz: 3400 });
    label(820, 150, '전화기 효과', 32, null, { color: C.green }); const b = specBars(820, 200, 720, 520, SPEC.edges); b.draw(9, { from: SPEC['전화기'], cutHz: 3400 });
    label(60, 760, '3.4kHz 위 소리 비율  ' + f2(O.hi) + '% → ' + f2(FX['전화기'].hi) + '%  (처리 ' + f2(FX['전화기'].proc_sec) + '초)', 34);
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 울림 끝이 끊김 ----
  reverb: { w: 1600, h: 900, file: 'reverb.png', bg: C.lilac, scene: S => {
    const cap = caption(-1, null, [['울림', '효과는', '그냥', '넣으면', '*끝이 끊김*']], { x: 60, y: 40, size: 58 });
    const F = 26, W = 1480;
    const a = waveCard(60, 160, W, 160, WAVE['원본'], '원본 가상 목소리', { sec: O.sec, badge: '원본', badgeCol: C.red, secFull: F, fs: 24 }); a.draw(9);
    const b = waveCard(60, 390, W, 160, WAVE['동굴_그냥'], 'pedalboard에 그냥 넣음 → 길이 그대로', { sec: RES.tail.plain_sec, badge: '✗', badgeCol: C.red, band: '#F2F2F2', secFull: F, fs: 24 }); b.draw(9, { cut: RES.tail.plain_sec });
    const c = waveCard(60, 620, W, 160, WAVE['동굴'], '예제 파일 (뒤에 3초 붙임) → 끝 울림까지', { sec: FX['동굴'].sec, badge: '✓', badgeCol: C.green, band: '#E2F3EA', secFull: F, fs: 24 }); c.draw(9, { tailFrom: O.sec });
    foot();
    return t => cap.render(t);
  } },
};
