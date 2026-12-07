# 예비 후보 목록 (작업 공간에서 실제로 돌려 본 것만)

> 2026-10-30 조사. 5개 분야로 나눠 후보를 넓게 찾았고(인기 목록 + 꾸준히 유명한 것 + 호기심 자극형), **이 작업 공간에서 설치·실행해 결과물이 나온 것만** 실었다. 별 수는 조사 당시 대략값이므로 쓸 때 다시 확인한다.
> 매일 작업 때: 인기 목록에 조건(GUIDE 1장)에 맞는 후보가 없으면 이 목록에서 고른다. 쓴 항목은 `✅ Day N`으로 표시한다.
> 추천 칸: ⭐ = 숏폼 훅이 강하고 일반인 쓸모가 큰 1순위

## 작업 공간에서 확인된 조건 (2026-10-30)
- 됨: PyPI(pip), npm, crates.io(`cargo install`, 2 CPU라 빌드 35초~13분), `git clone`, raw.githubusercontent.com, GitHub 릴리스 파일 다운로드(rembg 모델 받기 성공)
- 안 됨: Hugging Face, Go 모듈 저장소(proxy.golang.org), apt, cdn.jsdelivr.net/gh, YouTube, 대부분의 지도·데이터 API, Google·Bing 음성 서버
- 클론한 저장소 코드를 빌드·실행(`npm run dev`, 저장소 안 `cargo build`)하면 보안 확인에서 거부됨 → **레지스트리(pip·npm·crates) 설치형**만 가능
- 그래픽카드 없음: 큰 AI 모델(이미지·음악·영상 생성)은 제외
- tesseract 한국어: `raw.githubusercontent.com/tesseract-ocr/tessdata_fast/main/kor.traineddata` 받아 `TESSDATA_PREFIX` 지정

## 사진·이미지·그림
| 추천 | 저장소 | 한 줄 | 만든 곳 | 별 | 설치 | 테스트 결과 | 숏폼 훅 | 쓸모 |
|---|---|---|---|---|---|---|---|---|
| ⭐ ✅ Day 5 | danielgatis/rembg | 사진 배경 자동 지우기 | 브라질 | 2.5만 | pip `rembg[cli]` | `-m u2net` 11.9초(모델 176MB 받기 포함), `-m u2netp` 5.6초. 기본 모델(1GB)은 시간 초과 → 모델 지정 필수 (11/1 재확인: 2.0.86은 `rembg[cpu,cli]`로 설치, 기본 bria-rmbg 1GB는 메모리 부족 강제 종료) | 누끼 따기 한 줄 | ★5 |
| ⭐ ✅ Day 7 | x-hw/amazing-qr | 내 사진·GIF를 배경으로 한 QR코드 | 중국 | 1.1만 | pip `amzqr` | 0.14초, 스캔 성공, 움직이는 QR도 됨 (11/3 재확인: 0.1.0, 그림 QR은 zxing 11/11·OpenCV 0/11, 한글 불가) | 이 그림이 QR이라고? | ★5 |
| ⭐ ✅ Day 11 | guofei9987/blind_watermark | 눈에 안 보이는 워터마크 | 중국 | 1.5만 | pip `blind-watermark` | 1.4초, JPEG 재압축 후에도 문자 추출 (11/7 재확인: 0.4.4, 넣기 0.18초·꺼내기 0.12초, 15가지 망가뜨리기 중 10가지 통과, JPG 화질 30·밝기·돌림·자름은 실패, 명령어 --pwd는 다른 번호로도 꺼내짐) | 사진 도용 잡는 투명 도장 | ★4 |
|  | MemeCrafters/meme-generator | 밈 템플릿 300종에 글·얼굴 합성 | 중국 | 1천 | pip `meme_generator` | 0.2~0.5초, 한글 짤·쓰다듬기 GIF. 템플릿 받으려면 config의 resource_url을 raw.githubusercontent로 변경 | 내 사진으로 짤 1초 | ★4 |
| ✅ Day 17 | KohakuBlueleaf/PixelOE | AI 없이 사진을 도트 그림으로 | 대만 | 542 | pip `pixeloe` | 5.2초 (11/13 재확인: 1.0.0, 설치 8분 23초·torch 등 약 5GB(리눅스는 그래픽카드용 부품까지), 기본값 2.5초·-S 64 0.11초·-S 256 2.33초, 4000px 사진도 0.48초, 같은 점 개수 모자이크보다 테두리 남음, --colors 8 → 2,182색(정확한 개수 아님), 새 명령 pixeloe.slang은 Visual Studio C++ 도구 오류로 실패) | 내 사진이 16비트 게임 속으로 | ★4 |
| ✅ Day 21 | visioncortex/vtracer | 그림을 확대해도 안 깨지는 SVG로 | 홍콩 | 7.5천 | pip `vtracer==1.0.0a4` (판 번호 없으면 0.6.15) | 0.23초, path 36개 (11/16 재확인: 1.0.0-alpha.4, 설치 0.66초·함께 설치되는 프로그램 없음, 240px 로고 0.06초·20배 확대 또렷, 그림자 서명 bw 기본은 그림자까지 → --adaptive로 획만(IoU 60.5→82.6%), 도트 그림은 -m pixel 필수, 사진은 SVG가 원본보다 큼(37.8KB→697KB), 4000px poster 109초, 명령어판 cargo install vtracer-cli 75초) | 로고 무한 확대 | ★3 |
| ✅ Day 14 | amueller/word_cloud | 글에서 많이 나온 단어 구름 그림 | 독일 | 1만 | pip `wordcloud` | 0.6초, 한글은 Noto CJK 글꼴 지정 (11/10 재확인: 1.9.6, 글꼴 없으면 □, 조사 붙은 말 따로 셈 → kiwipiepy 명사만으로 해결, 그림 0.5초·6만 줄 명사 고르기 19.7초, 첫 설치 matplotlib 내려받기 멈춤 1회) | 카톡 대화로 워드클라우드 | ★4 |
| ✅ Day 33 | TotallyNotChase/glitch-this | 사진을 고장 난 TV 효과 GIF로 | 개인 | 1.8천 | pip `glitch-this` | 2.6초 | 레트로 TV 고장 효과 | ★3 |
|  | Schroedinger-Hat/ImageGoNord | 사진 색감을 테마 팔레트로 | 이탈리아 | 936 | pip `image-go-nord` | 0.9초 | 바탕화면 색 통일 | ★3 |
| ✅ Day 39 | li-plus/seam-carving | 사물은 그대로 두고 사진 비율만 줄이기 | 중국 | 120 | pip `seam-carving` | 800→500px 23초 (12/02 시연: 1.1.0, 640×427 → 427×427 솔기 213줄 1.12초·로켓 굵기 13px 그대로(눌러 줄이기 9px), 피뢰탑 지우기 0.35초, 1920→1280 29.2초) | 사진 가운데만 쏙 | ★3 |
| ✅ Day 28 | lovell/sharp (sharp-cli) | 사진 용량 줄이기·WebP 변환 | 영국 | 3.3만 | npm `sharp-cli` | 0.29초, 21.7KB→1.9KB (11/23 재확인: sharp-cli 6.1.0·sharp 0.35.4, 설치 약 3.5초·32개·37.7MB, 가상 사진 6장 16.5→1.64MB 0.49초, WebP 1.01·AVIF 0.52(11.9초)·PNG 23.3MB, WebP 화질 95→20 480→28KB, 위치 정보 기본 삭제(-m 유지), 세로 사진은 --autoOrient 없으면 누움, -o 원본 폴더면 묻지 않고 덮어씀, HEIC 실패, 파일 이름 [ ] → No input files, 60장 165→10.1MB 7.53초) | 용량 10분의 1 | ★3 |
| ✅ Day 23 | ImageOptim/gifski | 영상·사진을 고화질 GIF로 | 영국 | 5.7천 | crates `gifski` | 빌드 100초, 변환 0.4~0.8초 (11/19 재확인: 1.34.0, 빌드 39초, cargo 기본 설치는 mp4 직접 못 읽음 → `ffmpeg -f yuv4mpegpipe - \| gifski -o x.gif -`, 노을 5초 영상 ffmpeg 기본 5.2MB·팔레트 3.1MB·gifski 1.4MB(SSIM 0.954 최고), 커피잔 사진 영상 팔레트 9.9MB→gifski 5.6MB(SSIM은 0.947>0.894), 화면 녹화는 팔레트 58KB<gifski 98KB, -W 320 -r 10 -Q 70 → 0.95MB, Windows는 winget ImageOptim.gifski 화면 프로그램 1.14.4) | GIF가 이렇게 선명? | ★4 |
| ✅ Day 34 | cedricbonhomme/Stegano | 사진 속에 비밀 글 숨기기 | 룩셈부르크 | 594 | pip `stegano` | 0.4초. 한글은 `-e UTF-32LE` 필요 (11/28 재확인: 3.0.0, 설치 2.93초·함께 설치되는 프로그램 6개 384.4MB(opencv-python 301MB), 한글은 기본 UTF-8로 됨, 숨기기 0.22초·꺼내기 0.17초·바뀐 점 0.02%·색 번호 최대 1칸, JPG 95·100 다시 저장·1% 줄이기·위쪽 자르기 → 사라짐, -o .jpg는 오류 없이 꺼낼 수 없음, 같은 이름 묻지 않고 덮어씀, 1280×720에 한글 11만 5천 자) | 이 사진엔 편지가 숨어 있다 | ★3 |
| ✅ Day 43 | sepandhaghighi/samila | 수학 공식으로 추상화 그리기 | 이란 | 1.2천 | pip `samila` | 6~12초 (12/05 재확인: 1.6, 설치 2.58초·함께 설치되는 프로그램 12개 약 141MB, 명령어 무작위 공식 평균 7.33초·20장 중 9장 채운 비율 5% 미만, --function-seed·--seed 같으면 같은 파일, --function1 빈 그림·--load-config 오류·--size 무시 → 파이썬 기능 예제 파일로 씨앗 1018 약 4.0초·20장 모두 20% 넘게, 휴대폰 1080×1920·바탕화면 1920×1080) | 시드 하나가 세상에 하나뿐인 그림 | ★3 |
|  | oxipng/oxipng · sharkdp/pastel | PNG 무손실 압축 · 색 섞기 계산기 | 커뮤니티·독일 | 4.3천·6.5천 | crates | 성공 | 단독으로는 약함 | ★2 |

## 영상·음악·소리
| 추천 | 저장소 | 한 줄 | 만든 곳 | 별 | 설치 | 테스트 결과 | 숏폼 훅 | 쓸모 |
|---|---|---|---|---|---|---|---|---|
| ⭐ ✅ Day 3 | WyattBlue/auto-editor | 영상에서 말 없는 구간 자동 컷 | 미국 | 5.7천 | pip `auto-editor` | 15.0초→9.8초, 2.4초 | 편집 3시간을 명령 한 줄로 | ★5 |
| ⭐ ✅ Day 9 | smacke/ffsubsync | 어긋난 자막 싱크를 소리 듣고 자동 보정 | 미국 | 7.9천 | pip `ffsubsync` | 2초 밀린 자막 → -1.99초 찾아 보정, 1.3초 (11/5 재확인: 0.5.1, 2.5초 늦은 자막 0.58초에 평균 0.03초로, 점점 밀리는 자막 OK, 중간부터 밀림은 `--split-penalty` 필요, 소리 없는 영상 실패, ffmpeg 필요) | 자막 싱크 1초 해결 | ★5 |
| ⭐ ✅ Day 13 | antiboredom/videogrep | 자막에서 단어 찾아 그 장면만 이어 붙이기 | 미국 | 3.5천 | pip `videogrep` | 6초 슈퍼컷, 3.2초 (11/9 재확인: 2.3.0, 찾기 0.7초·4장면 이어 붙이기 8.2초, 30분 영상 48장면 148초, 같은 이름 .srt 필수, 낱말 단위 자르기 실패, 내장 받아쓰기 모델은 영어용·한국어 모델 내려받기 차단, 라이선스 Anti-Capitalist(일반 회사 불가)) | '음…'만 모은 영상 | ★4 |
| ✅ Day 18 | timsainb/noisereduce | 녹음의 '쉬~' 잡음 제거 | 미국 | 1.9천 | pip `noisereduce` | 잡음 -34→-71dB, 0.66초 (11/14 재확인: 3.0.3, 설치 29.5초·약 266MB, espeak-ng 합성 말소리 + 잡음 4가지: 선풍기 -29→-58dB 0.32초·쉬 소리 24dB↓·키보드·옆사람 말소리 8dB↓, 기본 설정은 말소리도 약 9dB↓ → y_noise 견본 지정 시 3.8dB↓, 60분 녹음 19.9초, 명령어 없음 → 예제 파일) | 원룸 녹음을 스튜디오처럼 | ★4 |
| ✅ Day 42 | lagmoellertim/unsilence | 무음 구간 자르기·빨리 감기 | 독일 | 600 | pip `unsilence` (+`setuptools<80`) | 15.0→10.7초 (12/04 재확인: 1.0.9, 설치 약 1초·함께 설치되는 프로그램 4개, setuptools 없으면 pkg_resources 오류, 가상 강의 99.6→50.9초 7.6초·조용한 구간 11곳, 몰아보기 41.1초, 팟캐스트 -ao 50.6→29.1초, 선풍기 잡음 기본 0% → -sl -20 50.8초, 10분 강의 37.9초·-t 4 31.6초, -ao 빠짐·소리 없는 영상은 오류 없이 멈춤, 종료 코드 항상 0, 별 595) | 강의 몰아보기 | ★4 |
| ✅ Day 45 | spotify/pedalboard | 소리에 리버브·피치·코러스 | 스웨덴 Spotify | 6.4천 | pip `pedalboard` | 0.55초 (12/06 재확인: 0.9.26, 설치 1.18초·함께 설치되는 프로그램 1개(numpy) 약 75MB, 명령어 없음 → 예제 파일 소리효과.py, 가상 목소리 21.8초 효과 8가지 0.03~0.67초, 다람쥐 +7음 96.5→146.5Hz 길이 그대로, 전화기(GSM) 3.4kHz 위 2.57→0.09%, 다듬기 +5.6dB, time_stretch 1.5배 14.5초 높이 그대로, 울림을 그냥 걸면 길이 그대로라 끝이 잘림, mp3 읽기·쓰기 OK·m4a 읽기 실패(리눅스), 같은 이름 묻지 않고 덮어씀, 60분 다듬기 8.3초·동굴 7.4초·다람쥐 103.3초) | Spotify 이펙터 공짜로 | ★3 |
| ✅ Day 47 | sergree/matchering | 좋아하는 곡 기준으로 자동 마스터링 | 개인 | 2.7천 | pip `matchering` | -32.4→-21.1 LUFS (12/08 재확인: 2.0.6, 설치 4.09초·함께 설치되는 프로그램 19개 약 471MB, 명령어 없음 → 예제 파일 참고곡맞추기.py, 가상 노래 40초 신나는 참고곡 0.55초 -25.0→-10.9 LUFS·넓이 3.2→26.8%·모양 차이 12.0→4.6dB, 잔잔한 참고곡 -17.1 LUFS, 리미터 끄면 +6.9dB, mp3는 ffmpeg 없이 ✓·m4a는 ffmpeg 필요, 10분 11.4초·메모리 2.9GB, 16분 ✗, 모노는 넓이 0%, 같은 이름 덮어씀) | 내 곡을 프로 곡처럼 | ★3 |
| ✅ Day 27 | slhck/ffmpeg-normalize | 여러 파일 소리 크기 맞추기 | 독일 | 1.5천 | pip `ffmpeg-normalize` | -21.8→-23.0 LUFS (11/22 재확인: 1.45.2, 설치 2.5초·함께 설치되는 프로그램 8개, 가상 녹음 4개 -42.1~-10.1 → -22.7~-23.1 LUFS 2.35초, 기본 결과 .mkv(mp3는 -c:a·-ext), -t -14는 말소리 최고점 제한으로 -15.4~-15.9, 영상 그림 그대로·소리 96kHz로 바뀜(-ar 48000), 최고점 맞추기는 9.3 차이, 60분 111.4초, 같은 이름 결과 건너뜀·소리 없는 영상 오류) | 볼륨 들쭉날쭉 해결 | ★3 |
| ✅ Day 36 | adefossez/seewav | 음악을 춤추는 파형 영상으로 | 프랑스 | 300 | pip `seewav` | 15초 mp4, 7초 (11/29 재확인: 0.1.1, 첫 설치 7.1초·함께 설치되는 프로그램 3개 64.3MB, ffmpeg 필요, 30초 노래 기본 480×300 11.1초·1920×1080 52.3초·1080×1920 53.0초(CPU 4개), 3분 노래 1080p 5분 16초, 소리 포함, 홀수 크기 실패+0바이트 파일, 영상 파일 입력 불가, 같은 이름 덮어씀) | 노래 하나로 비주얼라이저 | ★3 |
|  | espeak-ng/espeak-ng | 인터넷·모델 없이 한국어 읽어 주기 | 국제 커뮤니티 | 7천 | npm `espeak-ng` | 4.66초 WAV (발음 품질 귀로 확인 필요) | 오프라인 한국어 TTS | ★3 |
|  | s-macke/SAM | 1982년 로봇 목소리 합성기 | 미국(원작) | 1.5천 | npm `sam-js` | 0.2초 (귀로 확인 필요) | 40년 전 컴퓨터 목소리 | ★3 |
|  | aubio/aubio · Rainbow-Dreamer/musicpy · grumdrig/jsfxr | 튜너·박자 / 코드로 작곡 / 8비트 효과음 | 프랑스·중국·미국 | 3.8천·1.5천·300 | pip·pip·npm | 성공 | 마리오 코인 소리 만들기 등 | ★2 |

## 문서·PDF·생산성
| 추천 | 저장소 | 한 줄 | 만든 곳 | 별 | 설치 | 테스트 결과 | 숏폼 훅 | 쓸모 |
|---|---|---|---|---|---|---|---|---|
| ⭐ ✅ Day 6 | marp-team/marp-cli | 메모장 글로 발표 슬라이드 PDF·PPTX | 일본 | 3.9천 | npm `@marp-team/marp-cli` | 3쪽 PDF 4초, 수정 가능한 PPTX 4.6초, 한글 OK (`--no-stdin` 필수) | 텍스트 10줄이 5초 만에 PPT | ★4 |
| ⭐ ✅ Day 8 | tfeldmann/organize | 규칙대로 폴더 자동 정리 | 독일 | 3.2천 | pip `organize-tool` | 0.8초, 한글 파일명 OK, 중복도 알려 줌 (11/4 재확인: 3.3.0, 27개 0.39초, 내용으로 영수증 PDF 찾기 OK, 스캔 PDF·하위 폴더 중복은 못 잡음) | 다운로드 폴더 1초 정리 | ★4 |
| ⭐ ✅ Day 15 | qarmin/czkawka | 중복·비슷한 파일 찾아 용량 확보 | 폴란드 | 3.5만 | crates `czkawka_cli` (빌드 13분) | 0.1초에 중복 2그룹 (11/11 재확인: 12.0.2, 빌드 8분 18초, 41개 중 복사본 10개·79.7MB 0.16초, 기본은 8KB 미만 건너뜀, 비슷한 사진 차이 15+돌림에서 고친 사진 6장 중 5장·다른 그림 오탐 1건, AEN 자동 지우기가 원본 폴더 파일 포함 → -r 필요, 화면 프로그램 krokiet은 cargo 빌드가 15분 넘게 끝나지 않아 중단(영상 렌더링과 CPU를 나눠 씀)) | '최종_진짜최종' 찾기 | ★4 |
| ✅ Day 12 | microsoft/markitdown | PDF·워드·엑셀·PPT를 텍스트로 | 미국 MS | 19만 | pip `markitdown[all]` | docx 1.9초(표·목록 유지), PDF 2.7초 (11/8 재확인: 0.1.9, 문서 하나 0.8~1.05초, 100쪽 PDF 9.78초, 스캔 PDF·사진 0자, 엑셀 빈칸 NaN, HWP 변환기 없음) | 문서를 ChatGPT용 글로 | ★4 |
| ✅ Day 20 | ocrmypdf/OCRmyPDF | 스캔 PDF를 검색되는 PDF로 | 미국 | 3.5만 | pip `ocrmypdf` (venv 권장) | 한글 영수증 7.4초, 일부 글자 깨짐 (11/15 재확인: 17.14.1, Ghostscript 없이 작동, 기본 읽기는 한국어 문서 줄 빠짐 → `--tesseract-pagesegmode 4`로 가정통신문 100%, 표 안 글자 79.4%, `--deskew` 6도는 못 잡음) | 영수증 PDF가 Ctrl+F로 검색 | ★4 |
|  | simonhaenisch/md-to-pdf | 마크다운을 보고서 PDF로 | 독일 | 2천 | npm `md-to-pdf` | 4.1초, 한글 OK | 메모가 보고서처럼 | ★3 |
|  | rendercv/rendercv | 설정 파일 하나로 디자이너급 이력서 | 튀르키예 | 1.8만 | pip `rendercv<2` | 영문만 됨(한글 실패), 최신판은 다운로드 막힘 | 이력서 디자인 끝 | ★3 |

## 개인정보·보안·생활
| 추천 | 저장소 | 한 줄 | 만든 곳 | 별 | 설치 | 테스트 결과 | 숏폼 훅 | 쓸모 |
|---|---|---|---|---|---|---|---|---|
| ⭐ ✅ Day 37 | ORB-HD/deface | 사진·영상 속 얼굴 자동 블러 | 독일 하이델베르크대 | 1.6천 | pip `deface` (모델 내장) | 0.8초, 얼굴만 정확히 블러 (11/30 재확인: 1.5.0, 첫 설치 10.9초·함께 설치되는 프로그램 12개 약 697MB, ffmpeg 함께 설치됨, 공개 사진으로 만든 가상 단체 사진 1920×1080 0.69초 얼굴 6/6·고양이 그대로, 조건 12가지 중 9가지(7px·많이 흐림·눈 아래 가림 놓침), 문턱값 0.02 → 62곳, 영상 12초 35.9초·기본 소리 빠짐(-k 유지), EXIF·GPS 기본 삭제, `py -m deface` 안 됨 → `py -m deface.deface`, 같은 이름 덮어씀, 오류에도 종료 코드 0) | 단톡방 올리기 전 모자이크 | ★5 |
| ⭐ ✅ Day 4 | dropbox/zxcvbn | 내 비밀번호가 몇 초 만에 뚫리는지 | 미국 Dropbox | 1.6만 | pip `zxcvbn` | password1 '1초 미만' / 긴 문장 '수백 년' | 내 비번은 몇 초? | ★5 |
| ⭐ ✅ Day 10 | beancount/fava | 텍스트 가계부를 차트 대시보드로 | 독일 | 2.6천 | pip `fava` | 가상 9개월 가계부 → 월별 막대그래프 화면 (11/6 재확인: 1.30.16, 453건 검사 0.13초·화면 0.6초, 한국어 화면 OK, 계정 이름은 영어 대문자로 시작해야 함, 10년치 6,475건 0.69초) | 메모장 가계부가 대시보드로 | ★4 |
|  | thampiman/reverse-geocoder | 사진 GPS → 동네 이름 (오프라인) | 개인 | 1.9천 | pip `reverse_geocoder` | 가짜 남산 좌표 → Seoul, 0.6초  (11/11 재확인: 1.5.1, 한국 지명 153곳뿐 · Enjitsu·Neietsu 같은 옛 일본식 표기 섞임, 해운대 → Kijang) | 사진 한 장으로 사는 동네가 드러난다 | ★4 |
|  | RapidAI/RapidOCR | CPU에서 도는 OCR | 중국 | 8.4천 | pip `rapidocr_onnxruntime` | 영문·숫자 영수증 정확, **한글 못 읽음** | 영수증 → 가계부 | ★3 |
| ✅ Day 24 | str4d/rage (원본 age) | 파일을 열쇠로 잠그는 암호화 | 뉴질랜드 | 3.7천 | crates `rage` (빌드 4.5분) | 한글 일기 암호화·복원 (11/20 재확인: 0.12.1, 설치 약 89초, 852바이트 일기 잠그기 0.003초 +350바이트·'비밀번호' 3줄→0줄, 다른 열쇠·1바이트 바꿈·끝 자름 모두 열기 거부, 암호 문장 -p 열기 약 1.6초(scrypt 2^19)·빈칸이면 낱말 10개 자동, 받는 사람 2명 OK, 폴더는 tar로 묶어야 함, 1GB 잠그기 1.59초·열기 2.15초, -o 기존 파일 묻지 않고 덮어씀, pinentry 있으면 암호 입력 창이 뜸, GitHub 페이지 접속 막혀 별 수 다시 확인 못 함, Windows winget str4d.rage는 목록 사이트 기준) | 비밀 일기 잠그기 | ★3 |
| ✅ Day 29 (segno) | heuer/segno · redacted/XKCD-password-generator | 와이파이 QR · 외우기 쉬운 비밀번호 | 독일·개인 | 800·1.4천 | pip `segno`·`xkcdpass` | 성공 (11/24 재확인: segno 1.6.6, 설치 0.61초·함께 설치되는 프로그램 0개, 와이파이 QR 0.06초 29칸·zxing-cpp 읽기 OK(한글 이름), MECARD 33칸·vCard 41칸, 한글 984자까지, 가운데 10% 가림은 H만 성공·15%는 모두 실패, 색 5가지 OK, 여백 0칸은 어두운 바탕에서 실패, 1,000장 2.1초, `python -m segno` 안 됨 → `-m segno.cli`, 휴대폰 카메라 확인 못 함, 별 822) | zxcvbn 편과 묶기 | ★3 |
|  | sml2h3/ddddocr | 보안문자(캡차) 읽는 AI | 중국 | 1.5만 | pip `ddddocr` | 5자 중 4자 | 캡차는 사람만 읽을까? | ★3 |
|  | ShieldMnt/invisible-watermark | AI 그림에 숨은 표식 | 미국 | 2천 | pip `invisible-watermark` | 파이썬 + dwtDctSvd 방식만 안정 | AI 그림의 숨은 도장 | ★3 |
| ✅ Day 38 (genanki) | kerrickstaley/genanki · miurahr/pykakasi | Anki 카드 파일 만들기 · 일본어 한자 읽기 | 미국·일본 | 2.8천·500 | pip | 성공 (12/1 재확인: genanki 0.13.1, 설치 1.0초·함께 설치되는 프로그램 4개 약 3.6MB, 명령어 없음 → 예제 파일 단어장만들기.py, 가상 단어 40개 → 카드 80장 0.02초·52.2KB, Anki 공식 파이썬 라이브러리 anki 26.09.4로 불러오기 확인(Anki 화면 프로그램 없음), 빈칸 문장 10개 → 17장, 그림 5+소리 1 → 77KB, 기본 GUID로 고쳐 다시 넣으면 48개(중복 3)·앞면 GUID 45개, 1초 안 다시 만들면 반영 안 됨, CP949 CSV는 UTF-8로 읽으면 오류, 1만 개 0.24초·3.12MB) | 여행 회화 카드 1초 | ★3 |

## 호기심·재미
| 추천 | 저장소 | 한 줄 | 만든 곳 | 별 | 설치 | 테스트 결과 | 숏폼 훅 | 쓸모 |
|---|---|---|---|---|---|---|---|---|
| ⭐ ✅ Day 22 | svenstaro/genact | 아무것도 안 하면서 바쁜 척하는 가짜 작업 화면 | 독일 | 1.2만 | crates `genact` (윈도우 exe 있음) | 빌드 3분, 가짜 커널 컴파일 로그 (11/17 재확인: 1.6.0, 빌드 90초·Windows exe 977KB, 장면 21가지 중 12가지 1분 안에 끝남(9.5~56.1초)·9가지 약 90초+, download 213MiB 표시 → 파일 0개, 그래픽카드 없이 채굴 화면, CPU 0.04%·메모리 6.3MB, 인터넷 끊어도 작동, 명령 창 없이 파이프로 넘기면 ansible 오류, 글자는 영어만, --inhibit 효과·웹 버전 확인 못 함) | 상사 지나갈 때 켜두는 화면 | ★5 |
| ⭐ ✅ Day 25 | kitao/pyxel | pip 한 줄로 8비트 레트로 게임 | 일본 | 1.9만 | pip `pyxel` | 예제 플랫포머 게임 화면 확인(Xvfb) (11/21 재확인: 3.0.3, 설치 1.1초·27.2MB·함께 설치되는 프로그램 0개, 별 줍기 40줄 게임 초당 30장, 내장 글꼴 한글 빈칸 → Font(ttc) 지정 시 보임·메모리 141→458MB, gen_bgm 8가지 각 0.02초 안·WAV 저장, package 1.5KB·app2html 2.2KB(kitao.dev 막혀 웹 실행 확인 못 함), 별 17.8k) | 패미컴 감성 게임 | ★5 |
| ⭐ ✅ Day 16 | ChrisBuilds/terminaltexteffects | 글자가 해독·폭발하는 영화 효과 | 개인 | 4.3천 | pip `terminaltexteffects` | 14초 애니메이션 (11/12 재확인: 0.15.0, 효과 37가지 0.1~23.3초·25개 5초 안, 한글 마지막 화면 기본·가로 40칸 무대 36/37 · 가로 전체 무대 13/37, middleout 끝 글자 겹침, 움직이는 동안 한글 줄 밀림, 영상 저장 기능 없음) | 글자가 암호 해독되듯 | ★4 |
|  | unhappychoice/gitlogue | 코드 기록을 타이핑 영화처럼 재생 | 일본 | 5.2천 | crates `gitlogue` (빌드 7분) | 15초 녹화 | 8년 전 코드가 다시 타이핑된다 | ★4 |
|  | shinshin86/oh-my-logo | 거대한 그라데이션 글자 로고 | 일본 | 1.6천 | npm `oh-my-logo` | 즉시 출력 | 내 이름을 Claude Code 로고처럼 | ★4 |
|  | adamsky/globe · cowboy8625/rusty-rain | 터미널에서 도는 지구본 · 매트릭스 글자 비 | 개인 | 700·500 | crates `globe-cli`·`rusty-rain` | 회전(`-c 0.5 -g 0.5`)·글자 비 확인 | 글자로 만든 지구가 돈다 | ★4 |
|  | taichi-dev/taichi | 파이썬 30줄로 프랙털 애니메이션 | 중국 | 2.8만 | pip `taichi` | 60프레임 5.7초 | 무한 프랙털 | ★3 |
|  | peterbrittain/asciimatics | 터미널 불꽃놀이 | 영국 | 4.3천 | pip `asciimatics` | 직접 쓴 15줄 스크립트로 확인 | 터미널 불꽃놀이 | ★3 |
|  | git-truck/git-truck | 프로젝트 속을 버블 지도로 | 덴마크 | 800 | npm `git-truck` | 대시보드 화면 확인 | 프로젝트가 지도처럼 | ★3 |
|  | kraanzu/smassh · viblo/pymunk | 터미널 타자 게임 · 2D 물리(행성 궤도) | 인도·스웨덴 | 2.1천·1.1천 | pip | 화면 확인 | 공 100개가 궤도를 돈다 | ★2~3 |

## 안 되는 것 (다시 시도하지 않기)
- **모델 다운로드가 막힘**: whisper·piper·kokoro·demucs·spleeter, argos-translate(한국어 모델), PDFMathTranslate, AI 글 판별(Binoculars 등)
- **인터넷 서비스에 연결해야 함**: edge-tts, gTTS, yt-dlp·spotDL(YouTube), mapscii·prettymaps·osmnx(지도), starplot(별자리, DuckDB 확장 차단), wttr.in
- **Go 패키지 (proxy.golang.org 차단)**: pdfcpu, maaslalani/invoice, primitive, ascii-image-converter
- **시스템 라이브러리가 필요한데 apt가 막힘**: manim, silicon, tplay, trianglify
- **GUI 설치형이거나 클론해서 빌드해야 함**: Stirling-PDF, PhotoCraft, Concat, Umi-OCR, VoiceStudio, ComfyUI
- **사람 얼굴이 나온 CC0 사진을 구할 수 없음 (11/7)**: ORB-HD/deface(얼굴 블러) — 위키미디어·NASA 사진 서버 차단, scikit-image에는 우주인 1장뿐. 얼굴 사진을 운영자가 제공하면 가능 → **11/30 해결(Day 37)**: scikit-image의 우주인(퍼블릭 도메인)·사진사(CC0) 2장을 여러 크기·흑백·좌우 반전으로 붙여 가상 단체 사진을 만듦
- **설치 빌드 실패 (12/05)**: thampiman/reverse-geocoder — PyPI 1.5.1(2016)이 소스 파일만 있어 파이썬 3.13에서 `Failed building wheel for reverse_geocoder`
- **기타**: pixelsort(Pillow 11과 호환 안 됨), @squoosh/cli(Node 22에서 크래시), pdfly(OpenSSL 인식 실패), pdf2docx(한글 띄어쓰기 사라짐), PyBoy(게임 ROM 없음)
- **화면 프로그램 빌드가 너무 오래 걸림 (11/11)**: krokiet(crates, Slint 화면) — `cargo install krokiet` 15분 넘게(다른 작업과 CPU를 나눠 씀) 끝나지 않아 중단. 명령어판 czkawka_cli는 8분 18초
- **설치가 보안 확인에서 거부됨 (11/4)**: xevrion/hatchzip (crates, 10월 22일 등록된 새 패키지라 `cargo install` 거부), 같은 날 venv 안 `pip install`도 한 번 거부됨 → 전역 `pip install --break-system-packages`로는 설치됨
