// unsilence 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 screen·segBar·remote·lvGraph·legend 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)·IV·LV만, 그림은 시연 결과(img/*.jpg, 영상은 시연용 가상 자료)만 씀
const FOOT = '2026-12-04 클라우드 시연 결과 · 영상·소리는 시연용 가상 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, css), null, 'unsilence<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['조용한', '곳만'], ['*6배*', '빨리', '감기']], { x: 40, y: 30, size: 70 });
    const a = screen(40, 250, 520, 'orig_board.jpg', '칠판에 쓰는 시간', 'orig', { fs: 22 }); a.b.style.transform = 'rotate(-2deg)';
    const bar = segBar(600, 290, 460, 70, IV.lec, SAMPLE.lecture); bar.draw({ reveal: 1 });
    const bar2 = segBar(600, 400, 460, 70, IV.lec, SAMPLE.lecture); bar2.draw({ reveal: 1, squeeze: 1 });
    label(600, 255, '원본 99.6초', 26); label(600, 365, `결과 ${f1(B.out)}초`, 26, null, { color: C.green });
    const st = stamp(`${B.saved_pct}% 짧게`, 640, 480, 52, -8);
    gname(600, 590, 78);
    const nb = M.buddy(1110, 450, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['강의 영상'], ['*조용한 곳만*'], ['빨리 감기']], { x: 70, y: 280, size: 96 });
    const a = screen(90, 700, 900, 'orig_board.jpg', '분리수거강의.mp4 · 칠판에 쓰는 중', 'orig', { fs: 30 }); a.b.style.transform = 'rotate(-2deg)';
    const bar = segBar(90, 1280, 900, 90, IV.lec, SAMPLE.lecture); bar.draw({ reveal: 1, squeeze: 1 });
    const n = big(90, 1395, `99.6초 → ${f1(B.out)}초`, 92);
    const st = stamp(f1(B.sec) + '초 만에', 600, 1130, 72, -9);
    gname(0, 1540, 90, { left: '90px' });
    const nb = M.buddy(780, 120, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1600×900: 구간 막대 원본 → 결과 ----
  compare: { w: 1600, h: 900, file: 'compare.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['말은', '그대로,', '조용한', '곳만', '*6배* 빨리']], { x: 60, y: 40, size: 60 });
    const a = screen(60, 170, 480, 'orig_board.jpg', '원본 · 칠판에 쓰는 시간', 'orig', { fs: 22 });
    const b = screen(60, 520, 480, 'res_board.jpg', '결과 · 같은 장면이 빠르게', 'res', { fs: 22 });
    label(600, 190, '원본 99.6초 (조용한 구간 ' + ILEC.silent + '곳 · ' + f1(ILEC.silent_sec) + '초)', 30);
    segBar(600, 240, 940, 90, IV.lec, SAMPLE.lecture).draw({ reveal: 1 });
    label(600, 390, `결과 ${f1(B.out)}초 (${B.saved_pct}% 줄어듦 · 처리 ${f1(B.sec)}초)`, 30, null, { color: C.green });
    segBar(600, 440, 940, 90, IV.lec, SAMPLE.lecture).draw({ reveal: 1, squeeze: 1 });
    legend(600, 560, null, 28);
    const p = pill('✓ 칠판 장면은 잘리지 않고 빠르게 남음', true, 600, 640, 760, 64); done(p, true);
    foot();
    return t => { cap.render(t); };
  } },
  // ---- 블로그 그림: 선풍기 잡음 → 기준 바꾸기 ----
  noise: { w: 1600, h: 900, file: 'noise.png', bg: C.mint || '#E2F3EA', scene: S => {
    const cap = caption(-1, null, [['선풍기', '잡음이', '깔리면', '기준을', '*-20 dB*로']], { x: 60, y: 40, size: 58 });
    label(60, 160, '기본 기준 -35 dB → 잡음까지 모두 말소리로 봄', 30);
    lvGraph(60, 210, 700, 300, LV.fan).draw({ th: -35 });
    label(820, 160, '기준 -20 dB → 말소리만 초록', 30);
    lvGraph(820, 210, 700, 300, LV.fan).draw({ th: -20 });
    const ps = [[`✗ -35 (기본) → 99.6초 그대로`, false], [`✗ -25 → ${f1(RES.fan_sl25.out)}초`, false], [`✓ -20 → ${f1(RES.fan_sl20.out)}초`, true]].map((k, i) => { const e = pill(k[0], k[1], 60 + i * 500, 560, 460, 64); done(e, k[1]); return e; });
    label(60, 670, `0.1초마다 소리 최고점 · 조용한 곳: 원래 강의 약 ${Math.round(RES.quiet_db.lec)} dB, 선풍기 강의 약 ${Math.round(RES.quiet_db.fan)} dB`, 26, null, { color: '#555', fontWeight: '800' });
    foot();
    return t => { cap.render(t); };
  } },
  // ---- 블로그 그림: 속도 조합 ----
  speed: { w: 1600, h: 900, file: 'speed.png', bg: '#E3EDF8', scene: S => {
    const cap = caption(-1, null, [['속도', '조합별', '결과', '길이', '(원본 *99.6초*)']], { x: 60, y: 40, size: 58 });
    const rows = [['기본 · 말 1배 · 조용함 6배', B.out, { ss: 6 }], ['몰아보기 · 말 1.25배 · 조용함 8배 (-as 1.25 -ss 8)', RES.binge.out, { ss: 8, as: 1.25 }], ['조용함 20배 (-ss 20)', RES.fast_ss20.out, { ss: 20 }], ['팟캐스트 mp3 50.6초 · -ao', RES.podcast_ao.out, { ss: 6 }, IV.pod, RES.podcast_ao.src]];
    rows.forEach((r, i) => { const y = 170 + i * 165; label(60, y, r[0], 30); segBar(60, y + 45, 1100, 70, r[3] || IV.lec, r[4] || SAMPLE.lecture).draw(Object.assign({ reveal: 1, squeeze: 1 }, r[2])); big(1220, y + 30, f1(r[1]) + '초', 76); });
    legend(60, 830, null, 26); foot();
    return t => { cap.render(t); };
  } },
};
