# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` | 시연용 가상 PDF 4개를 Chromium으로 만듦 → `sample/`: `관리비안내문.pdf`(1쪽, 표 10줄×4칸, 나눔고딕) · `독서모임회의록.pdf`(2쪽, 글머리표·두 칸 배치·그래프 그림·회비 표 6줄×5칸) · `글꼴조각본.pdf`(같은 안내문을 Noto Sans CJK로 → 글자마다 글꼴 조각(Type3)이 들어가 띄어쓰기가 따로 떨어진 PDF) · `스캔본.pdf`(안내문을 150dpi 그림으로만) · 모두 가상 문서 |
| `bench.py` | pdf2docx 0.5.13 `pdf2docx convert`로 ① 안내문 ② python-docx로 표 칸 4곳 고치기 ③ 글꼴 조각본 ④ 회의록 ⑤ `--pages=2 --zero_based_index=False` ⑥ 결과 이름 생략 ⑦ 스캔본 ⑧ 암호(없이·틀림·맞음) ⑨ 없는 파일 ⑩ 20쪽 문서 ⑪ 새 가상환경 설치 시간·크기를 재고, 글자 수·띄어쓰기·표 크기를 셈 → `results.json`, 결과 문서는 `out/`(커밋하지 않음) |
| `mkdata.py` | PDF 쪽 그림과 결과 워드 문서를 LibreOffice로 PDF로 다시 찍은 그림(Word 화면 아님) → `render/img/`, 숫자 → `render/data.js` (RES · SIZES) |
| `tools_win/PDF워드로.py` | 예제 파일: 파일·폴더 여러 개 · `--쪽 2-3`(1부터) · `--암호 1234`(빼면 물어봄) → `이름_워드.docx`, 이미 있으면 `(2)`… (덮어쓰지 않음) · 스캔본·띄어쓰기 줄어듦·없는 쪽 번호 알림 |
| `tools_win/PDF워드로.bat` | Windows용: PDF·폴더를 끌어다 놓으면 같은 폴더의 PDF워드로.py로 바꿈 (UTF-8 · `chcp 65001`). 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (`tools/record_terminal.sh demo/demo.sh media/terminal.gif`, 날짜 폴더에서) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, pdf2docx는 "피디에프 투 독스"로 읽음) → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-02-seam-carving 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `doc`(PDF·워드 쪽 그림을 종이 카드로 띄움) · `peel`(코팅 비닐이 비스듬히 벗겨지는 덮개) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 3장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `pip install pdf2docx python-docx playwright pillow` → `python3 mksample.py` → `python3 bench.py` → `python3 mkdata.py`(LibreOffice 필요) → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개(시간 측정 기준), 파이썬 3, pdf2docx 0.5.13(PyMuPDF 2.2 · python-docx · opencv-python-headless · numpy · onnxruntime 등 19개), LibreOffice(워드 문서 그림용), 한글 글꼴 나눔고딕·Noto Sans CJK
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐 → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`pdf2docx-long-voice-bgm.mp4` 등)
