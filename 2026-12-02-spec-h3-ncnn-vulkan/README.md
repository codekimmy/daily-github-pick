# h3-ncnn-vulkan (nihui/h3-ncnn-vulkan) — 글·그림으로 소리 붙은 영상을 만드는 AI를 작은 그래픽카드 메모리로 돌리는 프로그램, 내 PC로 돌아갈까?

> ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다.

> 📅 2026-12-02 · 🔍 **사양 체크** · ⭐ 1,181 · 🍴 124 (GitHub 검색 API, 2026-12-02 확인) · GitHub 저장소 공개 2026-11-19 (GitHub 검색 API)
> 📜 프로그램 코드: **Apache-2.0** ([README License](https://github.com/nihui/h3-ncnn-vulkan#license), GitHub 검색 API 라이선스 칸도 Apache-2.0) / 모델 파일: **MiniMax H3 Community License** ([README가 연결한 원문](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)) — **이 라이선스의 '제외 지역(Excluded Territories)'에 유럽연합·영국·대한민국·미국이 들어 있어, 한국에서는 별도 허가 없이 모델 파일을 쓸 권한이 주어지지 않습니다.** (제외 지역 내용은 2026-11-25 같은 라이선스 원문을 읽어 확인했고, 이번에는 원문 페이지를 열지 못했습니다 — 아래 '라이선스' 절)
> 🔗 https://github.com/nihui/h3-ncnn-vulkan · 바탕 모델 https://huggingface.co/MiniMaxAI/MiniMax-H3

> **사양 체크** — 그래픽카드(GPU)가 필요한 영상 생성 프로그램이라, 실행 대신 "내 PC로 돌아가는지"와 "한국에서 써도 되는지"를 공식 자료로 정리했습니다.
> **이걸로 할 수 있는 것** (공식 README에 적힌 기능 기준, 직접 확인하지 않음)
> 1. "햇빛 드는 탁자 위에서 천천히 도는 빨간 찻주전자"처럼 **글만으로 소리(스테레오)가 붙은 짧은 영상**을 만든다
> 2. **첫 장면과 끝 장면 그림**을 넣어 그 사이를 영상으로 채운다 (중간 장면을 더 넣어 긴 영상도)
> 3. **참고 그림·영상·소리**를 넣어 분위기를 맞춘 영상을 만든다

![h3-ncnn-vulkan 필요 사양 카드: Vulkan 그래픽카드와 드라이버, README 표의 VRAM 사용 계획값 640×352 2.33초 약 1.4GiB부터 1920×1088 10.13초 약 25.9GiB까지, 모델 파일 약 128GB에서 전체 약 206GB, 임시 공간 수십 GiB, 한 단계 RX 9060 XT 51.15초 · RTX 3060 101.46초](media/spec-card.png)

## 한 줄 요약
영상과 소리를 함께 만드는 공개 영상 AI **MiniMax-H3**를 Tencent의 AI 실행 도구 **ncnn**으로 옮겨, CUDA·파이썬 없이 **Vulkan 그래픽카드**에서 실행 파일 하나로 돌리게 한 프로그램입니다. 모델을 디스크에서 그때그때 꺼내 쓰는 방식이라 README 표의 **그래픽카드 메모리 사용 계획값은 작은 영상 약 1.4GiB부터**지만, 대신 **모델 파일만 약 128GB**이고 README 벤치마크에서 한 단계에 **51.15초**(RX 9060 XT)가 걸렸으며, **모델 라이선스 제외 지역에 대한민국이 들어 있습니다.**

## 비유로 이해하기 — 그래픽카드 메모리(VRAM)는 '책상'
- 영상 AI는 책상 위에 책을 펴 놓고 일합니다. 이 책상이 **그래픽카드 메모리(VRAM, 그래픽카드에 붙은 전용 메모리)** 입니다.
- 이 모델은 약 **128GB짜리 두꺼운 백과사전**입니다. 작은 책상에는 다 펼 수 없습니다.
- 그래서 h3-ncnn-vulkan은 **지금 읽을 쪽만 책장(저장 공간)에서 꺼내 와** 읽고 돌려놓습니다. README는 이것을 **가중치 스트리밍(weight streaming)** 이라고 부릅니다.
- 대신 책장을 자주 오가니 느립니다. README도 "계획값(책상)을 크게 잡을수록 더 많이 올려 두어 처리 속도가 좋아진다"고 안내합니다(원문: "Larger budgets keep more weights resident and improve throughput").

## 왜 뜨고 있나
- 2026-11-19에 GitHub 저장소가 열린 뒤 약 2주 만에 별 **1,181개**, 포크 **124개**입니다(GitHub 검색 API, 2026-12-02 확인).
- 바탕 모델 MiniMax-H3는 이미 화제가 된 영상+소리 모델인데(저희 2026-11-25 Pika-H3-Flex 사양 체크 편 참고), 이 프로그램은 **CUDA·PyTorch·파이썬·FFmpeg 없이** 실행 파일 하나로 돌린다는 점(README Features)과, NVIDIA가 아닌 **AMD 그래픽카드(RX 9060 XT) 벤치마크**까지 올라와 있다는 점이 눈에 띕니다.

## 필요 사양 (공식 자료 기준)
> **읽는 법** — README에는 **"최소 VRAM"이라는 표기가 없습니다.** 아래 메모리 숫자는 README의 **'사용 계획값(planning budget)' 표**로, 디스크에서 꺼내 쓰는 방식을 켰을 때의 **추정값**(128MiB 단위로 올림)입니다. README는 "운영체제와 Vulkan 드라이버가 쓸 몫은 따로 필요하고", "디스크에서 꺼내 쓰는 동안 실제 RAM은 계획값보다 더 쓸 수 있다"고 적고 있습니다. GiB 값은 MiB ÷ 1024로 계산했습니다.

| 항목 | 내용 | 출처 |
|---|---|---|
| 최소 VRAM | **공식 '최소 VRAM' 표기 없음**. 사용 계획값 표의 가장 작은 줄: **640×352 · 56장(2.33초) → VRAM 1,408MiB(약 1.4GiB) · RAM 1,408MiB** | [README requirements](https://github.com/nihui/h3-ncnn-vulkan#requirements) |
| VRAM 사용 계획값 (대표 줄) | 832×480 · 124장(5.17초) **3,584MiB(약 3.5GiB)** · 1280×736 · 124장 **6,784MiB(약 6.6GiB)** · 1920×1088 · 124장 **13,952MiB(약 13.6GiB)** · 1920×1088 · 243장(10.13초) **26,496MiB(약 25.9GiB)** — RAM 계획값은 1,408~3,200MiB | [README requirements](https://github.com/nihui/h3-ncnn-vulkan#requirements) |
| 그래픽카드 | **Vulkan을 지원하는 그래픽카드와 드라이버** (특정 제품 권장 표기 없음). 벤치마크에 쓰인 그래픽카드: AMD **RX 9060 XT** · NVIDIA **RTX 3060** | [README requirements · 벤치마크](https://github.com/nihui/h3-ncnn-vulkan) |
| 저장 공간(모델 파일 크기) | 글 → 영상+소리(T2VA) 기본 파일 **약 128GB** · 첫·끝 장면 기능(FL2VA) **+약 2.9GB** · 참고 기능(Ref2VA) **+약 70GB** · 모델 폴더 전체 **약 206GB** + 디스크에서 꺼내 쓰는 임시 폴더에 **수십 GiB 여유** | [README Download](https://github.com/nihui/h3-ncnn-vulkan#prepare-model-files), [README requirements](https://github.com/nihui/h3-ncnn-vulkan#requirements) |
| 운영체제 | GitHub Releases ZIP: **Windows x86-64** · **Linux x86-64(glibc 2.28 이상)** · **macOS universal(Apple silicon·Intel)** — 릴리스 파일은 이 글에서 열어 보지 않음 | [README Download](https://github.com/nihui/h3-ncnn-vulkan#download) |
| 생성 시간 | **영상 하나 전체 시간: 공개된 측정값 없음.** README 벤치마크(832×480 · 124장 · RAM 계획값 14GiB, 두 번째 단계 1번에 걸린 초): **RX 9060 XT 51.15초 · RTX 3060 101.46초** (비교: stable-diffusion.cpp Vulkan 83.81초 · 375.59초). 기본 단계 수는 **50** | [README 벤치마크 · requirements](https://github.com/nihui/h3-ncnn-vulkan) |
| 만드는 것 | 영상 + 스테레오 소리, 1초 **24장**, 한 번에 **22~345장**, 가로·세로 **32~4096**(32의 배수), WebM(손실 압축) · MKV(무손실) | [README Usages](https://github.com/nihui/h3-ncnn-vulkan) |

## 가벼운 버전·설정 (README 기준)
- **영상 크기·길이 줄이기**: 위 표처럼 작은 크기·짧은 영상일수록 사용 계획값이 작습니다. README 예시 명령은 384×256 · 56장입니다(이 크기의 계획값은 표에 없음).
- **`--estimate-memory`**: 만들기 전에 필요한 RAM·VRAM을 먼저 계산해 보여 줍니다. `--ram-budget`·`--vram-budget`으로 계획값을 정하고, 0이면 자동입니다.
- **rough 모드 0~3**: 계산을 일부 다시 써서 빠르게 하는 설정입니다. README 표(FL2VA 832×480 · 56장 · RX 9060 XT)에서 한 단계 **25.50초 → 19.43초**였고, "움직임과 소리가 달라질 수 있다"고 적혀 있습니다.
- **적은 단계용 추가 파일(LoRA)**: pi-H3 2·4단계용, Larry H3 Turbo(6단계) 등 다른 사람이 만든 추가 파일을 쓰면 단계 수가 줄어듭니다. 추가 파일은 각 제작자에게서 받습니다.
- **CPU만으로 돌리는 방법: README에 안내 없음.**

## 설치 없이 써 보는 법
- **이 GitHub 저장소 README에는 설치 없이 써 보는 곳(웹 데모·Hugging Face Space·Colab) 안내가 없습니다.**
- 받는 곳: 실행 파일은 [GitHub Releases](https://github.com/nihui/h3-ncnn-vulkan/releases), 모델 파일은 [Hugging Face nihui-szyl/h3-ncnn](https://huggingface.co/nihui-szyl/h3-ncnn/tree/main/h3) 또는 [ModelScope nihuisyzl/h3-ncnn](https://www.modelscope.cn/models/nihuisyzl/h3-ncnn) (README 안내). **릴리스 파일·모델 페이지는 이 글에서 열어 보지 않았으니** 받기 전에 직접 확인하시기 바랍니다.

## 라이선스 — 한국에서 써도 됩니까?
> 아래는 라이선스 원문을 읽고 정리한 것이며 **법률 자문이 아닙니다.** 실제 사용·사업 판단은 원문과 전문가 확인이 필요합니다.

| 구분 | 내용 | 출처 |
|---|---|---|
| 프로그램 코드 | **Apache-2.0** (상업적 사용 가능한 공개 라이선스) | [README License](https://github.com/nihui/h3-ncnn-vulkan#license), GitHub 검색 API (2026-12-02) |
| 모델 파일 | 원래 모델 파일과 변환한 파일 모두 **MiniMax H3 Community License**의 접근·사용·재배포 조건을 따름 (README 원문: "subject to the terms for access, use and redistribution in the MiniMax H3 Community License") | [README License](https://github.com/nihui/h3-ncnn-vulkan#license), [원문](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) |
| **제외 지역** | 원문(I.5): "Excluded Territories" means the European Union, the United Kingdom, **the Republic of Korea** and the United States of America → 권한은 제외 지역 밖에서만 주어짐 (2026-11-25 같은 라이선스 원문(Pika-H3-Flex 사본, 라이선스 날짜 2026-08-02)에서 확인. **이번에는 MiniMax-H3 원문 페이지를 열지 못해 최신 내용은 [확인 필요]**) | [Pika-H3-Flex LICENSE](https://huggingface.co/Pika-Labs/Pika-H3-Flex/blob/main/LICENSE), [2026-11-25 사양 체크 편](../2026-11-25-spec-Pika-H3-Flex/) |
| 상업적 사용 조건 | 같은 원문 기준: 연 매출 2천만 달러(그에 해당하는 금액)를 넘는 제품·서비스는 MiniMax 사전 서면 허가(IV.1) · 상업 화면에 'MiniMax H3' 표시(IV.2) · 홍콩 법 적용(IX) [최신 원문 확인 필요] | [Pika-H3-Flex LICENSE](https://huggingface.co/Pika-Labs/Pika-H3-Flex/blob/main/LICENSE) |

![h3-ncnn-vulkan 라이선스 카드: 프로그램 코드는 Apache-2.0, 모델 파일은 MiniMax H3 Community License이고 제외 지역 유럽연합·영국·대한민국·미국과 '한국 제외 → 허가 필요' 도장](media/license.png)

## 내 사양 확인법 (Windows)
1. **Ctrl + Shift + Esc** → 작업 관리자 → **성능** 탭 → **GPU** → '전용 GPU 메모리' 숫자가 VRAM입니다. 같은 탭의 **메모리**가 RAM입니다.
2. NVIDIA 그래픽카드라면 명령 프롬프트(cmd)에 `nvidia-smi` → `… MiB / 전체MiB`처럼 나오는 뒤 숫자가 전체 VRAM입니다.
3. 남은 저장 공간은 파일 탐색기 → **내 PC**에서 확인합니다.
4. 공식 자료와 비교: VRAM 사용 계획값 약 1.4GiB(작은 영상) ~ 약 25.9GiB(풀HD 10초) · 저장 공간 약 128GB + 임시 공간 수십 GiB · Vulkan 지원 그래픽카드와 드라이버

## 이 프로그램이 맞는 사람 / 아닌 사람
- **맞는 곳**: 라이선스 제외 지역 밖에서, Vulkan 그래픽카드와 **넉넉한 저장 공간**(약 128GB 이상 + 임시 공간)이 있고, 한 단계에 수십 초씩 걸려도 기다릴 수 있는 환경
- **아직 아닌 사람**: 빨리 결과를 보려는 사람, 저장 공간이 적은 PC, **한국에서 바로 모델 파일을 쓰려는 사람**(제외 지역 — 허가 전까지는 소식·사양만 참고)

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다. 필요 사양은 **2026-12-02에 공식 GitHub README와 GitHub 검색 API를 기준으로 정리**한 것이며, 운영자가 검증한 값이 아닙니다. 메모리 숫자는 README의 추정 사용 계획값이고, GiB 값은 MiB를 1024로 나눈 계산 값입니다. 버전·설정·영상 크기·내 PC 환경에 따라 다를 수 있습니다.
- 별 수·버전·기능·라이선스는 작성 시점 기준이며 바뀔 수 있습니다. 사용 전에 공식 GitHub 저장소와 라이선스 원문을 꼭 확인하시기 바랍니다.
- 저희는 nihui·MiniMax와 관련이 없고, 광고·제휴가 아닙니다. 프로그램과 모델은 제작자의 라이선스를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·모델 페이지에서만 받으시기 바랍니다.
- 모델 파일 라이선스의 제외 지역에 대한민국이 들어 있습니다. 라이선스 내용 정리는 법률 자문이 아니므로, 사용·사업 판단은 원문과 전문가 확인을 거치시기 바랍니다. AI가 만든 영상·소리에는 사실과 다른 내용이 있을 수 있고, 다른 사람의 초상·목소리·저작물을 흉내 내는 데 쓰지 마시기 바랍니다.

## 만든 파일
| 파일 | 내용 |
|---|---|
| `blog.md` · `youtube-long.md` · `shorts.md` | 티스토리 글 · 롱폼 대본 · 숏폼 대본 |
| `narration-long.txt` · `narration-shorts.txt` (+ `-text.txt`) | 음성용 대본 (구간 시간 + 한글 읽기 / 문장만, 시간은 어림값) |
| `media/spec-card.png` · `media/license.png` | 직접 만든 사양 카드 · 라이선스 카드 (블로그 그림) |
| `media/thumbnail.jpg` · `media/thumbnail-shorts.jpg` | 직접 만든 사양 카드 썸네일 |
| `demo/render/scenes.js` | 롱폼 14개 장·숏폼 5장면 사양 카드·막대·체크리스트 애니메이션 장면 코드 (모션 스타일 + 냥봇). **mp4는 영상 제작 단계에서 렌더링**(GitHub 저장소에 커밋하지 않음) |
| `demo/` | 영상·썸네일 만드는 코드 (`demo/README.md`) — 제작자 영상·그림은 쓰지 않음 |
