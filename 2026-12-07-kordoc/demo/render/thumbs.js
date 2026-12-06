// kordoc 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 docCard·textCard·fileTag·counter 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json), 그림은 img/(kordoc render 가 실제로 그린 쪽 그림) · 문서는 시연용 가상·합성 자료
const FOOT = '2026-12-07 클라우드 시연 결과 · 문서는 시연용 가상·합성 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, null, 'kordoc<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['한컴오피스 없이'], ['*HWP*를', '글로']], { x: 40, y: 30, size: 76 });
    const ft = fileTag(50, 290, 'HWP', '', { s: 1.1 }); ft.el.style.transform = 'rotate(-4deg)';
    const ar = label(235, 370, '→', 80, null, { color: C.orange });
    const tc = textCard(330, 250, 560, 400, HWPL.slice(0, 13), { band: '결재표.md · 표 ' + R.hwp_md.tables + '개', badge: 'MD', fs: 19 }); tc.draw(9, 0, 0); tc.b.style.transform = 'rotate(1.5deg)';
    const st = stamp(f2(SEC('hwp_md')) + '초', 640, 540, 64, -8);
    const p = pill('✓ 공문서 만들기 · 개인정보 가리기', true, 40, 660, 460, 46); done(p, true); p.style.fontSize = '22px';
    gname(920, 590, 76);
    const nb = M.buddy(1010, 250, .48);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['한컴오피스', '없이'], ['*HWP*를', '글로'], [f2(SEC('hwp_md')) + '초 만에']], { x: 70, y: 280, size: 96 });
    const dc = docCard(70, 680, 940, 'img/approval.png', 436 / 900, { band: '결재표.hwp (한/글 저장 문서)', badge: 'HWP', fs: 30 }); dc.draw(9); dc.b.style.transform = 'rotate(-1.5deg)';
    const tc = textCard(70, 1170, 940, 360, HWPL.slice(0, 9), { band: '결재표.md · 표 ' + R.hwp_md.tables + '개', badge: 'MD', fs: 24, fs2: 30 }); tc.draw(9, 0, 0);
    const st = stamp('표 ' + R.hwp_md.tables + '개', 700, 1400, 76, -9);
    gname(80, 1556, 92);
    const nb = M.buddy(780, 120, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1600×900: HWP → 글 ----
  hwp2md: { w: 1600, h: 900, file: 'hwp2md.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['한/글 HWP 결재표 →', '*글 ' + f2(SEC('hwp_md')) + '초*', '· 표 ' + R.hwp_md.tables + '개']], { x: 60, y: 40, size: 56 });
    const dc = docCard(60, 160, 720, 'img/approval.png', 436 / 900, { band: '결재표.hwp (kordoc가 그린 쪽)', badge: 'HWP' }); dc.draw(9);
    const tc = textCard(830, 160, 710, 560, HWPL.slice(0, 20), { band: '결재표.md · ' + R.hwp_md.md_chars + '자', badge: 'MD', fs: 19 }); tc.draw(9, 0, 0);
    const ps = ['글상자 앞 본문', '결재 구분', '검토자 서명', '협조 의견란', '결재 비고 사항'].map((s, i) => { const e = pill('✓ ' + s, true, 60 + (i % 3) * 245, 600 + Math.floor(i / 3) * 62, 232, 48); e.style.fontSize = '21px'; done(e, true); return e; });
    const hx = box(60, 760, 720, 70, 'card', { padding: '12px 22px', background: '#E2F3EA', fontSize: '26px', fontWeight: '900' }); hx.innerHTML = 'HWP → HWPX (to-hwpx) ' + f2(R.to_hwpx.sec) + '초 · ' + R.to_hwpx.bytes.toLocaleString('en-US') + '바이트';
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 메모장 글 → 공문서 ----
  generate: { w: 1600, h: 900, file: 'generate.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['메모장 글 ' + R.generate.md_lines + '줄 →', '*공문서 HWPX ' + f2(SEC('generate')) + '초*']], { x: 60, y: 40, size: 56 });
    const md = textCard(60, 160, 640, 560, MDL, { band: '안내문.md (메모장)', badge: 'MD', fs: 19, bandCol: '#FFF6D6' }); md.draw(9, 0, 0);
    label(712, 400, '→', 70, null, { color: C.orange });
    const dc = docCard(790, 160, 750, 'img/notice.png', 613 / 900, { band: '안내문.hwpx (kordoc가 그린 쪽)', badge: 'HWPX' }); dc.draw(9);
    ['✓ 가. 나. 다. 번호 자동', '✓ 표 테두리', '✓ 끝. 자동', '⚠ 표기법 1건 (물결표)'].forEach((s, i) => { const e = pill(s, i < 3, 60 + i * 300, 760, 285, 50); e.style.fontSize = '22px'; done(e, i < 3); });
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 개인정보 가리기 전·후 ----
  redact: { w: 1600, h: 900, file: 'redact.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['전화번호·이메일', '*' + RED_N + '곳 가림*', '· ' + f2(SEC('redact')) + '초']], { x: 60, y: 40, size: 56 });
    const a = docCard(60, 160, 720, 'img/notice.png', 613 / 900, { band: '원본 안내문.hwpx', badge: 'HWPX' }); a.draw(9);
    const b = docCard(820, 160, 720, 'img/notice_redact.png', 613 / 900, { band: '가린 사본 안내문_가림.hwpx', badge: 'HWPX', bandCol: '#FBE4D6' }); b.draw(9);
    [['✓ 본문 ' + RED_BODY + '곳', true], ['✓ 숨은 미리보기 글 ' + RED_PRV + '곳', true], ['✗ 이름(김하늘)은 기본으로 그대로', false]].forEach(([s, ok], i) => { const e = pill(s, ok, 60 + i * 400, 760, i === 2 ? 520 : 370, 50); e.style.fontSize = '23px'; done(e, ok); });
    foot();
    return t => cap.render(t);
  } },
  // ---- 블로그 그림: 대조 + PDF ----
  compare: { w: 1600, h: 900, file: 'compare-pdf.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['두 문서 대조', '*변경 2곳*', '· PDF는 줄 합쳐짐']], { x: 60, y: 40, size: 56 });
    const res = textCard(60, 160, 760, 300, CMP, { band: 'kordoc compare · ' + f2(SEC('compare')) + '초', fs: 25, bg: '#17181C' }); res.draw(9, 0, 0); res.rows.forEach(r => r.style.color = '#EDEDED');
    const pdf = textCard(860, 160, 680, 640, PDFL.slice(0, 16), { band: '안내문.pdf → 글 · ' + f2(SEC('pdf_md')) + '초', badge: 'PDF', fs: 19, bandCol: '#FBE4D6' });
    pdf.draw(9, 0, 0, Object.fromEntries(PDFL.slice(0, 16).map((s, i) => [i, R.pdf_md.merged_lines.includes(s) ? '#FFD6CC' : null]).filter(x => x[1])), 0);
    [['✓ 바뀐 줄: 40명 → 45명', true], ['✗ 표는 "[표] → [표]"만 표시', false], ['✓ PDF 표 칸 그대로', true], ['✗ PDF 2곳 두 줄이 한 줄로', false]].forEach(([s, ok], i) => { const e = pill(s, ok, 60, 500 + i * 70, 760, 54); e.style.fontSize = '24px'; done(e, ok); });
    foot();
    return t => cap.render(t);
  } },
};
