// seewav 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)만 씀. 소리는 코드로 합성한 가상 노래
// img/* = seewav 0.1.1 이 실제로 만든 영상에서 뽑은 정지 화면. 각 장면은 3초 안에 다 나타나고 마지막 프레임을 찍음
const { C, el, box, caption, stamp, pill, pillRender } = M;
const FOOT = '2026-11-29 클라우드 시연 결과 · 소리는 코드로 만든 가상 노래';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const chip = (s, x, y, css = {}) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px' }, css), null, s);
const f1 = v => Number(v).toFixed(1);
function shot(x, y, w, h, name, src, o = {}) {   // scenes.js 의 정지 화면 카드와 같은 모양
  const b = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden', transform: o.rot ? `rotate(${o.rot}deg)` : 'none' });
  el('div', null, { background: '#7C3AED', color: '#fff', fontWeight: '900', fontSize: (o.fs || 26) + 'px', padding: '8px 20px', display: 'flex', gap: '14px', alignItems: 'center', whiteSpace: 'nowrap' }, b,
    `<span style="background:#fff;color:#7C3AED;border-radius:8px;padding:0 10px">MP4</span><span>${M.esc(name)}</span>`);
  const body = el('div', null, { position: 'absolute', left: '0', right: '0', top: (o.fs || 26) + 26 + 'px', bottom: '0', overflow: 'hidden', background: '#000' }, b);
  el('img', null, { width: '100%', height: '100%', objectFit: o.fit || 'cover', display: 'block' }, body).src = src;
  return b;
}
function mp3(x, y, w, o = {}) {
  const b = box(x, y, w, 150, 'card', { padding: '20px 24px', transform: o.rot ? `rotate(${o.rot}deg)` : 'none' });
  el('div', null, { fontSize: (o.fs || 30) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b, '🎵 가상노래.mp3');
  el('div', null, { fontSize: '22px', fontWeight: '800', color: '#777', marginTop: '8px' }, b, '30초 · 코드로 만든 가상 노래');
  return b;
}
const name = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px' }, css), null, 'seewav<span style="color:#FF5A1F">.</span>');

const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    mp3(40, 220, 380, { rot: -4 });
    el('div', null, { position: 'absolute', left: '430px', top: '250px', fontSize: '70px', fontWeight: '900', color: C.orange }, null, '→');
    shot(520, 180, 600, 360, '유튜브.mp4 · 1920×1080', 'img/yt-loud.png', { fs: 22, rot: 2 });
    const st = stamp(Math.round(RES.youtube.sec) + '초', 900, 470, 56, -9);
    const cap = caption(-1, null, [['노래 파일이', '*춤추는 영상*으로']], { x: 40, y: 40, size: 64 });
    chip('명령 한 줄 · 소리 크기만큼 막대가 솟음', 40, 410, { fontSize: '28px', padding: '10px 22px' });
    name(40, 590, 80);
    const nb = M.buddy(1120, 520, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['노래', '파일', '하나로'], ['*이런 영상*이?']], { x: 70, y: 290, size: 96 });
    mp3(70, 560, 600, { rot: -2, fs: 40 });
    el('div', null, { position: 'absolute', left: '700px', top: '570px', fontSize: '90px', fontWeight: '900', color: C.orange }, null, '↓');
    shot(170, 760, 740, 760, '쇼츠.mp4 · 1080×1920', 'img/shorts-loud.png', { fs: 28, rot: 1 });
    const st = stamp(Math.round(RES.shorts.sec) + '초', 660, 1400, 80, -9);
    name(0, 1545, 110, { left: 0, right: 0, textAlign: 'center' });
    const nb = M.buddy(790, 1240, .4);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 블로그 그림 1600×900: 크기별 (가로·세로) + 걸린 시간 ----
  sizes: { w: 1600, h: 900, file: 'sizes.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['30초', '노래', '→', '*유튜브 가로·쇼츠 세로*']], { x: 70, y: 46, size: 56 });
    shot(70, 160, 860, 520, '유튜브.mp4 · 1920×1080 · 초당 30장', 'img/yt-loud.png', { fs: 22 });
    shot(970, 160, 300, 620, '쇼츠.mp4 · 1080×1920', 'img/shorts-loud.png', { fs: 18 });
    const R = RES; const L = [['기본 480×300 (60장)', R.default.sec], ['가로 1920×1080', R.youtube.sec], ['세로 1080×1920', R.shorts.sec]];
    const g = box(1300, 160, 250, 620, 'card', { padding: '18px 18px' });
    el('div', null, { fontSize: '22px', fontWeight: '900', marginBottom: '14px' }, g, '걸린 시간');
    L.forEach(q => { el('div', null, { fontSize: '19px', fontWeight: '800', color: '#555' }, g, q[0]); el('div', 'mono', { fontSize: '40px', fontWeight: '900', color: C.orange, marginBottom: '16px' }, g, f1(q[1]) + '초'); });
    chip('영상 길이 30초 · 원래 소리 함께 들어감', 70, 720, { fontSize: '26px' });
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 소리 따라 (조용 · 후렴 · 멈춤) ----
  loud: { w: 1600, h: 900, file: 'loudness.png', bg: C.mint, scene: S => {
    const cap = caption(-1, null, [['소리', '크기만큼', '→', '*막대 높이*']], { x: 70, y: 46, size: 58 });
    [['3초 · 조용한 앞부분', 'img/yt-quiet.png'], ['18초 · 큰 후렴', 'img/yt-loud.png'], ['25초 · 소리 멈춤', 'img/yt-silent.png']].forEach((f, i) => shot(70 + i * 500, 180, 460, 300, f[0], f[1], { fs: 22 }));
    const ps = [['낮게 깔림', true], ['높이 솟음', true], ['거의 사라짐', true]].map((p, i) => pill(p[0], p[1], 70 + i * 500, 510, 460, 64));
    ps.forEach(p => pillRender(p, 9, 0, true));
    chip('seewav 0.1.1 · -W 1920 -H 1080 -r 30 · 실제 영상에서 뽑은 화면', 70, 620, { fontSize: '26px' });
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 꾸미기 4가지 ----
  style: { w: 1600, h: 900, file: 'style.png', bg: C.peach, scene: S => {
    const cap = caption(-1, null, [['옵션', '하나로', '→', '*색·개수·두 줄*']], { x: 70, y: 46, size: 58 });
    [['-c 1,0.45,0.1 --white', 'img/color-white.png'], ['-B 100 (막대 100개)', 'img/bars100.png'], ['-B 20 (막대 20개)', 'img/bars20.png'], ['--stereo (왼쪽·오른쪽 두 줄)', 'img/stereo.png']]
      .forEach((f, i) => shot(70 + (i % 2) * 740, 170 + Math.floor(i / 2) * 340, 700, 310, f[0], f[1], { fs: 22 }));
    foot(); return t => cap.render(t);
  } },
};
