// samila 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 art·grow·gallery 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)만, 그림은 samila 실제 결과(img/*.jpg)만 씀
const FOOT = '2026-12-05 클라우드 시연 결과 · 그림은 samila가 만든 실제 결과';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, css), null, 'samila<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.lilac, scene: S => {
    const cap = caption(-1, null, [['숫자', '하나로'], ['*하나뿐인 그림*']], { x: 40, y: 30, size: 72 });
    const a = art(40, 230, 400, 400, 'ex_1018.jpg', '시드 1018', { fs: 22 }); a.b.style.transform = 'rotate(-2deg)';
    const b = art(470, 270, 300, 300, 'ex_77.jpg', '시드 77 · 금빛', { fs: 20 }); b.b.style.transform = 'rotate(2deg)';
    const st = stamp('약 ' + f1(EX) + '초', 560, 600, 50, -8);
    gname(810, 420, 96);
    const pl = pill('같은 번호 = 같은 그림', true, 815, 560, 360, 56); done(pl, true);
    const nb = M.buddy(1110, 180, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.lilac, scene: S => {
    const cap = caption(-1, null, [['숫자 하나로'], ['*세상에 하나뿐인*'], ['그림']], { x: 70, y: 280, size: 96 });
    const a = art(160, 690, 760, 760, 'ex_1018.jpg', 'py 수학그림.py 1018', { fs: 30 }); a.b.style.transform = 'rotate(-2deg)';
    const st = stamp('약 ' + f1(EX) + '초', 640, 1400, 72, -9);
    gname(160, 1530, 90);
    const nb = M.buddy(780, 120, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1: 명령어 무작위 공식 20장 vs 예제 파일 20장 ----
  compare: { w: 1600, h: 900, file: 'compare.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['무작위 공식', '*9/20* 거의 빈 그림', '· 예제 파일', '*20/20*']], { x: 60, y: 40, size: 54 });
    label(60, 140, '명령어 samila (공식도 무작위, 시드 1~20) · 화면을 채운 비율', 26);
    const g1 = gallery(60, 190, 10, 100, N20('rnd'), RS.cover, { th: 5, fs: 18, gap: 40 }); g1.render(9, 0, 0);
    label(60, 500, '예제 파일 수학그림.py (공식 README 예시 공식, 시드 1~20)', 26);
    const g2 = gallery(60, 550, 10, 100, N20('ex'), XS.cover, { th: 5, fs: 18, gap: 40, bg: '#000' }); g2.render(9, 0, 0);
    foot();
    return t => { cap.render(t); };
  } },
  // ---- 블로그 그림 2: 같은 시드 = 같은 그림 ----
  seed: { w: 1600, h: 900, file: 'seed.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['같은', '시드', '번호', '→', '*점 하나까지 같은 그림*']], { x: 60, y: 40, size: 58 });
    const a = art(60, 170, 430, 430, 'ex_1018.jpg', '1018 · 첫 번째'), b = art(530, 170, 430, 430, 'ex_1018.jpg', '1018 · 다시'), c = art(1000, 170, 430, 430, 'ex_1018.jpg', '설정 파일(.json)로 다시');
    [pill('✓ 같음', true, 530, 680, 430, 56), pill('✓ 같음', true, 1000, 680, 430, 56)].forEach(p => done(p, true));
    label(60, 760, '예제 파일 한 장 약 ' + f1(EX) + '초 · 2000×2000 PNG', 28);
    label(60, 810, '명령어는 --function-seed(공식 시드)와 --seed(그림 시드)를 함께 적어야 같은 그림 (1004 두 번 = 같음, 1005 = 다름)', 24, null, { color: '#444' });
    foot();
    return t => { cap.render(t); };
  } },
  // ---- 블로그 그림 3: 색·크기 ----
  styles: { w: 1600, h: 900, file: 'styles.png', bg: C.peach, scene: S => {
    const cap = caption(-1, null, [['색·크기', '바꾸기', '→', '*휴대폰·바탕화면*']], { x: 60, y: 40, size: 58 });
    art(60, 170, 400, 400, 'ex_1018.jpg', '밤하늘 (기본) · 2000×2000', { fs: 20 });
    art(500, 170, 300, 533, 'ex_2026_phone.jpg', '노을 · 휴대폰 1080×1920', { fs: 18 });
    art(840, 170, 700, 394, 'ex_wall.jpg', '연필 · 네모 · 바탕화면 1920×1080', { bg: '#fff', fs: 20 });
    art(840, 640, 160, 160, 'ex_77.jpg', '금빛', { fs: 18 });
    label(1030, 690, 'py 수학그림.py 77 --색 금빛', 26, null, { fontFamily: '"DejaVu Sans Mono"' });
    label(60, 620, '--색 밤하늘·금빛·노을·연필', 26); label(60, 670, '--크기 정사각·바탕화면·휴대폰', 26); label(60, 720, '--모양 원·네모', 26);
    foot();
    return t => { cap.render(t); };
  } },
};
