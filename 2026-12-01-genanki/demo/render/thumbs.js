// genanki 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 sheet·flash·stack·apkg·chipAt 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json 시연 측정값)만, 카드 글자는 CARD(Anki 공식 파이썬 라이브러리로 불러와 그린 글자)만 씀. 단어장·문장은 시연용 가상 자료
const FOOT = '2026-12-01 클라우드 시연 결과 · 단어장·문장은 시연용 가상 자료 · Anki 공식 파이썬 라이브러리로 불러와 확인';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s, css = {}) => el('div', null, Object.assign({ position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px' }, css), null, 'genanki<span style="color:#FF5A1F">.</span>');
const arrowTxt = (x, y, s, ch = '→') => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', color: C.orange }, null, ch);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const sh = sheet(40, 250, 470, '영어단어장.csv', WORDS.slice(0, 4).map(r => r.slice(0, 2)), { cols: [.5, .5], head: ['앞면', '뒷면'], fs: 24 });
    sh.b.style.transform = 'rotate(-3deg)';
    arrowTxt(525, 360, 70);
    const sk = stack(610, 330, RES.vocab.cards, '장');
    const fl = flash(860, 250, 330, 250, `<div style="font-size:64px;font-weight:900">apple</div>`, `<div style="font-size:64px;font-weight:900">사과</div>`);
    const st = stamp(V40 + '초', 900, 540, 56, -9);
    const cap = caption(-1, null, [['엑셀', '단어장', '→', '*암기 카드*']], { x: 40, y: 40, size: 64 });
    chipAt('단어 40개 → Anki 카드 80장 · 무료', 40, 150, { fontSize: '28px', padding: '10px 22px' });
    gname(40, 590, 80);
    const nb = M.buddy(1120, 520, .42);
    return t => { cap.render(t); sh.render(t, 0, .05); sk.render(t, 0, 1.2); fl.render(t, -5, 1.0); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['엑셀', '단어장'], ['→', '*암기 카드*']], { x: 70, y: 290, size: 96 });
    const sh = sheet(70, 560, 700, '영어단어장.csv · 40줄', WORDS.slice(0, 6).map(r => r.slice(0, 2)), { cols: [.5, .5], head: ['앞면', '뒷면'], fs: 30 });
    sh.b.style.transform = 'rotate(-2deg)';
    arrowTxt(800, 700, 100, '↓');
    const sk = stack(120, 1130, RES.vocab.cards, '장');
    const fl = flash(520, 1060, 470, 330, `<div style="font-size:80px;font-weight:900">apple</div>`, `<div style="font-size:84px;font-weight:900">사과</div>`);
    const st = stamp(V40 + '초', 650, 1430, 80, -9);
    gname(0, 1545, 110, { left: 0, right: 0, textAlign: 'center' });
    const nb = M.buddy(790, 300, .4);
    return t => { cap.render(t); sh.render(t, 0, .05); sk.render(t, 0, 1.2); fl.render(t, -5, 1.0); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 블로그 그림 1600×900: 단어장 → 카드 80장 (두 방향) ----
  cards: { w: 1600, h: 900, file: 'cards.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['단어', '40개', '→', '*두 방향 카드 80장*']], { x: 70, y: 46, size: 56 });
    const sh = sheet(70, 160, 620, '영어단어장.csv (가상 단어 40개)', WORDS.slice(0, 8), { more: '… 32줄 더', fs: 22 });
    arrowTxt(710, 330, 64);
    const f1c = flash(790, 160, 360, 300, VQ.replace('84px', '64px'), VA.replace(/84px/g, '64px'), { backTag: '카드 ① 영→한 · 뒷면' });
    const f2c = flash(1180, 160, 360, 300, RQ.replace('84px', '64px'), RA.replace(/84px/g, '64px'), { backTag: '카드 ② 한→영 · 뒷면' });
    const ps = [[`✓ 단어(노트) ${RES.vocab.imp_notes}개`, 790], [`✓ 카드 ${RES.vocab.imp_cards}장`, 1180]].map(p => pill(p[0], true, p[1], 500, 360, 64));
    ps.forEach(p => pillRender(p, 9, 0, true));
    chipAt(`⏱ 만들기 ${V40}초 · 파일 ${RES.vocab.kb}KB · genanki ${RES.versions.genanki}`, 790, 600, { fontSize: '26px' });
    chipAt(`Anki 공식 파이썬 라이브러리 anki ${RES.versions.anki}로 불러와 확인`, 790, 680, { fontSize: '24px' });
    foot(); return t => { cap.render(t); sh.render(t, 0, .03); f1c.render(t, -5, -4); f2c.render(t, -5, -4); };
  } },
  // ---- 블로그 그림: 빈칸 카드 (문장 10개 → 17장) ----
  cloze: { w: 1600, h: 900, file: 'cloze.png', bg: C.mint, scene: S => {
    const cap = caption(-1, null, [['문장', '10개', '→', '*빈칸 카드 ' + RES.cloze.cards + '장*']], { x: 70, y: 46, size: 56 });
    const lst = box(70, 160, 760, 560, 'card', { padding: '20px 28px' });
    el('div', null, { fontSize: '26px', fontWeight: '900', marginBottom: '10px' }, lst, '한국사빈칸.txt (가상 문장 10개)');
    CLOZE.forEach(s => el('div', null, { fontSize: '23px', fontWeight: '800', whiteSpace: 'nowrap', lineHeight: '46px' }, lst, clzLine(s)));
    const q = flash(880, 160, 650, 260, CQ, CA, { frontTag: '앞면 · 질문 (세종대왕 가림)' }), a = flash(880, 460, 650, 260, CQ, CA);
    foot(); return t => { cap.render(t); q.render(t, -5); a.render(t, -5, -4); };
  } },
  // ---- 블로그 그림: 고쳐 다시 넣기 (기본 48개 vs 번호 고정 45개) ----
  update: { w: 1600, h: 900, file: 'update.png', bg: C.peach, scene: S => {
    const U = RES.update;
    const cap = caption(-1, null, [['고쳐', '다시', '넣으면', '→', '*번호가 중요*']], { x: 70, y: 46, size: 56 });
    const rows = WORDS.slice(0, 3).map(r => [r[0], r[1] + ' (고침)']).concat([['word0~4', '낱말 (5개 더함)']]);
    const sh = sheet(70, 170, 560, '고친 단어장', rows, { cols: [.45, .55], head: ['앞면', '뒷면'], mark: { 0: 'edit', 1: 'edit', 2: 'edit', 3: 'new' }, fs: 24 });
    const col = (x, title, n, ok, lines) => { const b = box(x, 170, 420, 560, 'card', { padding: '22px 26px', background: ok ? '#F1FBF5' : '#FFF4F2' });
      el('div', null, { fontSize: '28px', fontWeight: '900', whiteSpace: 'nowrap' }, b, title);
      el('div', null, { fontSize: '96px', fontWeight: '900', color: ok ? C.green : C.red, lineHeight: '1.2' }, b, n + '개');
      lines.forEach(s => el('div', 'mono', { fontSize: '23px', fontWeight: '800', whiteSpace: 'nowrap', lineHeight: '44px' }, b, M.esc(s))); };
    col(670, '✗ genanki 기본 번호', U.default.notes, false, ['apple · 사과', 'apple · 사과 (고침)', '→ 같은 단어 3쌍', `(원래 40 + 새 ${U.default.new})`]);
    col(1120, '✓ 번호 = 앞면 글자', U.fixed.notes, true, ['apple · 사과 (고침)', `고친 뜻 ${U.fixed.edited_now}개 바뀜`, `새 단어 ${U.fixed.new}개 더함`, '(원래 40 + 새 5)']);
    chipAt('뜻 3개 고침 + 단어 5개 더한 파일을 같은 모음집에 다시 불러온 결과', 70, 760, { fontSize: '24px' });
    foot(); return t => { cap.render(t); sh.render(t, 0, .05); };
  } },
};
