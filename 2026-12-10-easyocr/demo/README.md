# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` | 시연용 가상 그림을 만듦 → `sample/`(커밋하지 않음): `가상_단톡방공지.png`(720×1280) · `가상_관리비안내문.jpg`(2.2° 기울임 + 그림자, 화질 72) · `강의캡처/강의_01~10.png`(1280×720 엑셀 강의 화면) · `가상_택배문자.png` · `가상_작은글씨.png`(같은 글을 180×60으로 줄임) · `가상_누운사진.png`(90° 돌림) + 정답 글 `truth.json` |
| `bench.py` | EasyOCR 1.7.2 명령어(`python -m easyocr.cli -l ko en --detail 0 --gpu False`)로 그림마다 읽기 → 시간·정답 글자 중 그대로 나온 글자 수(순서 무시, 빠진 글자 수) · 누운 사진 `--rotation_info` · 강의 10장 명령 10번 · `--tool` 예제 파일로 10장 폴더째 → `results.json`, 결과 글은 `work/out/`(커밋하지 않음) |
| `tess_compare.py` | 비교용 Tesseract 5.3.4 기본 설정(`kor+eng`, `apt-get install tesseract-ocr tesseract-ocr-kor`)으로 같은 그림 읽기 → `results.json`의 `tesseract` |
| `mkdata.py` | `results.json`·결과 글에서 화면용 자료(틀린 글자 표시 포함) → `render/data.js`, 그림을 `render/img/`로 복사 |
| `tools_win/글자꺼내기.py` | 예제 파일: `사진·폴더 … [--영어만] [--문단] [--모아보기]` → 사진과 같은 폴더에 `사진이름.txt`, 이미 있으면 `(2)`… (덮어쓰지 않음) · 사진을 바이트로 읽어 넘김(Windows 한글 경로 대비) · `--모아보기`는 `글자모음_날짜_시각.txt` |
| `tools_win/글자꺼내기.bat` | Windows용: 사진·폴더를 끌어다 놓으면 같은 폴더의 .py로 처리, 한 장이면 결과를 클립보드에 복사하고 폴더를 엶 (UTF-8 · CRLF · `chcp 65001`). 안의 .py는 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (날짜 폴더에서 `bash ../tools/record_terminal.sh demo/demo.sh media/terminal.gif`, `python`이 easyocr 설치된 파이썬을 가리키게 PATH 설정) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, EasyOCR은 "이지 오씨알") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-08-matchering 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 10개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `imgCard`(읽는 띠가 지나가는 사진 카드) · `ocrCard`(한 줄씩 나오는 글, 틀린 글자 빨강) · `fileTag` · `batchRow`(10장 진행 줄) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 4장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `python3 -m venv /tmp/eo && /tmp/eo/bin/pip install easyocr` → `python3 mksample.py` → `/tmp/eo/bin/python bench.py`(전체 실행, `--score`는 받은 결과 다시 채점) → `/tmp/eo/bin/python bench.py --tool` → `python3 tess_compare.py` → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`sample/`·`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음(CPU 실행), 파이썬 3.13.18, EasyOCR 1.7.2(torch 2.15.0, 함께 설치 44개 · 가상환경 약 5.6GB), 모델 `craft_mlt_25k.pth` + `korean_g2.pth` 약 99MB(`EASYOCR_MODULE_PATH`로 위치 지정), Tesseract 5.3.4, 한글 글꼴 Noto Sans CJK(`apt-get install fonts-noto-cjk`), 화면 렌더링은 Playwright(파이썬)
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐 → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-24-segno/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`easyocr-long-voice-bgm.mp4` 등)
