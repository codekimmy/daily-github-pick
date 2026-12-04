// 공식 자료 값 (2026-12-05 확인) — 영상·썸네일 숫자는 여기서만 가져옴. 직접 실행·측정한 값 아님
// HF 모델 카드 https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0 (4B · 디스크 7.39GiB · 컴파일 ×4 최고 9.35GiB · MIT · 좋아요 653 · 지난달 내려받기 7,870)
// GitHub README https://github.com/kandinskylab/kandinsky-image-sr (H100 시간 표 · 창의성 0~8 · 1024 타일 · CPU 안내 · 라이선스 · 별 1)
// docs/optimizations.md (BF16 eager ×4 11.22GiB) · comfyui/README.md (GGUF Q8_0 ×4 5.92GiB · CUDA bf16 그래픽카드) · W4A8 ConvRot 모델 카드 (×4 5.96GiB · 파일 2.13GiB)
const SPEC = {
  checked: '2026-12-05', stars: 1, likes: 653, dl: 7870, params: '4B',
  // ×4 측정 최고 VRAM (H100 80GB · 1024×1024 입력 · PyTorch가 잡은 최고 메모리) — [이름, GiB, 설명]
  vram: [['BF16 기본', 11.22, '원래 파일 · 컴파일 없음'], ['BF16 컴파일', 9.35, '모델 카드 대표 값'], ['W4A8 ConvRot', 5.96, '4비트 가벼운 버전'], ['GGUF Q8_0', 5.92, '8비트 가벼운 버전']],
  x1Vram: 10.97,                                    // W4A8 카드 표: BF16 ×1 최고 할당 10.97GiB
  disk: { bf16: 7.39, w4a8: 2.13 },                 // 변환기(transformer) 파일만 — VAE·전체 크기는 공개된 값 없음
  // H100 80GB · 1024×1024 입력 · 세 번 측정 중간값 · PNG 저장 시간 뺌 (GitHub README 표)
  time: [['×1', '1024×1024', 0.327, 0.172, 0.178], ['×2', '2048×2048', 2.86, 1.46, 1.52], ['×4', '4096×4096', 7.96, 4.04, 4.25]],
  big: { one: 19.56, two: 11.88 },                  // 2048² → 8192² ×4, H100 1장 / 2장
  creativity: [0, 8, 4], tile: 1024,
  light: ['GGUF Q8_0', 'INT8 ConvRot', 'W4A8 ConvRot', 'TorchAO FP8'],
};
