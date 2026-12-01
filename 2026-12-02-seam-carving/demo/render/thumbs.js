// seam-carving 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 photo·chipAt·pill 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)만, 사진은 seam-carving 1.1.0 결과(img/*.jpg)만 씀
const FOOT = '2026-12-02 클라우드 시연 결과 · 사진: scikit-image 예제 사진(로켓 퍼블릭 도메인 · 커피 CC0)';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, css), null, 'seam-carving<span style="color:#FF5A1F">.</span>');
const arrowTxt = (x, y, s, ch = '→') => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', color: C.orange }, null, ch);
const done = p => pillRender(p.e, 9, 0, p.ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['사진', '비율만', '*쏙*', '바꾸기']], { x: 40, y: 34, size: 66 });
    chipAt('로켓은 그대로 · 빈 하늘 줄만 뺌 · 무료', 40, 140, { fontSize: '28px', padding: '10px 22px' });
    const a = photo(40, 220, 480, 320, 'seam_213.jpg', '원본 + 뺄 줄 213개', { fs: 24 }); a.b.style.transform = 'rotate(-3deg)';
    arrowTxt(540, 330, 70);
    const b = photo(630, 210, 340, 340, 'rocket_square_seam.jpg', '정사각형 427×427', { fs: 24, lbg: '#FFF5DC' });
    const st = stamp(SQ + '초', 1000, 250, 56, -9);
    gname(40, 600, 76);
    const nb = M.buddy(1100, 470, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['정사각형인데'], ['로켓은 *그대로*']], { x: 70, y: 290, size: 92 });
    const a = photo(120, 560, 840, 560, 'seam_213.jpg', '빨간 줄 = 뺄 솔기 213개', { fs: 30 }); a.b.style.transform = 'rotate(-2deg)';
    arrowTxt(500, 1180, 80, '↙');
    const b = photo(160, 1250, 290, 290, 'rocket_square_seam.jpg', null);
    const st = stamp(SQ + '초', 560, 1330, 80, -9);
    gname(0, 1565, 96, { left: 0, right: 0, textAlign: 'center' });
    const nb = M.buddy(790, 300, .4);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 블로그 그림 1600×900: 자르기·눌러 줄이기·솔기 빼기 비교 ----
  compare: { w: 1600, h: 900, file: 'compare.png', bg: C.blue, scene: S => {
    caption(-1, null, [['640×427', '→', '정사각형', '*세', '가지', '방법*']], { x: 70, y: 46, size: 56 }).render(9);
    const P3 = [['rocket_square_crop.jpg', '가운데 자르기', `✗ 양쪽 ${RES.crop_cut_each_side}px씩 잘림`, false], ['rocket_square_squash.jpg', '눌러 줄이기', `✗ 로켓 ${BODY.orig} → ${BODY.squash}px`, false], ['rocket_square_seam.jpg', '솔기 빼기 (seam-carving)', `✓ 로켓 ${BODY.seam}px · ${SQ}초`, true]];
    P3.forEach((p, i) => { photo(70 + i * 500, 170, 440, 440, p[0], p[1], { fs: 26, lbg: p[3] ? '#FFF5DC' : '#fff' }); done({ e: pill(p[2], p[3], 70 + i * 500, 700, 440, 64), ok: p[3] }); });
    foot(); return t => {};
  } },
  // ---- 블로그 그림: 솔기가 빠지는 과정 (중요도 지도 → 뺄 솔기 → 결과) ----
  seams: { w: 1600, h: 900, file: 'seams.png', bg: C.mint, scene: S => {
    caption(-1, null, [['밝은', '곳은', '남기고', '*빈', '하늘', '줄*만', '뺌']], { x: 70, y: 46, size: 56 }).render(9);
    photo(70, 180, 480, 320, 'energy.jpg', '① 중요도 지도 (밝을수록 남김)', { fs: 22 });
    arrowTxt(565, 300, 56);
    photo(630, 180, 480, 320, 'seam_213.jpg', `② 뺄 솔기 ${RES.square_seams}줄 (빨강)`, { fs: 22 });
    arrowTxt(1125, 300, 56);
    photo(1190, 180, 340, 340, 'rocket_square_seam.jpg', '③ 427×427', { fs: 22, lbg: '#FFF5DC' });
    chipAt(`솔기 ${RES.square_seams}줄을 뺀 정사각형 · ${SQ}초 · seam-carving ${RES.version}`, 70, 620, { fontSize: '27px' });
    chipAt('줄은 위에서 아래까지 이어진 한 점 폭의 길 (가로로 한 칸씩만 옮겨 감)', 70, 700, { fontSize: '25px' });
    foot(); return t => {};
  } },
  // ---- 블로그 그림: 지킬 곳 (커피잔) ----
  keep: { w: 1600, h: 900, file: 'keep.png', bg: C.peach, scene: S => {
    caption(-1, null, [['주인공이', '크면', '*지킬', '곳*을', '정함']], { x: 70, y: 46, size: 56 }).render(9);
    photo(70, 190, 540, 360, 'coffee_keep_box.jpg', `지킬 곳 = 초록 타원 (사진의 ${RES.coffee_keep_area_pct}%)`, { fs: 23 });
    photo(660, 170, 400, 400, 'coffee_square_seam.jpg', '그냥 솔기 빼기', { fs: 24 });
    photo(1110, 170, 400, 400, 'coffee_square_keep.jpg', '지킬 곳을 정한 결과', { fs: 24, lbg: '#FFF5DC' });
    done({ e: pill('✗ 잔·접시 테두리 찌그러짐', false, 660, 660, 400, 64), ok: false }); done({ e: pill(`✓ 잔 모양 그대로 · ${CK}초`, true, 1110, 660, 400, 64), ok: true });
    chipAt('커피잔 600×400 → 400×400', 70, 660, { fontSize: '26px' });
    foot(); return t => {};
  } },
  // ---- 블로그 그림: 지우기 (피뢰탑) ----
  remove: { w: 1600, h: 900, file: 'remove.png', bg: C.lilac, scene: S => {
    caption(-1, null, [['지울', '곳', '네모', '→', '*피뢰탑만*', '사라짐']], { x: 70, y: 46, size: 56 }).render(9);
    photo(70, 180, 690, 460, 'rocket_drop_box.jpg', '지울 곳 = 빨간 네모 (왼쪽 160 · 위 115 · 오른쪽 216 · 아래 427)', { fs: 21 });
    photo(830, 180, 690, 460, 'rocket_removed_samesize.jpg', `지운 뒤 원래 크기로 다시 채움 640×427 · ${RM2}초`, { fs: 22, lbg: '#FFF5DC' });
    chipAt(`크기를 그대로 두지 않으면 ${RES.remove_size[0]}×427 · ${RM}초`, 70, 730, { fontSize: '26px' });
    foot(); return t => {};
  } },
};
