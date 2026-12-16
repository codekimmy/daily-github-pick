// pdfly 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 pageCard·fileTag·staple 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json), 그림은 img/(pdfly 결과 PDF 쪽 그림 · 시연용 가상 자료)
const FOOT = '2026-12-17 클라우드 시연 결과 · PDF·사진은 시연용 가상 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, null, 'pdfly<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const shown = (g) => { g.show(9, 0); };
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720: PDF 4개 → 1개 (+ 8쪽 → 5쪽 알약) ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['PDF 합치기'], ['*업로드 없이*', '무료']], { x: 40, y: 26, size: 84 });
    const tags = [0, 1, 2, 3].map(i => { const g = fileTag(50 + (i % 2) * 120, 280 + Math.floor(i / 2) * 190, 'PDF', '', { s: .8 }); shown(g); return g; });
    const ar = label(300, 400, '→', 90, null, { color: C.orange });
    const pgs = IM.merge.map((s, i) => { const p = pageCard(s, 150, A4, { tag: (i + 1) + '쪽', col: MCOL[i] }); p.at(410 + i * 36, 270 + i * 16, 1, (i - 2) * 2); return p; });
    const sp = staple(395, 250); stapleIn(sp, 9, 0);
    const st = stamp(f2(R.merge.sec) + '초', 760, 290, 64, -8);
    const p1 = pill('✓ 4개 → 5쪽짜리 1개', true, 700, 430, 330); done(p1, true);
    const p2 = pill('✓ 광고 쪽 빼기 8쪽 → 5쪽', true, 700, 500, 330); done(p2, true);
    gname(900, 590, 76);
    const nb = M.buddy(1050, 210, .48);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['PDF 4개,'], ['업로드 없이'], ['*하나로*']], { x: 70, y: 280, size: 100 });
    const tags = NAMES.map((n, i) => { const g = fileTag(70 + i * 235, 700, 'PDF', n, { s: 1.05 }); shown(g); return g; });
    const ar = label(480, 920, '↓', 100, null, { color: C.orange });
    const pgs = IM.merge.map((s, i) => { const p = pageCard(s, 170, A4, { tag: (i + 1) + '쪽', col: MCOL[i] }); p.at(70 + i * 186, 1080); return p; });
    const sp = staple(55, 1060); stapleIn(sp, 9, 0);
    const st = stamp(f2(R.merge.sec) + '초', 640, 1340, 74, -9);
    gname(80, 1500, 110);
    const nb = M.buddy(790, 110, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1600×900: 연말정산 서류 4개 → 1개 ----
  merge: { w: 1600, h: 900, file: 'merge.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['가상 연말정산 증빙 PDF 4개 →', '*5쪽짜리 1개 ' + f2(R.merge.sec) + '초*']], { x: 60, y: 40, size: 52 });
    R.merge.inputs.forEach((f, i) => { const g = fileTag(70 + i * 215, 190, 'PDF', f.name.replace('.pdf', ''), { s: .85 }); shown(g); chipAt(f.pages + '쪽', 95 + i * 215, 390, { fontSize: '22px', background: '#fff' }); });
    label(905, 240, '→', 80, null, { color: C.orange });
    const pgs = IM.merge.map((s, i) => { const p = pageCard(s, 170, A4, { tag: (i + 1) + '쪽', col: MCOL[i] }); p.at(80 + i * 200, 480); return p; });
    const sp = staple(62, 460); stapleIn(sp, 9, 0);
    const res = box(1010, 190, 530, 220, 'card', { padding: '0', background: '#fff' }); band(res, 50, '연말정산_제출서류.pdf', '#E2F3EA', 'PDF', C.red, 24);
    label(30, 80, R.merge.out.pages + '쪽 · ' + KB(R.merge.out.bytes), 52, res);
    const p1 = pill('✓ 넣은 순서 그대로 · 한글 이름 그대로', true, 1100, 480, 440), p2 = pill('✓ 원본 4개는 바뀌지 않음', true, 1100, 550, 440);
    done(p1, true); done(p2, true);
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 관리비 안내문 8쪽 → 5쪽 + 0부터 세는 쪽 번호 ----
  remove: { w: 1600, h: 900, file: 'remove.png', bg: '#ECE6F7', scene: S => {
    const cap = caption(-1, null, [['가상 관리비 안내문 8쪽에서 광고·빈 쪽 빼기 →', '*5쪽 ' + f2(R.remove.sec) + '초*']], { x: 60, y: 40, size: 50 });
    const BAD = [1, 6, 7];
    IM.notice.forEach((s, i) => { const p = pageCard(s, 160, A4, { tag: (i + 1) + '쪽' }); p.at(60 + i * 190, 160); if (BAD.includes(i)) { p.cross(1); p.b.style.opacity = .75; } });
    const pk = [0, 2, 3, 4, 5].map((n, j) => { const p = pageCard(IM.notice[n], 120, A4, { tag: (n + 1) + '쪽' }); p.at(60 + j * 140, 440); return p; });
    label(780, 500, '← 남은 5쪽', 40, null);
    const z = box(60, 650, 1480, 150, 'card', { padding: '0', background: '#fff' });
    label(30, 20, "사람이 세는 쪽: 2쪽 · 7~8쪽", 36, z); label(30, 80, "pdfly에 넣는 번호: 1 · 6:8  (0부터 셈)", 36, z, { color: C.orange });
    const p1 = pill("✗ '2'를 넣으면 3쪽(난방비 안내)이 빠짐", false, 1000, 440, 540); done(p1, false);
    const p2 = pill('✓ 저희 .bat: 1쪽부터 세는 번호로 입력', true, 1000, 510, 540); done(p2, true);
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 영수증 사진 3장 → PDF ----
  photos: { w: 1600, h: 900, file: 'photos.png', bg: '#E2F3EA', scene: S => {
    const cap = caption(-1, null, [['가상 영수증 사진 3장 →', '*3쪽 PDF ' + f2(R.photos.sec) + '초*']], { x: 60, y: 40, size: 52 });
    IM.photo.forEach((s, i) => { const p = pageCard(s, 220, PH, { tag: 'JPG ' + (i + 1), col: TAGC.JPG }); p.at(60 + i * 250, 170, 1, (i - 1) * 3); });
    label(830, 300, '→', 90, null, { color: C.orange });
    const out = box(960, 170, 580, 330, 'card', { padding: '0', overflow: 'hidden', background: '#fff' }); band(out, 50, '영수증_사진모음.pdf · 3쪽', '#E3EDF8', 'PDF', C.red, 24);
    IM.photo.forEach((s, i) => { const p = pageCard(s, 160, PH, { par: out }); p.at(30 + i * 180, 80); });
    const inKB = R.photos.in.reduce((a, b) => a + b.bytes, 0);
    const p1 = pill('✓ 사진 3장 ' + KB(inKB) + ' → PDF ' + KB(R.photos.out.bytes) + ' (다시 압축 안 함)', true, 60, 560, 760); done(p1, true);
    const p2 = pill('✗ 쪽 크기 ' + R.photos.out.size_cm[0] + '×' + R.photos.out.size_cm[1] + 'cm → 인쇄는 용지에 맞춤', false, 60, 640, 760); done(p2, false);
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 안 되는 경우 ----
  fail: { w: 1600, h: 900, file: 'fail.png', bg: '#E3EDF8', scene: S => {
    const cap = caption(-1, null, [['안 되는 경우:', '*비밀번호 PDF · HWP*']], { x: 60, y: 40, size: 52 });
    const c1 = pageCard(IM.card[0], 200, A4, { tag: '🔒 비밀번호', col: C.ink }); c1.at(60, 170, 1, -3);
    const tm = term(310, 170, 1230, 250, { fs: 24 });
    tm.render(30, [{ at: 0, text: 'py -m pdfly cat "카드명세서_12월(비밀번호).pdf" 01_의료비_영수증.pdf -o 합침.pdf', dur: .1 }, { at: .2, kind: 'out', color: '#FF6B6B', text: 'FileNotDecryptedError: File has not been decrypted' },
      { at: .3, text: 'py -m pdfly decrypt -p 960101 "카드명세서_12월(비밀번호).pdf" 풀림.pdf', dur: .1 }, { at: .5, kind: 'out', text: '✓ 잠금 풀린 사본 ' + f2(R.password.decrypt_sec) + '초 → 다시 합치기 ' + R.password.merge_after_pages + '쪽' }]);
    const h = fileTag(60, 500, 'HWP', '결재표.hwp', { s: .9 }); shown(h); label(85, 540, '✗', 90, null, { color: C.red });
    const ps = [['✗ 비밀번호 PDF → 합치기 오류 (먼저 decrypt)', false], ['✗ 한/글 HWP → 오류 (kordoc 편)', false], ['⚠ 같은 이름 결과 → 묻지 않고 덮어씀', false], ['⚠ 없는 쪽 번호 → 경고만 (8쪽 그대로)', false]]
      .map(([s, ok], i) => { const e = pill(s, ok, 310, 480 + i * 72, 760); done(e, ok); return e; });
    foot(); return t => cap.render(t);
  } },
};
