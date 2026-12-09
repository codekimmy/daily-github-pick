// EasyOCR 썸네일·블로그 그림 — 모션 스타일 (tools/motion/README.md 10장)
// thumb.html 이 scenes.js 를 먼저 읽으므로 imgCard·ocrCard·fileTag·batchRow 같은 도우미를 그대로 씀
// 숫자는 data.js 의 RES(= demo/results.json), 그림은 img/(시연용 가상 자료)
const FOOT = '2026-12-10 클라우드 시연 결과 · 캡처·사진은 시연용 가상 자료';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const gname = (x, y, s) => el('div', null, { position: 'absolute', left: x + 'px', top: y + 'px', fontSize: s + 'px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, null, 'EasyOCR<span style="color:#FF5A1F">.</span>');
const done = (e, ok) => pillRender(e, 9, 0, ok);
const THUMBS = {
  // ---- 롱폼 썸네일 1280×720: 캡처 → 글 ----
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['캡처 속', '*글자*를'], ['그대로 복사']], { x: 40, y: 26, size: 80 });
    const ic = imgCard(50, 250, 230, IMGS[0], 1280 / 720, { band: '캡처.png', badge: 'PNG', badgeCol: TAGC.PNG, fs: 18 }); ic.b.style.transform = 'rotate(-4deg)';
    const ar = label(300, 420, '→', 80, null, { color: C.orange });
    const oc = ocrCard(400, 250, 560, 430, '가상_단톡방공지.png', { band: '캡처.txt · 10줄', fs: 23, lh: 34 }); oc.draw(9, 0, 0, 1e9, { 5: '#D8F3E3' }, 0); oc.b.style.transform = 'rotate(1.5deg)';
    const st = stamp(f1(NOTICE.sec) + '초', 700, 110, 64, -8);
    gname(960, 600, 66);
    const nb = M.buddy(1010, 250, .48);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'point', dir: 'left' }]); };
  } },
  // ---- 숏폼 썸네일 1080×1920 (글자는 위아래 250px 안쪽) ----
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['캡처 10장', '속'], ['*글자*를', '한 번에'], [f1(TOOLSEC) + '초']], { x: 70, y: 280, size: 96 });
    const br = batchRow(70, 700, 940, 3, {}); br.draw(9, 0, 0, 0);
    const tags = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const g = fileTag(70 + i * 92, 1460, 'TXT', '', { s: .55 }); g.show(9, 0); return g; });
    const st = stamp(OK_SL + '/' + SL.chars + '자', 620, 1300, 70, -9);
    gname(80, 1580, 92);
    const nb = M.buddy(780, 120, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'nod' }]); };
  } },
  // ---- 블로그 그림 1600×900: 공지 캡처 → 글 ----
  notice: { w: 1600, h: 900, file: 'notice.png', bg: C.beige, scene: S => {
    const cap = caption(-1, null, [['가상 단톡방 공지 캡처 →', '*글 10줄 ' + f1(NOTICE.sec) + '초*', '· 133자 중 ' + (NOTICE.truth_chars - NOTICE.missing) + '자 그대로']], { x: 60, y: 40, size: 50 });
    const ic = imgCard(60, 150, 360, IMGS[0], 1280 / 720, { band: '가상_단톡방공지.png', badge: 'PNG', badgeCol: TAGC.PNG, fs: 19 });
    const oc = ocrCard(480, 150, 1060, 600, '가상_단톡방공지.png', { band: '가상_단톡방공지.txt (틀린 글자 빨강)', fs: 32, lh: 52 }); oc.draw(9, 0, 0, 0, { 5: '#D8F3E3' }, 0);
    const p1 = pill('✓ 계좌번호 그대로', true, 480, 780, 330), p2 = pill('✗ 납부→남부 · 여부는→여부튼 · 댓글→대글', false, 840, 780, 700); done(p1, true); done(p2, false);
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 관리비 안내문 사진 → 글 (표 순서) ----
  bill: { w: 1600, h: 900, file: 'bill.png', bg: '#ECE6F7', scene: S => {
    const cap = caption(-1, null, [['휴대폰으로 찍은 가상 관리비 안내문 →', '*163자 중 ' + (BILL.truth_chars - BILL.missing) + '자*', '그대로']], { x: 60, y: 40, size: 50 });
    const ic = imgCard(60, 150, 470, IMGS[1], 1500 / 1125, { band: '가상_관리비안내문.jpg', badge: 'JPG', badgeCol: TAGC.JPG, fs: 19 }); ic.b.style.transform = 'rotate(-2deg)';
    const L = OUT['가상_관리비안내문.jpg'];
    const amt = {}; [2, 4, 6, 8, 10, 12].forEach(i => amt[i] = '#FFE9A8');
    const a = ocrCard(590, 150, 460, 640, null, { lines: L.slice(0, 13), band: '읽은 글 ①', fs: 24, lh: 43 }); a.draw(9, 0, 0, 0, amt, 0);
    const b = ocrCard(1080, 150, 460, 640, null, { lines: L.slice(13), band: '②', fs: 24, lh: 43 }); b.draw(9, 0, 0, 0, { 0: '#FFE9A8', 2: '#FFE9A8', 3: '#FBC9B8', 8: '#FBC9B8' }, 0);
    const p = pill('표는 금액(노랑)이 항목 이름보다 먼저 · 합계 257,100원은 두 조각(분홍)', false, 590, 810, 950); done(p, false); p.style.fontSize = '22px';
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 강의 캡처 10장 (시간·정확도·Tesseract 비교) ----
  batch: { w: 1600, h: 900, file: 'batch.png', bg: C.mint, scene: S => {
    const cap = caption(-1, null, [['가상 강의 캡처 10장 →', '*글 파일 10개 ' + f1(TOOLSEC) + '초*']], { x: 60, y: 40, size: 54 });
    const br = batchRow(60, 150, 760, 5, {}); br.draw(9, 0, 0, 0);
    const tb = box(880, 150, 660, 260, 'card', { padding: '0' });
    label(26, 18, '10장 걸린 시간', 28, tb, { color: '#555' });
    [['예제 파일 (한 번에)', TOOLSEC, C.green], ['명령 10번', SL.total_sec, '#C9C0AE']].forEach(([n, v, col], i) => { label(26, 80 + i * 86, n, 26, tb); el('div', null, { position: 'absolute', left: '270px', top: (74 + i * 86) + 'px', height: '50px', width: (v * 3.2) + 'px', background: col, border: '3px solid #141414', borderRadius: '10px' }, tb); label(280 + v * 3.2, 80 + i * 86, f1(v) + '초', 28, tb); });
    const ts = box(60, 470, 1480, 300, 'card', { padding: '0' });
    label(26, 18, '그대로 나온 글자 (' + SL.chars + '자 중)', 28, ts, { color: '#555' });
    [['EasyOCR', OK_SL, C.green], ['Tesseract 기본 설정', OK_TS, '#C9C0AE']].forEach(([n, v, col], i) => { label(26, 86 + i * 100, n, 30, ts); el('div', null, { position: 'absolute', left: '340px', top: (78 + i * 100) + 'px', height: '60px', width: (v * 2.6) + 'px', background: col, border: '3px solid #141414', borderRadius: '10px' }, ts); label(355 + v * 2.6, 88 + i * 100, v + '자', 32, ts); });
    const p = pill('틀린 글자 ' + SL.missing + '자 · 엑셀→액설 · 셀→실', false, 60, 790, 600); done(p, false);
    foot(); return t => cap.render(t);
  } },
  // ---- 블로그 그림: 안 되는 경우 ----
  fail: { w: 1600, h: 900, file: 'fail.png', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['아주 작은 캡처', '*' + (40 - SMALL.missing) + '/40자*', '· 누운 사진', '*0/40자*']], { x: 60, y: 40, size: 54 });
    const sm = imgCard(60, 150, 440, IMGS[2], 60 / 180, { band: '180×60 픽셀 캡처', fs: 20, pixel: true });
    const so = ocrCard(60, 370, 440, 200, '가상_작은글씨.png', { band: '읽은 글', fs: 22, lh: 40, fs2: 22 }); so.draw(9, 0, 0, 0);
    const bg = imgCard(540, 150, 440, IMGS[4], 300 / 900, { band: '같은 글 원래 크기', fs: 20 });
    const bo = ocrCard(540, 370, 440, 200, '가상_택배문자.png', { band: '읽은 글 · 40/40', fs: 22, lh: 40, fs2: 22 }); bo.draw(9, 0, 0, 0);
    const ro = imgCard(1030, 150, 130, IMGS[3], 900 / 300, { band: '누운', fs: 18 });
    const rt = ocrCard(1190, 150, 350, 430, '가상_누운사진.png', { band: '읽은 글 · 0/40', fs: 24, lh: 46, fs2: 22, bandCol: '#FBC9B8', badgeCol: C.red }); rt.draw(9, 0, 0, 0);
    const p1 = pill('→ 화면을 키워 다시 캡처', true, 60, 640, 440), p2 = pill('→ 사진 앱에서 바로 세워 저장', true, 540, 640, 480); done(p1, true); done(p2, true);
    const p3 = pill('손글씨는 시연하지 않음', false, 1030, 640, 510); done(p3, false);
    foot(); return t => cap.render(t);
  } },
};
