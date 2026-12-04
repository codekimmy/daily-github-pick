// Kandinsky-ImageSR-2.0 사양 체크 편 썸네일·블로그 그림 — 직접 만든 사양 카드 (제작자 영상·그림 쓰지 않음, 풍경은 도형으로 직접 그린 예시). 숫자는 data.js 의 SPEC(공식 자료)만
// thumb.html 이 scenes.js 를 먼저 읽으므로 gpuCard·bars·photoCard 도우미를 그대로 씀
const FOOT = '2026-12-05 공식 모델 카드·GitHub README 기준 · VRAM·시간은 H100 80GB 측정값 · 직접 실행하지 않음';
const foot = () => el('div', null, { position: 'absolute', right: '28px', bottom: '18px', fontSize: '20px', fontWeight: '700', color: '#666' }, null, FOOT);
const ALLB = (b, at = 0) => b.render(9, b.R.map(() => at));

const THUMBS = {
  thumb: { w: 1280, h: 720, file: 'thumbnail.jpg', bg: C.blue, scene: S => {
    el('div', null, { position: 'absolute', left: '60px', top: '40px', fontSize: '78px', fontWeight: '900', letterSpacing: '-3px', whiteSpace: 'nowrap' }, null, 'Kandinsky-ImageSR-2.0');
    const cap = caption(-1, null, [['*내 PC로*', '돌아갈까?']], { x: 60, y: 150, size: 76 });
    chip('사양 체크 · 흐린 사진 ×4 AI · 직접 실행 안 함', 60, 262, { fontSize: '26px', background: C.ink, color: '#fff' });
    gpuCard(60, 330, 600, 170, 'VRAM 9.35GiB', '×4 측정 최고 · H100 · 컴파일', 46);
    el('div', null, { position: 'absolute', left: '60px', top: '525px', fontSize: '56px', fontWeight: '900', color: C.orange, textShadow: '3px 3px 0 #141414', whiteSpace: 'nowrap' }, null, '가벼운 버전 약 6GiB');
    el('div', null, { position: 'absolute', left: '64px', top: '615px', fontSize: '26px', fontWeight: '800' }, null, '공식 최소 VRAM 표기 없음 · MIT 라이선스');
    const pc = photoCard(700, 330, 520, 300, '1024 → 4096 (×4)'); pc.ph.blur(0);
    const sm = photoCard(670, 500, 200, 120, '원래'); sm.ph.blur(4); sm.b.style.zIndex = 5; sm.lb.style.fontSize = '22px';
    const nb = M.buddy(1060, 60, .5);
    return t => { cap.render(t); nb.render(t, [{ at: 2.4, a: 'happy' }]); };
  } },
  thumbv: { w: 1080, h: 1920, file: 'thumbnail-shorts.jpg', bg: C.blue, scene: S => {
    const cap = caption(-1, null, [['흐린', '사진'], ['*4배* AI,'], ['내 PC로?']], { x: 70, y: 280, size: 96 });
    const pc = photoCard(70, 700, 940, 420, '흐림 → 선명 ×4 (직접 그린 예시)'); pc.ph.blur(0);
    gpuCard(70, 1200, 940, 200, 'VRAM 9.35GiB', '×4 측정 최고 (H100) · 가벼운 버전 약 6GiB', 58);
    el('div', null, { position: 'absolute', left: 0, right: 0, top: '1460px', textAlign: 'center', fontSize: '72px', fontWeight: '900', letterSpacing: '-3px' }, null, 'Kandinsky-ImageSR-2.0');
    chip('공식 최소 VRAM 표기 없음', 270, 1580, { fontSize: '40px', padding: '14px 30px', background: C.ink, color: '#fff' });
    const nb = M.buddy(780, 330, .62);
    return t => { cap.render(t); nb.render(t, [{ at: 2.4, a: 'happy' }]); };
  } },
  spec: { w: 1600, h: 900, file: 'spec-card.png', bg: C.blue, scene: S => {
    caption(-1, null, [['Kandinsky-ImageSR-2.0', '필요', '사양', '—', '*최소 표기 없음*,', '측정값만']], { x: 70, y: 46, size: 50 }).render(9);
    gpuCard(70, 150, 520, 190, 'NVIDIA CUDA', 'bfloat16 지원 (ComfyUI)', 44);
    const B = bars(630, 150, 900, '×4 측정 최고 VRAM (H100 80GB · 1024 입력)', SPEC.vram.map(r => [r[0], r[1], '']), { max: 12.5, rh: 66, lw: 250, fs: 26 }); ALLB(B);
    const R = [['모델 파일', `변환기 BF16 ${SPEC.disk.bf16}GiB · W4A8 ${SPEC.disk.w4a8}GiB · 전체 크기 공개된 값 없음`], ['운영체제', '공식 표기 없음 (예제에 Apple "mps" 주석 · CPU는 --device cpu 안내)'],
      ['시간 (H100)', `1024 입력 ×1 ${SPEC.time[0][2]}초 · ×2 ${SPEC.time[1][2]}초 · ×4 ${SPEC.time[2][2]}초 (컴파일 ${SPEC.time[2][3]}초)`], ['집 그래픽카드', '메모리·속도 모두 공개된 측정값 없음'], ['라이선스', 'MIT (함께 든 VAE는 Apache-2.0)']];
    R.forEach((r, i) => { const b = box(70, 520 + i * 66, 1460, 58, 'card', { display: 'flex', alignItems: 'center', gap: '24px', padding: '0 24px' }); el('div', null, { width: '230px', flex: 'none', fontSize: '23px', fontWeight: '800', color: '#666' }, b, r[0]); el('div', null, { fontSize: '23px', fontWeight: '900', whiteSpace: 'nowrap' }, b, M.esc(r[1])); });
    el('div', null, { position: 'absolute', left: '70px', top: '365px', width: '520px', fontSize: '24px', fontWeight: '800', lineHeight: '1.5' }, null, '오른쪽 막대는 80GB 서버 그래픽카드에서<br>PyTorch가 잡은 최고 메모리<br>(공식 문서 값 · 집 PC 값 아님)');
    foot(); return t => {};
  } },
};
