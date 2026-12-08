// pdf2docx 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 doc·peel·chipAt·pill 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)만, 그림은 시연 결과(img/*.jpg, 문서는 시연용 가상 자료)만 씀
const FOOT = '2026-12-03 클라우드 시연 결과 · 문서는 시연용 가상 자료 · 워드 문서는 LibreOffice로 연 모습';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, css), null, 'pdf2docx<span style="color:#FF5A1F">.</span>');
const arrowTxt = (x, y, s, ch = '→') => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', color: C.orange }, null, ch);
const done = p => pillRender(p.e, 9, 0, p.ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['PDF를', '*워드로*', '고쳐', '쓰기']], { x: 40, y: 34, size: 66 });
    chipAt('표 10줄 × 4칸 그대로 · 명령 한 줄 · 무료', 40, 140, { fontSize: '28px', padding: '10px 22px' });
    const a = doc(40, 210, 380, 'notice_pdf.jpg', '안내문.pdf', 'pdf', { fs: 22 }); a.b.style.transform = 'rotate(-3deg)';
    arrowTxt(440, 340, 70);
    const b = doc(530, 200, 380, 'notice_edit.jpg', '안내문.docx', 'docx', { fs: 22 });
    const st = stamp(NS_ + '초', 960, 230, 56, -9);
    gname(40, 612, 72);
    const nb = M.buddy(1100, 470, .42);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['PDF 숫자 하나'], ['*워드로* 고침']], { x: 70, y: 290, size: 92 });
    const W = 900, H = W * ratio('table_edit');
    const a = doc(90, 560, W, 'table_edit.jpg', '관리비안내문.docx (표)', 'docx', { h: H, fs: 30 }); a.b.style.transform = 'rotate(-2deg)';
    hand('58,700 → 52,700원', 100, 1075, 58, -4).render(9, 0);
    const st = stamp(NS_ + '초', 700, 1190, 84, -9);
    done({ e: pill('✓ 표 10줄 × 4칸 그대로', true, 120, 1360, 840, 80), ok: true });
    gname(0, 1530, 96, { left: 0, right: 0, textAlign: 'center' });
    const nb = M.buddy(790, 300, .4);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 블로그 그림 1600×900: PDF 원본 vs 바뀐 워드 문서 ----
  compare: { w: 1600, h: 900, file: 'compare.png', bg: C.blue, scene: S => {
    caption(-1, null, [['관리비', '안내문', 'PDF', '→', '*워드', '문서*', NS_ + '초']], { x: 70, y: 46, size: 56 }).render(9);
    doc(70, 160, 620, 'notice_pdf.jpg', '관리비안내문.pdf (원본)', 'pdf', { fs: 24 });
    arrowTxt(705, 400, 70);
    doc(800, 160, 620, 'notice_docx.jpg', '관리비안내문.docx (pdf2docx 결과)', 'docx', { fs: 24 });
    [[`✓ 표 ${N.table_shapes[0][0]}줄 × ${N.table_shapes[0][1]}칸`, 0], [`✓ 글자 ${N.docx_chars}자 모두`, 1], [`✓ 띄어쓰기 ${N.docx_spaces}곳 그대로`, 2]].forEach(p => done({ e: pill(p[0], true, 70 + p[1] * 460, 760, 430, 62), ok: true }));
    foot(); return t => {};
  } },
  // ---- 블로그 그림: 워드에서 표 칸 숫자 고치기 (전·후) ----
  edit: { w: 1600, h: 900, file: 'edit.png', bg: C.mint, scene: S => {
    caption(-1, null, [['표', '칸', '*4곳*', '글자만', '바꿔', '고침']], { x: 70, y: 46, size: 56 }).render(9);
    const W = 700, H = W * ratio('table_docx');
    doc(70, 170, W, 'table_docx.jpg', '바꾼 직후 (58,700원)', 'docx', { h: H, fs: 24 });
    doc(830, 170, W, 'table_edit.jpg', '고친 뒤 (52,700원)', 'docx', { h: H, fs: 24 });
    pen(ellipsePath(830 + W * .6, 170 + 52 + H * .525, 90, 22), 6).set(1); pen(ellipsePath(830 + W * .6, 170 + 52 + H * .935, 95, 22), 6).set(1);
    chipAt('난방비 12월·증감, 합계 12월·증감 4칸 · 표 모양·맨 윗줄 색 그대로', 70, 650, { fontSize: '27px' });
    chipAt('고친 방법: python-docx로 칸 글자만 바꿈 (워드에서 직접 고치는 것과 같은 결과를 흉내 냄)', 70, 730, { fontSize: '24px' });
    foot(); return t => {};
  } },
  // ---- 블로그 그림: 안 되는 경우 (스캔본 · 띄어쓰기) ----
  limits: { w: 1600, h: 900, file: 'limits.png', bg: C.peach, scene: S => {
    caption(-1, null, [['스캔본은', '*글자 0자*', '·', '띄어쓰기도', '확인']], { x: 70, y: 46, size: 56 }).render(9);
    const sc = doc(70, 170, 560, 'scan_pdf.jpg', '스캔본.docx', 'docx', { h: 440, fs: 24 });
    el('div', null, { position: 'absolute', left: '50%', top: '55%', transform: 'translate(-50%,-50%)', fontSize: '84px', fontWeight: '900', color: C.red, background: '#fff', border: '6px solid #141414', borderRadius: '20px', padding: '0 30px', whiteSpace: 'nowrap' }, sc.b, '글자 0자');
    done({ e: pill('✗ 쪽 전체 = 그림 1장 → OCR 먼저', false, 70, 700, 560, 62), ok: false });
    const w = 860, h = w * ratio('fs_pdf');
    doc(680, 170, w, 'fs_pdf.jpg', '글꼴조각본.pdf (원본)', 'pdf', { h, fs: 22 });
    doc(680, 170 + h + 80, w, 'fs_docx.jpg', '글꼴조각본.docx', 'docx', { h, fs: 22 });
    done({ e: pill(`✗ 띄어쓰기 ${FS.pdf_spaces} → ${FS.docx_spaces}곳 ("관리비안내문")`, false, 680, 700, 860, 62), ok: false });
    foot(); return t => {};
  } },
};
