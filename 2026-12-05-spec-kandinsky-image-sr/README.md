# Kandinsky-ImageSR-2.0 (kandinskylab/kandinsky-image-sr) — 흐린 사진을 같은 크기로 선명하게, 또는 2배·4배로 키우는 AI, 내 PC로 돌아갈까?

> ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다.

> 📅 2026-12-05 · 🔍 **사양 체크** · Hugging Face 좋아요 653 · 지난달 내려받기 7,870회 ([모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0), 2026-12-05 확인) · GitHub ⭐ 1 · 커밋 6개 ([GitHub 페이지](https://github.com/kandinskylab/kandinsky-image-sr), 2026-12-05 확인)
> 📜 **MIT** (변환기·실행 코드, 상업적 사용 가능) + 함께 든 VAE는 **Apache-2.0** (FLUX.1-schnell에서 가져옴, 상업적 사용 가능) — [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [README License](https://github.com/kandinskylab/kandinsky-image-sr#license)
> 🔗 https://github.com/kandinskylab/kandinsky-image-sr · 모델 https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0 · 데모 https://huggingface.co/spaces/kandinskylab/Kandinsky-ImageSR-2.0-Demo

> **사양 체크** — 그래픽카드(GPU)가 필요한 사진 키우기(초해상도) AI라, 실행 대신 "내 PC로 돌아가는지"를 공식 자료로 정리했습니다.
> **이걸로 할 수 있는 것** (공식 모델 카드·README에 적힌 기능 기준, 직접 확인하지 않음)
> 1. 오래된 휴대폰 사진처럼 **흐릿한 사진을 크기 그대로 더 선명하게**(×1) 다듬는다
> 2. 작은 사진을 **2배·4배로 키워** 인쇄·배경 화면용 큰 사진을 만든다 (1024픽셀 → 4096픽셀)
> 3. **창의성 0~8단계**를 골라, 글씨가 있는 사진은 낮게(원본 지키기), 풍경은 높게 맞춘다

![Kandinsky-ImageSR-2.0 필요 사양 카드: NVIDIA CUDA 그래픽카드(bfloat16 지원), H100 80GB에서 잰 ×4 최고 VRAM BF16 기본 11.22GiB · BF16 컴파일 9.35GiB · W4A8 ConvRot 5.96GiB · GGUF Q8_0 5.92GiB, 모델 파일 변환기 7.39GiB · W4A8 2.13GiB, 운영체제 공식 표기 없음, H100 시간 ×1 0.327초 · ×2 2.86초 · ×4 7.96초, 집 그래픽카드 측정값 없음, MIT 라이선스](media/spec-card.png)

## 한 줄 요약
Kandinsky 5 계열 변환기(4B, 40억 개 숫자)를 쓴 **사진 초해상도 AI**입니다. 모델 하나로 **×1(같은 크기로 선명하게)·×2·×4**를 하고, 공식 측정(H100 80GB, 1024×1024 입력)으로 ×4에 **그래픽카드 메모리 9.35GiB(최적화) ~ 11.22GiB(기본)** 를 썼으며, **가벼운 버전은 약 5.9GiB** 였습니다. **공식 '최소 VRAM' 표기와 집 그래픽카드 측정값은 없습니다.**

## 비유로 이해하기 — 모자이크를 한 조각씩 복원해 붙이기
- 이 AI는 큰 사진을 한 번에 그리지 않고 **1024픽셀짜리 조각(타일)** 으로 나눠 하나씩 그립니다(README: "The model processes 1024-pixel output tiles").
- 조각끼리 겹친 곳은 **부드럽게 섞어(Hanning 창)** 이음매를 숨깁니다. 모자이크를 한 조각씩 복원해 다시 붙이는 것과 비슷합니다.
- 그래서 결과 사진이 4096픽셀, 8192픽셀로 커져도 한 번에 그리는 건 조각 단위입니다. 다만 조각 수가 늘어나니 **시간은 늘어납니다**(아래 속도 표).

## 왜 뜨고 있나
- Hugging Face 트렌딩에 올랐고, 모델 카드 기준 **좋아요 653 · 지난달 내려받기 7,870회**입니다(2026-12-05 확인). GitHub 저장소는 별 1개로 아직 조용하고, 화제는 Hugging Face 쪽입니다.
- 같은 모델로 ×1·×2·×4를 모두 하고, **가벼운 버전 3종(GGUF Q8_0 · INT8 ConvRot · W4A8 ConvRot)** 과 **ComfyUI 노드**까지 처음부터 함께 공개한 점이 눈에 띕니다. 동영상용은 **Kandinsky 6.0 Video Super-Resolution**으로 따로 공개되어 있습니다(README).

## 필요 사양 (공식 자료 기준)
> **읽는 법** — 공식 자료에는 **"최소 VRAM" 표기가 없습니다.** 아래 메모리 숫자는 모두 **H100 80GB(서버용 그래픽카드)** 에서 1024×1024 사진을 넣고 잰 **PyTorch 최고 할당량**입니다. 집 그래픽카드에서는 운영체제·다른 프로그램 몫이 더 필요할 수 있고, W4A8 모델 카드도 "소비자용 그래픽카드 결과는 실행 방식·출력 크기·남은 VRAM에 따라 다르다"고 적고 있습니다.

| 항목 | 내용 | 출처 |
|---|---|---|
| 최소 VRAM | **공식 '최소 VRAM' 표기 없음** | [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [GitHub README](https://github.com/kandinskylab/kandinsky-image-sr) |
| 측정 VRAM (원래 파일 BF16, ×4) | 기본 실행 **11.22GiB** · 최적화(컴파일) **9.35GiB** (×1 기본 실행 10.97GiB) | [docs/optimizations.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/docs/optimizations.md#native-resolution-release) · [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [W4A8 모델 카드 표](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-W4A8-ConvRot) |
| 측정 VRAM (가벼운 버전, ×4) | **GGUF Q8_0 5.92GiB** (컴파일) · **W4A8 ConvRot 5.96GiB** (기본 실행, 할당기 예약은 7.06GiB) | [comfyui/README.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/comfyui/README.md) · [W4A8 모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-W4A8-ConvRot) |
| 그래픽카드 | 설치 안내가 **CUDA용 PyTorch** 기준(예: cu128) → NVIDIA 그래픽카드가 바탕. ComfyUI 노드는 **"native bfloat16을 지원하는 CUDA 그래픽카드"** 필요. 특정 제품 권장 표기 없음 | [README Install](https://github.com/kandinskylab/kandinsky-image-sr#install) · [comfyui/README.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/comfyui/README.md) |
| 저장 공간(모델 파일 크기) | 원래 파일 변환기(transformer) **7.39GiB** · W4A8 변환기 파일 **2.13GiB(2.28GB)** · VAE 등을 합친 **전체 크기는 공개된 값 없음** | [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [W4A8 모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-W4A8-ConvRot) |
| 운영체제 | **공식 표기 없음**. 모델 카드 예제 코드에 Apple 기기용 `"mps"` 주석 한 줄, FlashAttention-2 추가 설치만 "Linux with CUDA"로 안내 | [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [README](https://github.com/kandinskylab/kandinsky-image-sr#flashattention-2-optional) |
| 생성 시간 (H100 80GB, 1024×1024 입력) | 기본 실행 **×1 0.327초 · ×2 2.86초 · ×4 7.96초** / 최적화(컴파일+FlashAttention-3) **0.172 · 1.46 · 4.04초** / GGUF Q8_0 컴파일 0.178 · 1.52 · 4.25초 (세 번 중간값, PNG 저장 시간 제외). 2048² → 8192²(×4): H100 1장 **19.56초** · 2장 11.88초. **집 그래픽카드 시간: 공개된 측정값 없음** | [README H100 inference time](https://github.com/kandinskylab/kandinsky-image-sr#h100-inference-time) |
| 하는 일 | ×1(같은 크기로 선명하게) · ×2 · ×4, 창의성 **0~8**(기본 4, 글씨·세밀한 부분은 낮게 권장), 출력 **1024픽셀 조각** 단위 처리 | [README Inference](https://github.com/kandinskylab/kandinsky-image-sr#inference) |
| 모델 크기 | **4B**(40억 개 숫자) | [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) |

## 가벼운 버전·설정 (공식 자료 기준)
- **GGUF Q8_0**: 숫자를 8비트로 줄여 담은 버전입니다. ×4 측정 최고 VRAM **5.92GiB**(H100, 컴파일), 시간은 4.25초로 원래 파일 컴파일(4.04초)과 비슷했습니다. ([comfyui/README.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/comfyui/README.md))
- **W4A8 ConvRot**: 가중치를 4비트로 담은 버전입니다. ×4 측정 최고 **5.96GiB**, 파일 **2.13GiB**. 같은 조건에서 ×4가 BF16 **8.13초 → 10.52초**로 조금 느렸습니다. ([W4A8 모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-W4A8-ConvRot))
- **INT8 ConvRot**: ComfyUI 노드 0.1.1 이상과 Comfy Kitchen 0.2.42 이상이 필요합니다. 메모리 숫자는 이 글에서 확인하지 못했습니다. ([comfyui/README.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/comfyui/README.md))
- **CPU 모드**: README에 "BF16 묶음으로 CPU 추론을 하려면 `--device cpu`를 붙인다"는 안내가 있습니다. **CPU 속도는 공개된 측정값 없음.**
- **ComfyUI**: ComfyUI Manager에서 "Kandinsky ImageSR 2.0"을 찾아 설치하고, 예시 작업 흐름(workflow) 파일을 엽니다.

## 설치 없이 써 보는 법
- **공식 Hugging Face Space 데모**: https://huggingface.co/spaces/kandinskylab/Kandinsky-ImageSR-2.0-Demo — 제작팀(kandinskylab)이 올린 데모이며, README 맨 위 'HF Demo' 단추가 이곳을 가리킵니다. 사진을 올리고 ×1·×2·×4와 창의성(0~8)을 고르는 화면입니다.
- 페이지에 **ZeroGPU(여럿이 나눠 쓰는 그래픽카드)** 로 돌아간다고 표시되어 있어, 사용량이 많을 때는 기다리거나 사용 한도가 있을 수 있습니다 [추정 — 한도 숫자는 확인하지 않음].
- 올린 사진은 외부 서버로 보내집니다. **개인 사진·얼굴 사진은 올리기 전에 한 번 더 생각**하시기 바랍니다.
- 설치가 필요한 길: GitHub의 [노트북 예제](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/notebooks/inference_example.ipynb) · ComfyUI 노드 · `pip install git+https://github.com/kandinskylab/kandinsky-image-sr.git`

## 라이선스
| 구분 | 내용 | 출처 |
|---|---|---|
| 변환기(transformer)·실행 코드 | **MIT** — 상업적 사용 가능한 공개 라이선스 (저작권·라이선스 표시는 남겨야 함) | [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [README License](https://github.com/kandinskylab/kandinsky-image-sr#license) |
| 함께 든 VAE | **Apache-2.0** — `black-forest-labs/FLUX.1-schnell`에서 가져옴 | [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) |

> 위 정리는 법률 자문이 아닙니다. 실제 사업에 쓰기 전에는 라이선스 원문을 확인하시기 바랍니다.

## 내 사양 확인법 (Windows)
1. **Ctrl + Shift + Esc** → 작업 관리자 → **성능** 탭 → **GPU** → '전용 GPU 메모리' 숫자가 VRAM입니다. GPU 이름에 NVIDIA가 있는지도 봅니다.
2. NVIDIA 그래픽카드라면 명령 프롬프트(cmd)에 `nvidia-smi` → `… MiB / 전체MiB`처럼 나오는 뒤 숫자가 전체 VRAM입니다.
3. 공식 측정값과 비교: ×4 원래 파일 **9.35~11.22GiB**, 가벼운 버전 **약 5.92~5.96GiB** (모두 H100에서 잰 값, 집 PC에서는 여유가 더 필요할 수 있음)

## 이 모델이 맞는 사람 / 아닌 사람
- **맞는 사람**: 메모리 여유가 있는 NVIDIA 그래픽카드로 오래된 사진·작은 그림을 크게 뽑고 싶은 사람, ComfyUI를 이미 쓰는 사람
- **메모리가 작다면**: 가벼운 버전(약 6GiB 측정)이나 Space 데모로 먼저 결과를 보는 것을 권합니다
- **아닌 경우**: 원본과 똑같아야 하는 기록용 사진(증명·자료 사진 등) — AI가 원래 없던 세부를 그려 넣을 수 있습니다 [추정, 창의성 단계가 있는 생성형 방식이라서]

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다. 필요 사양은 **2026-12-05에 공식 Hugging Face 모델 카드·GitHub README·docs/optimizations.md·comfyui/README.md를 기준으로 정리**한 것이며, 운영자가 검증한 값이 아닙니다. 메모리·속도는 H100 80GB에서 잰 공식 값이고, 버전·설정·사진 크기·내 PC 환경에 따라 다를 수 있습니다.
- 별 수·좋아요·버전·기능·라이선스는 작성 시점 기준이며 바뀔 수 있습니다. 사용 전에 공식 GitHub 저장소와 모델 카드를 꼭 확인하시기 바랍니다.
- 이 채널은 kandinskylab과 관련이 없고, 광고·제휴가 아닙니다. 프로그램과 모델은 제작자의 라이선스를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·모델 페이지에서만 받으시기 바랍니다.
- AI로 키운 사진에는 원본에 없던 세부가 생길 수 있으니 기록·증명용으로 쓰지 마시고, 다른 사람의 사진·저작물은 권리를 확인한 뒤 쓰시기 바랍니다. 라이선스 정리는 법률 자문이 아닙니다.

## 만든 파일
| 파일 | 내용 |
|---|---|
| `blog.md` · `youtube-long.md` · `shorts.md` | 티스토리 글 · 롱폼 대본 · 숏폼 대본 |
| `narration-long.txt` · `narration-shorts.txt` (+ `-text.txt`) | 음성용 대본 (구간 시간 + 한글 읽기 / 문장만, 시간은 어림값) |
| `media/spec-card.png` | 직접 만든 사양 카드 (블로그 그림) |
| `media/thumbnail.jpg` · `media/thumbnail-shorts.jpg` | 직접 만든 사양 카드 썸네일 (풍경 사진은 도형으로 직접 그린 예시) |
| `demo/render/scenes.js` | 롱폼 16개 장·숏폼 5장면 사양 카드·막대·조각 그리기 애니메이션 장면 코드 (모션 스타일 + 냥봇). **mp4는 영상 제작 단계에서 렌더링**(GitHub 저장소에 커밋하지 않음) |
| `demo/` | 영상·썸네일 만드는 코드 (`demo/README.md`) — 제작자 영상·그림은 쓰지 않음 |
