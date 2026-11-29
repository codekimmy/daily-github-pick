// deface 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)만 씀. 사진은 scikit-image 의 저작권 없는 공개 사진으로 만든 가상 단체 사진
// img/* = deface 1.5.0 이 실제로 만든 결과 그림. 각 장면은 3초 안에 다 나타나고 마지막 프레임을 찍음
const { C, el, box, caption, stamp, pill, pillRender } = M;
const FOOT = '2026-11-30 클라우드 시연 결과 · 사진은 저작권 없는 공개 사진으로 만든 가상 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const chip = (s, x, y, css = {}) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px' }, css), null, s);
const f1 = v => Number(v).toFixed(1);
const COL = f1(RES.collage.sec), NF = RES.conditions.filter(c => c.n02 > 0).length, NC = RES.conditions.length;
function shot(x, y, w, name, src, o = {}) {   // scenes.js 의 사진 카드와 같은 모양 (그림 비율 o.ratio, 기본 16:9)
  const col = o.col || '#0E7490', lab = o.lab || 'JPG', fs = o.fs || 24, top = fs + 26, bh = Math.round((w - 8) * (o.ratio || 9 / 16));
  const b = box(x, y, w, bh + top + 8, 'card', { padding: '0', overflow: 'hidden', transform: o.rot ? `rotate(${o.rot}deg)` : 'none' });
  el('div', null, { background: col, color: '#fff', fontWeight: '900', fontSize: fs + 'px', padding: '8px 18px', display: 'flex', gap: '12px', alignItems: 'center', whiteSpace: 'nowrap' }, b,
    `<span style="background:#fff;color:${col};border-radius:8px;padding:0 10px">${lab}</span><span>${M.esc(name)}</span>`);
  el('img', null, { position: 'absolute', left: '0', top: top + 'px', width: (w - 8) + 'px', height: bh + 'px', display: 'block', objectFit: 'cover' }, b).src = src;
  return b;
}
const name = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px' }, css), null, 'deface<span style="color:#FF5A1F">.</span>');
const SHORT = ['기본', '얼굴 26px', '얼굴 13px', '얼굴 7px', '밝기 5%', '흑백', '조금 흐림', '많이 흐림', '거꾸로 180도', '마스크', '선글라스+마스크', '눈 아래 가림'];
const ZOOM = { 2: 1, 3: 1, 4: 1 };

const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    shot(40, 250, 420, '원본', 'img/collage.jpg', { rot: -4, fs: 22 });
    el('div', null, { position: 'absolute', left: '470px', top: '330px', fontSize: '70px', fontWeight: '900', color: C.orange }, null, '→');
    shot(560, 190, 600, 'deface 결과 · 얼굴 6개 흐림', 'img/collage-blur.jpg', { fs: 22, rot: 2 });
    const st = stamp(COL + '초', 960, 470, 60, -9);
    const cap = caption(-1, null, [['사진 속', '*얼굴만*', '자동으로', '흐림']], { x: 40, y: 40, size: 64 });
    chip('명령 한 줄 · 단톡방 올리기 전 · 무료', 40, 150, { fontSize: '28px', padding: '10px 22px' });
    name(40, 590, 80);
    const nb = M.buddy(1120, 520, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['단톡방', '올리기', '전'], ['*얼굴 가리기*']], { x: 70, y: 290, size: 96 });
    shot(70, 560, 620, '원본', 'img/collage.jpg', { rot: -2, fs: 26 });
    el('div', null, { position: 'absolute', left: '720px', top: '640px', fontSize: '90px', fontWeight: '900', color: C.orange }, null, '↓');
    shot(110, 980, 860, 'deface 결과 · 얼굴 6개 흐림', 'img/collage-blur.jpg', { fs: 28, rot: 1 });
    const st = stamp(COL + '초', 720, 1370, 80, -9);
    name(0, 1545, 110, { left: 0, right: 0, textAlign: 'center' });
    const nb = M.buddy(790, 300, .4);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 블로그 그림 1600×900: 원본 → 결과 (얼굴 6개 · 고양이 그대로) ----
  faces: { w: 1600, h: 900, file: 'faces.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['가상', '단체', '사진', '→', '*얼굴 6개만 흐림*']], { x: 70, y: 46, size: 56 });
    shot(70, 170, 700, '가상단체사진.jpg (원본)', 'img/collage.jpg', { fs: 22 });
    el('div', null, { position: 'absolute', left: '780px', top: '330px', fontSize: '60px', fontWeight: '900', color: C.orange }, null, '→');
    shot(830, 170, 700, '가상단체사진_anonymized.jpg', 'img/collage-blur.jpg', { fs: 22 });
    const ps = [['✓ 사람 얼굴 6 / 6 흐림', true, 70], ['✓ 고양이 얼굴은 그대로', true, 560], [`⏱ ${COL}초 (1920×1080)`, true, 1050]].map(p => pill(p[0], p[1], p[2], 645, 460, 64));
    ps.forEach(p => pillRender(p, 9, 0, true));
    chip('deface 1.5.0 · 기본값(흐림, 문턱값 0.2) · 원본 파일은 그대로', 70, 745, { fontSize: '26px' });
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 얼굴 조건 12가지 (✓ 9 · ✗ 3) ----
  cond: { w: 1600, h: 900, file: 'conditions.png', bg: C.mint, scene: S => {
    const cap = caption(-1, null, [['얼굴', '조건', '12가지', '→', '*' + NF + '가지 찾음*']], { x: 70, y: 46, size: 56 });
    const T = 170;
    RES.conditions.forEach((r, i) => {
      const n = i + 1, z = ZOOM[n] ? '-zoom' : '', x = 70 + (i % 6) * (T + 74), y = 160 + Math.floor(i / 6) * (T + 120), ok = r.n02 > 0;
      const b = box(x, y, T + 50, T + 92, 'card', { padding: '0', overflow: 'hidden' });
      el('img', null, { width: (T + 42) + 'px', height: (T + 42) + 'px', display: 'block' }, b).src = `img/cond-out${String(n).padStart(2, '0')}${z}.jpg`;
      el('div', null, { textAlign: 'center', fontSize: '19px', fontWeight: '900', lineHeight: '42px', background: ok ? '#D6F5E2' : '#FFE0DE', color: ok ? C.green : C.red }, b, (ok ? '✓ ' : '✗ ') + SHORT[i] + (z ? ' (확대)' : ''));
    });
    chip('deface 1.5.0 기본값(문턱값 0.2) 결과 그림 · 흐려진 칸 = 얼굴을 찾은 칸 · 2~4번 칸은 가운데 확대', 70, 760, { fontSize: '24px' });
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 가리는 방식 3가지 + 문턱값 0.02 ----
  opts: { w: 1600, h: 900, file: 'options.png', bg: C.peach, scene: S => {
    const cap = caption(-1, null, [['옵션', '하나로', '→', '*모자이크·상자·그림*']], { x: 70, y: 46, size: 56 });
    [['--replacewith mosaic', 'collage-mosaic.jpg'], ['--replacewith solid --boxes', 'collage-solid.jpg'], ['--replacewith img (웃는 얼굴 그림)', 'collage-img.jpg'], ['-t 0.02 (기준을 낮춤 → 62곳, 고양이·헬멧까지)', 'collage-t002.jpg']]
      .forEach((f, i) => shot(70 + (i % 2) * 740, 150 + Math.floor(i / 2) * 340, 700, f[0], 'img/' + f[1], { fs: 22, ratio: 0.38, col: i === 3 ? C.red : '#0E7490' }));
    foot(); return t => cap.render(t);
  } },
};
