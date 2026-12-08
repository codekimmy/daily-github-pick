// h3-ncnn-vulkan 사양 체크 편 썸네일·블로그 그림 — 직접 만든 사양 카드 (제작자 영상·그림 쓰지 않음). 숫자는 data.js 의 SPEC(공식 README)만
// thumb.html 이 scenes.js 를 먼저 읽으므로 gpuCard·ladder·diskBar 도우미를 그대로 씀
const FOOT = '2026-12-02 공식 GitHub README 기준 · 메모리는 README의 추정 사용 계획값 · 직접 실행하지 않음';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
function exCard(x, y, w, h, fs = 34, title = '모델 라이선스 제외 지역') { const b = box(x, y, w, h, 'card', { padding: '24px 28px' }); el('div', null, { fontSize: (fs - 6) + 'px', fontWeight: '900' }, b, title);
  SPEC.excluded.forEach((n, i) => el('div', 'chip', { position: 'absolute', left: (28 + (i % 2) * (w * .55)) + 'px', top: (74 + Math.floor(i / 2) * (fs * 2.3)) + 'px', fontSize: fs + 'px', padding: '12px 24px', background: n === '대한민국' ? C.red : '#fff', color: n === '대한민국' ? '#fff' : C.ink }, b, '✗ ' + n)); return b; }
const ALL = (l, at = 0) => l.render(9, l.R.map(() => at));

const THUMBS = {
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.blue, scene: S => {
    el('div', null, { position: 'absolute', left: '60px', top: '40px', fontSize: '92px', fontWeight: '900', letterSpacing: '-3px' }, null, 'h3-ncnn-vulkan');
    const cap = caption(-1, null, [['*내 PC로*', '돌아갈까?']], { x: 60, y: 165, size: 76 });
    chip('사양 체크 · 영상+소리 AI · 직접 실행 안 함', 60, 275, { fontSize: '26px', background: C.ink, color: '#fff' });
    gpuCard(60, 345, 580, 170, 'VRAM 1.4GiB부터', 'README 사용 계획값(추정) · 작은 영상', 44);
    el('div', null, { position: 'absolute', left: '60px', top: '540px', fontSize: '60px', fontWeight: '900', color: C.orange, textShadow: '3px 3px 0 #141414' }, null, `대신 파일 약 ${SPEC.diskT2VA}GB`);
    el('div', null, { position: 'absolute', left: '64px', top: '635px', fontSize: '26px', fontWeight: '800' }, null, `한 단계 ${SPEC.bench.rx}초 (RX 9060 XT) · 기본 ${SPEC.steps}단계`);
    exCard(690, 345, 540, 230, 30);
    const st = stamp('한국 제외', 820, 600, 48, -8);
    const nb = M.buddy(1060, 70, .5);
    return t => { cap.render(t); st.render(t, 0); nb.render(t, [{ at: 2.4, a: 'oops' }]); };
  } },
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['영상', 'AI를'], ['그래픽카드'], ['*1.4GiB*로?']], { x: 70, y: 280, size: 96 });
    gpuCard(70, 720, 940, 220, 'VRAM 1,408MiB', 'README 사용 계획값(추정) · 640×352 · 2.33초', 58);
    const D = diskBar(70, 980, 940, '대신 모델 파일 (README)', [[SPEC.diskT2VA, C.orange, '기본 약 128GB']], 140, 220); D.render(9, [0], () => `약 ${SPEC.diskT2VA}GB`);
    el('div', null, { position: 'absolute', left: 0, right: 0, top: '1250px', textAlign: 'center', fontSize: '96px', fontWeight: '900', letterSpacing: '-3px' }, null, 'h3-ncnn-vulkan');
    chip('라이선스 제외 지역: 대한민국', 210, 1400, { fontSize: '40px', padding: '14px 30px', background: C.red, color: '#fff' });
    const nb = M.buddy(780, 330, .62);
    return t => { cap.render(t); nb.render(t, [{ at: 2.4, a: 'look' }]); };
  } },
  spec: { w: 1600, h: 900, file: 'spec-card.png', bg: C.blue, scene: S => {
    caption(-1, null, [['h3-ncnn-vulkan', '필요', '사양', '—', '*VRAM은*', '작게,', '*파일은*', '크게']], { x: 70, y: 46, size: 52 }).render(9);
    gpuCard(70, 150, 560, 190, 'Vulkan GPU', '+ 드라이버 필요 (README)', 46);
    const L = ladder(680, 150, 850, SPEC.ladder, { rh: 66, lw: 290, fs: 25 }); ALL(L);
    const R = [['저장 공간 (모델 파일)', `글 → 영상 약 ${SPEC.diskT2VA}GB · 첫·끝 장면 +약 ${SPEC.addFL2VA}GB · 참고 +약 ${SPEC.addRef2VA}GB · 전체 약 ${SPEC.diskAll}GB`], ['+ 임시 공간', '디스크에서 꺼내 쓰는 폴더에 수십 GiB 여유'], ['운영체제', 'Windows x86-64 · Linux x86-64(glibc 2.28+) · macOS universal'], ['속도 (README 벤치마크)', `832×480 · 124장 한 단계: RX 9060 XT ${SPEC.bench.rx}초 · RTX 3060 ${SPEC.bench.rtx}초 · 전체 시간 측정값 없음`]];
    R.forEach((r, i) => { const b = box(70, 578 + i * 66, 1460, 58, 'card', { display: 'flex', alignItems: 'center', gap: '24px', padding: '0 24px' }); el('div', null, { width: '290px', flex: 'none', fontSize: '23px', fontWeight: '800', color: '#666' }, b, r[0]); el('div', null, { fontSize: '23px', fontWeight: '900', whiteSpace: 'nowrap' }, b, M.esc(r[1])); });
    el('div', null, { position: 'absolute', left: '70px', top: '365px', width: '560px', fontSize: '24px', fontWeight: '800', lineHeight: '1.5' }, null, '오른쪽 VRAM은 README 표의 추정 사용 계획값<br>(운영체제·드라이버 몫은 따로,<br>RAM은 계획값보다 더 쓸 수 있음)<br>공식 "최소 VRAM" 표기는 없음');
    foot(); return t => {};
  } },
  license: { w: 1600, h: 900, file: 'license.png', bg: C.peach, scene: S => {
    caption(-1, null, [['코드는', 'Apache-2.0,', '모델', '파일은', '제외', '지역에', '*대한민국*']], { x: 70, y: 46, size: 52 }).render(9);
    const a = box(70, 160, 700, 200, 'card', { padding: '28px', background: C.mint }); el('div', null, { fontSize: '28px', fontWeight: '800', color: '#666' }, a, '프로그램 코드 (GitHub 저장소)'); el('div', null, { fontSize: '52px', fontWeight: '900', marginTop: '8px' }, a, '✓ Apache-2.0');
    const b = box(70, 390, 700, 360, 'card', { padding: '28px' }); el('div', null, { fontSize: '28px', fontWeight: '800', color: '#666' }, b, '모델 파일 (README 안내)'); el('div', null, { fontSize: '44px', fontWeight: '900', lineHeight: '1.25', marginTop: '6px' }, b, 'MiniMax H3<br>Community License');
    el('div', null, { fontSize: '24px', fontWeight: '700', color: '#444', marginTop: '18px', lineHeight: '1.6' }, b, '제외 지역 내용은 2026-11-25 같은 라이선스 원문<br>(Pika-H3-Flex 사본)에서 확인 · 이번에는<br>MiniMax-H3 원문 페이지를 열지 못함 → 받기 전 확인');
    exCard(830, 160, 700, 330, 36, '제외 지역 (Excluded Territories)');
    const st = stamp('한국 제외 → 허가 필요', 900, 540, 46, -6);
    el('div', null, { position: 'absolute', left: '830px', top: '660px', width: '700px', fontSize: '26px', fontWeight: '800', lineHeight: '1.5' }, null, '권한은 제외 지역 밖에서만 주어짐<br>법률 판단은 전문가 확인');
    foot(); return t => { st.render(t, 0); };
  } },
};
