<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 사양 체크 편 (폴더 이름에 -spec-): 직접 실행하지 않음, 공식 자료 기준 -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → Kandinsky-ImageSR-2.0 사양 체크 썸네일: 'VRAM 9.35GiB ×4 측정 최고 H100 컴파일' 그래픽카드 카드, '가벼운 버전 약 6GiB', 공식 최소 VRAM 표기 없음·MIT 라이선스, 흐린 원래 풍경 그림과 선명하게 4배로 키운 풍경 그림(직접 그린 예시)
spec-card.png → Kandinsky-ImageSR-2.0 필요 사양 카드: NVIDIA CUDA 그래픽카드(bfloat16 지원), H100 80GB에서 잰 ×4 최고 VRAM BF16 기본 11.22GiB · BF16 컴파일 9.35GiB · W4A8 ConvRot 5.96GiB · GGUF Q8_0 5.92GiB 막대, 모델 파일 변환기 7.39GiB · W4A8 2.13GiB, 운영체제 공식 표기 없음, H100 시간 ×1 0.327초 · ×2 2.86초 · ×4 7.96초, 집 그래픽카드 측정값 없음, MIT 라이선스
-->
# Kandinsky-ImageSR-2.0 사양 체크 — 흐린 사진 4배 AI, 내 PC로 돌아갈까 (필요 VRAM·가벼운 버전·설치 없이 써 보는 법)

> ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다.

> **한 줄 요약** — 흐린 사진을 같은 크기로 선명하게 하거나 2배·4배로 키우는 AI입니다. **공식 '최소 VRAM' 표기는 없고**, 서버용 그래픽카드(H100 80GB)에서 ×4에 **9.35~11.22GiB**를 썼으며, **가벼운 버전은 약 5.9GiB**였습니다. 설치 없이 써 보는 **공식 Hugging Face 데모**가 있습니다.
> 🔍 사양 체크 · Hugging Face 좋아요 653 (2026-12-05 확인) · MIT (VAE는 Apache-2.0)

> **사양 체크** — 실행 대신 공식 자료로 "내 PC로 돌아가는지"를 정리했습니다.
> **이걸로 할 수 있는 것** (공식 모델 카드·README 기준)
> 1. 흐릿한 사진을 **크기 그대로 더 선명하게** 다듬는다
> 2. 작은 사진을 **2배·4배로 키워** 인쇄·배경 화면용으로 만든다
> 3. **창의성 0~8단계**로 원본을 얼마나 지킬지 고른다

[이미지: thumbnail.jpg | 대체 텍스트: Kandinsky-ImageSR-2.0 사양 체크 썸네일: 'VRAM 9.35GiB ×4 측정 최고 H100 컴파일' 그래픽카드 카드, '가벼운 버전 약 6GiB', 공식 최소 VRAM 표기 없음·MIT 라이선스, 흐린 원래 풍경 그림과 선명하게 4배로 키운 풍경 그림(직접 그린 예시)]

## 목차
1. Kandinsky-ImageSR-2.0이란 무엇입니까?
2. 비유로 쉽게 이해하기 — 모자이크를 한 조각씩 복원하기
3. 필요 사양 (공식 자료)
4. 가벼운 버전
5. 설치 없이 써 보는 법 · 내 사양 확인법
6. 자주 묻는 질문

## 1. Kandinsky-ImageSR-2.0이란 무엇입니까?
Kandinsky-ImageSR-2.0(칸딘스키 이미지 에스알 2.0)은 kandinskylab이 공개한 **사진 초해상도(작은 사진을 크고 선명하게 만드는) AI**입니다. 모델 하나로 세 가지를 합니다.

- **×1**: 크기는 그대로, 더 선명하게
- **×2 · ×4**: 1024픽셀 사진을 2048픽셀·4096픽셀로
- **창의성 0~8**(기본 4): README는 "글씨나 지키고 싶은 세밀한 부분이 있으면 낮은 단계를 고르라"고 안내합니다

모델 크기는 **4B(40억 개 숫자)** 이고, Diffusers에 들어 있는 Kandinsky 5 변환기를 씁니다. Hugging Face 모델 카드 기준 **좋아요 653, 지난달 내려받기 7,870회**입니다(2026-12-05 확인). GitHub 저장소는 별 1개로 아직 조용합니다. 동영상을 키우는 모델은 **Kandinsky 6.0 Video Super-Resolution**으로 따로 공개되어 있습니다.

## 2. 비유로 쉽게 이해하기 — 모자이크를 한 조각씩 복원하기
이 AI는 큰 사진을 한 번에 그리지 않습니다. **1024픽셀짜리 조각(타일)** 으로 나눠 하나씩 그리고, 조각끼리 겹친 곳은 **부드럽게 섞어** 이음매를 숨깁니다. 깨진 모자이크를 한 조각씩 복원해 다시 붙이는 것과 비슷합니다.

그래서 결과가 4096픽셀, 8192픽셀로 커져도 한 번에 그리는 건 조각 단위입니다. 대신 조각 수가 늘어나니 **시간은 늘어납니다.** 공식 표에서 1024 → 4096(×4)은 7.96초, 2048 → 8192(×4)는 19.56초(최적화 설정)였습니다.

## 3. 필요 사양 (공식 자료)
> **읽는 법** — 공식 자료에는 **"최소 VRAM" 표기가 없습니다.** 아래 메모리 숫자는 모두 **H100 80GB(서버용 그래픽카드)** 에서 1024×1024 사진을 넣고 잰 **PyTorch 최고 할당량**입니다. 집 그래픽카드 측정값은 공개되지 않았습니다.

[이미지: spec-card.png | 대체 텍스트: Kandinsky-ImageSR-2.0 필요 사양 카드: NVIDIA CUDA 그래픽카드(bfloat16 지원), H100 80GB에서 잰 ×4 최고 VRAM BF16 기본 11.22GiB · BF16 컴파일 9.35GiB · W4A8 ConvRot 5.96GiB · GGUF Q8_0 5.92GiB 막대, 모델 파일 변환기 7.39GiB · W4A8 2.13GiB, 운영체제 공식 표기 없음, H100 시간 ×1 0.327초 · ×2 2.86초 · ×4 7.96초, 집 그래픽카드 측정값 없음, MIT 라이선스]

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">출처</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">최소 VRAM</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 표기 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모델 카드 · GitHub README</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">측정 VRAM (원래 파일, ×4)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">기본 실행 11.22GiB · 최적화(컴파일) 9.35GiB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">docs/optimizations.md · 모델 카드</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">측정 VRAM (가벼운 버전, ×4)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">GGUF Q8_0 5.92GiB · W4A8 ConvRot 5.96GiB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">comfyui/README.md · W4A8 모델 카드</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그래픽카드</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">CUDA용 PyTorch 기준(NVIDIA), ComfyUI 노드는 bfloat16 지원 CUDA 그래픽카드 필요</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">README · comfyui/README.md</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">저장 공간</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원래 파일 변환기 7.39GiB · W4A8 파일 2.13GiB · 전체 크기는 공개된 값 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모델 카드 · W4A8 모델 카드</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 표기 없음 (예제에 Apple "mps" 주석 한 줄)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모델 카드</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">시간 (H100, 1024 입력)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">×1 0.327초 · ×2 2.86초 · ×4 7.96초 (최적화 시 ×4 4.04초)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">GitHub README</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">집 그래픽카드</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">메모리·속도 모두 공개된 측정값 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
</tbody>
</table>

출처 링크: [모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) · [GitHub README](https://github.com/kandinskylab/kandinsky-image-sr) · [docs/optimizations.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/docs/optimizations.md) · [comfyui/README.md](https://github.com/kandinskylab/kandinsky-image-sr/blob/main/comfyui/README.md) · [W4A8 모델 카드](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-W4A8-ConvRot)

## 4. 가벼운 버전
제작팀이 숫자를 줄여 담은 버전을 함께 공개했습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">버전</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">×4 측정 최고 VRAM</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">참고</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">GGUF Q8_0</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">5.92GiB (컴파일)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">×4 4.25초 (원래 파일 컴파일 4.04초)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">W4A8 ConvRot</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">5.96GiB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파일 2.13GiB · ×4 10.52초 (같은 조건 BF16 8.13초)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">INT8 ConvRot</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">이 글에서 확인 못 함</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">ComfyUI 노드 0.1.1 이상 필요</td></tr>
</tbody>
</table>

이 밖에 README에는 **CPU로 돌리는 옵션(`--device cpu`)** 안내도 있지만, CPU 속도는 공개된 측정값이 없습니다. ComfyUI를 쓴다면 Manager에서 "Kandinsky ImageSR 2.0"을 찾아 설치할 수 있습니다.

## 5. 설치 없이 써 보는 법 · 내 사양 확인법
**설치 없이 써 보는 곳**: 제작팀이 올린 [Hugging Face Space 데모](https://huggingface.co/spaces/kandinskylab/Kandinsky-ImageSR-2.0-Demo)가 있습니다. 사진을 올리고 ×1·×2·×4와 창의성을 고르는 화면입니다. 여럿이 나눠 쓰는 그래픽카드(ZeroGPU)로 표시되어 있어 기다리거나 한도가 있을 수 있고, 올린 사진은 외부 서버로 보내지니 **개인 사진은 한 번 더 생각**하시기 바랍니다.

**내 사양 확인 (Windows)**
1. **Ctrl + Shift + Esc** → 작업 관리자 → **성능** → **GPU**의 '전용 GPU 메모리' = VRAM
2. NVIDIA 그래픽카드라면 명령 프롬프트에 `nvidia-smi` → `… MiB / 전체MiB`의 뒤 숫자
3. 비교: ×4 원래 파일 9.35~11.22GiB, 가벼운 버전 약 5.9GiB (H100 측정값이라 집 PC에서는 여유가 더 필요할 수 있음)

## 6. 자주 묻는 질문
**Q. 8GB 그래픽카드로 돌아갑니까?**
**A.** 공식 '최소 VRAM' 표기가 없어 단정할 수 없습니다. 공식 측정으로는 가벼운 버전이 ×4에 약 5.9GiB를 썼지만, H100에서 잰 값이라 집 PC에서는 운영체제·다른 프로그램 몫이 더 필요할 수 있습니다.

**Q. 사진 한 장에 얼마나 걸립니까?**
**A.** H100 기준 1024픽셀 사진을 ×4로 키우는 데 7.96초(최적화 시 4.04초)였습니다. 집 그래픽카드 시간은 공개된 측정값이 없습니다.

**Q. 상업적으로 써도 됩니까?**
**A.** 변환기·실행 코드는 MIT, 함께 든 VAE는 Apache-2.0으로 둘 다 상업적 사용을 허용하는 공개 라이선스입니다. 실제 사업 판단은 원문을 확인하시기 바랍니다.

## 마무리
Kandinsky-ImageSR-2.0은 사진 키우기 하나에 집중한 공개 AI이고, 처음부터 **가벼운 버전과 ComfyUI 노드, 공식 데모**까지 갖춘 점이 장점입니다. 다만 **최소 사양 표기와 집 그래픽카드 측정값이 없으니**, 먼저 Space 데모로 결과를 보고 내 그래픽카드 메모리와 비교해 보시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다. **2026-12-05에 공식 Hugging Face 모델 카드·GitHub README·공식 문서를 기준으로 정리**한 것이며, 운영자가 검증한 값이 아닙니다. 메모리·속도는 H100 80GB에서 잰 공식 값입니다.
- 별 수·좋아요·버전·기능·라이선스는 작성 시점 기준이며 바뀔 수 있습니다. 사용 전에 공식 GitHub 저장소와 모델 카드를 꼭 확인하시기 바랍니다.
- 이 채널은 kandinskylab과 관련이 없고, 광고·제휴가 아닙니다. 프로그램과 모델은 제작자의 라이선스를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·모델 페이지에서만 받으시기 바랍니다.
- AI로 키운 사진에는 원본에 없던 세부가 생길 수 있으니 기록·증명용으로 쓰지 마시고, 다른 사람의 사진·저작물은 권리를 확인한 뒤 쓰시기 바랍니다. 라이선스 정리는 법률 자문이 아닙니다.

---
**태그**: Kandinsky-ImageSR-2.0, kandinskylab, 초해상도, 사진확대, 업스케일, AI사진, 그래픽카드사양, VRAM, 사양체크
