<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 사양 체크 편 (폴더 이름에 -spec-): 직접 실행하지 않음, 공식 자료 기준 -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → h3-ncnn-vulkan 사양 체크 썸네일: VRAM 1.4GiB부터라는 그래픽카드 카드, 대신 파일 약 128GB, 한 단계 51.15초, 라이선스 제외 지역에 대한민국이 빨간색으로 표시된 사양 카드
spec-card.png → h3-ncnn-vulkan 필요 사양 카드: Vulkan 그래픽카드와 드라이버, README 표의 VRAM 사용 계획값 640×352 2.33초 약 1.4GiB부터 1920×1088 10.13초 약 25.9GiB까지, 모델 파일 약 128GB에서 전체 약 206GB, 임시 공간 수십 GiB, 한 단계 RX 9060 XT 51.15초 · RTX 3060 101.46초
license.png → h3-ncnn-vulkan 라이선스 카드: 프로그램 코드는 Apache-2.0, 모델 파일은 MiniMax H3 Community License이고 제외 지역 유럽연합·영국·대한민국·미국과 '한국 제외 → 허가 필요' 도장
-->
# h3-ncnn-vulkan 사양 체크 — 소리 붙은 영상 AI를 그래픽카드 1.4GiB로? 내 PC로 돌아갈까 (필요 VRAM·저장 공간·라이선스 정리)

> ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다.

> **한 줄 요약** — 영상과 소리를 함께 만드는 AI 모델 MiniMax-H3를 CUDA·파이썬 없이 Vulkan 그래픽카드에서 돌리게 한 프로그램입니다. README 표의 그래픽카드 메모리 사용 계획값은 **작은 영상 약 1.4GiB부터**지만, **모델 파일만 약 128GB**이고 한 단계에 **51.15초**(RX 9060 XT)가 걸렸으며, **모델 라이선스 제외 지역에 대한민국이 들어 있습니다.**
> 🔍 사양 체크 · ⭐ 1,181 (2026-12-02 확인) · 프로그램 코드 Apache-2.0 · 모델 파일 MiniMax H3 Community License

> **사양 체크** — 실행 대신 공식 자료로 "내 PC로 돌아가는지", "한국에서 써도 되는지"를 정리했습니다.
> **이걸로 할 수 있는 것** (공식 README 기준)
> 1. 글만으로 **소리(스테레오)가 붙은 짧은 영상**을 만든다
> 2. **첫 장면과 끝 장면 그림**을 넣어 그 사이를 영상으로 채운다
> 3. **참고 그림·영상·소리**를 넣어 분위기를 맞춘 영상을 만든다

[이미지: thumbnail.jpg | 대체 텍스트: h3-ncnn-vulkan 사양 체크 썸네일: VRAM 1.4GiB부터라는 그래픽카드 카드, 대신 파일 약 128GB, 한 단계 51.15초, 라이선스 제외 지역에 대한민국이 빨간색으로 표시된 사양 카드]

## 목차
1. h3-ncnn-vulkan이란 무엇입니까?
2. 비유로 쉽게 이해하기 — 작은 책상에 두꺼운 백과사전
3. 필요 사양 (공식 자료)
4. 라이선스 — 한국에서 써도 됩니까?
5. 설치 없이 보는 법 · 내 사양 확인법
6. 자주 묻는 질문

## 1. h3-ncnn-vulkan이란 무엇입니까?
h3-ncnn-vulkan(에이치 쓰리 엔씨엔엔 벌칸)은 영상과 소리를 함께 만드는 AI 모델 **MiniMax-H3**를, Tencent가 공개한 AI 실행 도구 **ncnn**으로 옮긴 프로그램입니다. README는 **CUDA·PyTorch·파이썬·FFmpeg 없이** 실행 파일 하나로 돌아가고, **Vulkan**(여러 회사 그래픽카드가 함께 쓰는 그래픽 기술)을 지원하는 그래픽카드면 된다고 안내합니다. 글로 영상을 만드는 것(T2VA), 첫·끝 장면 그림 사이를 채우는 것(FL2VA), 참고 그림·영상·소리로 만드는 것(Ref2VA)을 지원하며, 결과는 1초 24장 영상과 스테레오 소리가 든 WebM·MKV 파일입니다. GitHub 저장소는 2026-11-19에 열렸고 별은 **1,181개**입니다(2026-12-02 확인).

## 2. 비유로 쉽게 이해하기 — 작은 책상에 두꺼운 백과사전
그래픽카드 메모리(VRAM)는 **책상**, 저장 공간은 **책장**입니다.

- 이 모델은 약 **128GB짜리 두꺼운 백과사전**이라, 작은 책상에는 다 펼 수 없습니다.
- 그래서 h3-ncnn-vulkan은 **지금 읽을 쪽만 책장에서 꺼내 와** 읽고 돌려놓습니다. README는 이것을 **가중치 스트리밍**이라고 부릅니다.
- 덕분에 책상(VRAM)은 작아도 되지만, 책장을 자주 오가니 **느리고**, 책장(저장 공간)은 **넉넉해야** 합니다. README도 계획값을 크게 잡을수록 처리 속도가 좋아진다고 안내합니다.

## 3. 필요 사양 (공식 자료)
> **읽는 법** — README에는 **"최소 VRAM" 표기가 없습니다.** 아래 메모리 숫자는 README의 **사용 계획값 표(추정값)** 이며, 운영체제·드라이버가 쓸 몫은 따로 필요하고 실제 RAM은 계획값보다 더 쓸 수 있다고 적혀 있습니다. GiB는 MiB ÷ 1024로 계산한 값입니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">출처</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">최소 VRAM</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 '최소 VRAM' 표기 없음. 사용 계획값 가장 작은 줄: 640×352 · 2.33초 → VRAM 1,408MiB(약 1.4GiB)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">[README requirements](https://github.com/nihui/h3-ncnn-vulkan#requirements)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">VRAM 사용 계획값</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">832×480 · 5.17초 3,584MiB(약 3.5GiB) · 1280×736 · 5.17초 6,784MiB(약 6.6GiB) · 1920×1088 · 5.17초 13,952MiB(약 13.6GiB) · 1920×1088 · 10.13초 26,496MiB(약 25.9GiB)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">[README requirements](https://github.com/nihui/h3-ncnn-vulkan#requirements)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그래픽카드</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Vulkan 지원 그래픽카드 + 드라이버 (벤치마크: AMD RX 9060 XT · NVIDIA RTX 3060)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">[README](https://github.com/nihui/h3-ncnn-vulkan)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">저장 공간</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">기본(글 → 영상) 약 128GB · 첫·끝 장면 +약 2.9GB · 참고 기능 +약 70GB · 전체 약 206GB + 임시 공간 수십 GiB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">[README Download](https://github.com/nihui/h3-ncnn-vulkan#prepare-model-files)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows x86-64 · Linux x86-64(glibc 2.28 이상) · macOS universal (GitHub Releases ZIP)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">[README Download](https://github.com/nihui/h3-ncnn-vulkan#download)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">생성 시간</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">영상 하나 전체 시간: 공개된 측정값 없음. 832×480 · 124장 한 단계: RX 9060 XT 51.15초 · RTX 3060 101.46초, 기본 50단계</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">[README 벤치마크](https://github.com/nihui/h3-ncnn-vulkan)</td></tr>
</tbody>
</table>

[이미지: spec-card.png | 대체 텍스트: h3-ncnn-vulkan 필요 사양 카드: Vulkan 그래픽카드와 드라이버, README 표의 VRAM 사용 계획값 640×352 2.33초 약 1.4GiB부터 1920×1088 10.13초 약 25.9GiB까지, 모델 파일 약 128GB에서 전체 약 206GB, 임시 공간 수십 GiB, 한 단계 RX 9060 XT 51.15초 · RTX 3060 101.46초]

가볍게 쓰는 방법으로는 영상 크기·길이 줄이기, 만들기 전에 필요한 메모리를 계산하는 `--estimate-memory`, 계산 일부를 다시 쓰는 **rough 모드**(README 표에서 한 단계 25.50초 → 19.43초, 움직임·소리가 달라질 수 있음), 단계 수를 줄이는 다른 사람의 추가 파일(pi-H3 등)이 README에 나와 있습니다. CPU만으로 돌리는 방법은 안내되어 있지 않습니다.

## 4. 라이선스 — 한국에서 써도 됩니까?
프로그램 코드는 **Apache-2.0**이지만, README는 모델 파일(원래 파일과 변환한 파일 모두)이 **MiniMax H3 Community License**를 따른다고 밝힙니다. 이 라이선스는 제외 지역을 이렇게 정합니다.

> "Excluded Territories" means the European Union, the United Kingdom, the Republic of Korea and the United States of America. (I.5 — 2026-11-25 같은 라이선스 원문(Pika-H3-Flex 사본)에서 확인)

즉 **대한민국에서는 별도 허가 없이 모델 파일을 쓸 권한이 주어지지 않습니다.** 이번에는 MiniMax-H3 모델 페이지의 원문을 직접 열지 못했으므로, 받기 전에 [원문](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)을 꼭 확인하시기 바랍니다. 이 내용은 법률 자문이 아니므로 실제 판단은 원문과 전문가 확인을 거치시기 바랍니다.

[이미지: license.png | 대체 텍스트: h3-ncnn-vulkan 라이선스 카드: 프로그램 코드는 Apache-2.0, 모델 파일은 MiniMax H3 Community License이고 제외 지역 유럽연합·영국·대한민국·미국과 '한국 제외 → 허가 필요' 도장]

## 5. 설치 없이 보는 법 · 내 사양 확인법
**설치 없이 보는 곳**: 이 GitHub 저장소 README에는 웹 데모·Hugging Face Space·Colab 안내가 **없습니다.** 실행 파일은 GitHub Releases, 모델 파일은 Hugging Face·ModelScope의 h3-ncnn 폴더에서 받는다고 안내되어 있지만, 이 글에서는 릴리스 파일과 모델 페이지를 열어 보지 않았습니다.

**내 사양 확인 (Windows)**
1. **Ctrl + Shift + Esc** → 작업 관리자 → **성능** → **GPU**의 '전용 GPU 메모리' = VRAM, **메모리** = RAM
2. NVIDIA 그래픽카드라면 명령 프롬프트에 `nvidia-smi` → `… MiB / 전체MiB`의 뒤 숫자
3. 파일 탐색기 → **내 PC**에서 남은 저장 공간 (기본 파일 약 128GB + 임시 공간 수십 GiB)

## 6. 자주 묻는 질문
**Q. 집에 있는 게임용 그래픽카드로 돌아갑니까?**
**A.** README에 '최소 VRAM' 표기는 없습니다. 사용 계획값 표로는 작은 영상(640×352 · 2.33초)이 약 1.4GiB, 풀HD 10초가 약 25.9GiB이며, 운영체제·드라이버 몫은 따로 필요합니다. 메모리보다 **저장 공간(약 128GB 이상)과 시간**이 먼저 걸림돌이 될 수 있습니다.

**Q. 영상 하나 만드는 데 얼마나 걸립니까?**
**A.** 전체 시간은 공개된 측정값이 없습니다. README 벤치마크는 832×480 · 124장에서 **한 단계** RX 9060 XT 51.15초, RTX 3060 101.46초이고, 기본 단계 수는 50입니다.

**Q. 한국에서 써도 됩니까?**
**A.** 모델 파일이 따르는 MiniMax H3 Community License의 제외 지역에 대한민국이 들어 있어, 별도 허가 없이는 사용 권한이 주어지지 않습니다. 프로그램 코드(Apache-2.0)와 모델 파일 라이선스는 따로입니다.

## 마무리
h3-ncnn-vulkan은 영상+소리 AI를 작은 그래픽카드 메모리로도 돌리려는 시도지만, 그 대가로 **약 128GB 이상의 저장 공간과 긴 시간**이 필요합니다. 무엇보다 **모델 라이선스 제외 지역에 대한민국이 들어 있으므로**, 한국에서는 소식과 사양을 참고하는 정도로 보시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- ※ 이 프로젝트는 그래픽카드가 필요해 직접 실행하지 않았으며, 필요 사양은 공식 자료를 바탕으로 정리한 것입니다. **2026-12-02에 공식 GitHub README와 GitHub 검색 API를 기준으로 정리**한 것이며, 운영자가 검증한 값이 아닙니다. 메모리 숫자는 README의 추정 사용 계획값이고, GiB 값은 계산 값입니다.
- 별 수·버전·기능·라이선스는 작성 시점 기준이며 바뀔 수 있습니다. 사용 전에 공식 GitHub 저장소와 라이선스 원문을 꼭 확인하시기 바랍니다.
- 저희는 nihui·MiniMax와 관련이 없고, 광고·제휴가 아닙니다. 프로그램과 모델은 제작자의 라이선스를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·모델 페이지에서만 받으시기 바랍니다.
- 모델 파일 라이선스의 제외 지역에 대한민국이 들어 있습니다. 라이선스 정리는 법률 자문이 아니며, AI가 만든 영상·소리에는 사실과 다른 내용이 있을 수 있고 다른 사람의 초상·목소리·저작물을 흉내 내는 데 쓰지 마시기 바랍니다.

---
**태그**: h3-ncnn-vulkan, MiniMax-H3, ncnn, Vulkan, 영상AI, AI영상생성, 그래픽카드사양, VRAM, 사양체크
