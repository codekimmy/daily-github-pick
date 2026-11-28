# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` → `sample/` | 시연용 가상 소리를 코드로 합성 (가상노래.wav·mp3 30초 스테레오 · 가상말소리.wav·mp3 20초 · 화면있는영상.mp4 5초 오류 시험용). 실제 노래·녹음 아님. wav는 크기 때문에 커밋하지 않음(`sample/.gitignore`, 다시 실행하면 생김) |
| `bench.py` | 새 가상환경에 seewav 0.1.1 설치(시간·함께 설치되는 것·크기) → ① 기본 ② 유튜브·쇼츠 크기(임시 폴더 크기) ③ 색·흰 바탕·막대 100/20·스테레오 ④ 구간만·말소리 ⑤ 3분 노래(기본·유튜브 크기) ⑥ 오류(영상 파일·없는 파일·홀수 크기·모노에 --stereo·띄어쓰기 이름·덮어쓰기·ffmpeg 없음) → `results.json`, 정지 화면은 `render/img/`. 작업 폴더 `/tmp/seewav-bench` (CPU 4개에서 약 15분) |
| `mkdata.py` | results.json → `render/data.js` (RES) + **WAVE**: seewav 의 `visualize()`를 그대로 돌리며 그림 저장 함수만 가로채 받은 막대 높이(30프레임, 막대 50개, 0~99) — 영상 속 막대는 seewav 가 같은 소리로 그린 막대와 같은 높이 |
| `demo.sh` | 터미널 녹화용 (`tools/record_terminal.sh demo/demo.sh media/terminal.gif`, 날짜 폴더에서, `seewav`·ffmpeg 가 PATH 에 있어야 함 — 가상환경 bin 은 PATH **뒤쪽**에 붙여야 녹화 도구의 파이썬(pyte)이 그대로 쓰임) |
| `tools_win/파형영상.bat` | Windows용: 노래 파일을 끌어다 놓으면 1 = 유튜브 가로 / 2 = 쇼츠 세로 / 3 = 기본 크기로 `이름_파형.mp4` (있으면 덮어쓸지 물음). 안 실행 방식(`py -m seewav`, 같은 크기 옵션)은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장) → 말하는 시간(6.3글자/초, 최소 3초) + 쉼(1.1초 · 장 사이 1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-11-28-stegano 도구를 고쳐 씀) |
| `render/img/*` | seewav 가 실제로 만든 영상에서 뽑은 정지 화면 (yt-quiet·yt-loud·yt-silent = 유튜브 크기 3·18·25초, shorts-loud, color-white, bars100, bars20, stereo, talk) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇, 춤추는 소리 막대 `M.waveBars`(이 편에서 motion.js 에 더함) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 3장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `python3 mksample.py` → `python3 bench.py` → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 20.2,50,61.9,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 파이썬 3.13, seewav 0.1.1(numpy 2.5.5 · pycairo 1.29.2 · tqdm 4.70.1), ffmpeg 6.1.1, asciinema + cast2gif.py, 한글 글꼴 Noto Sans CJK(이번 작업 공간에는 없어 `apt-get install fonts-noto-cjk`로 설치)
주의: bench.py 를 다시 돌리면 시간 숫자가 달라짐 → script.py 대본 속 읽는 숫자(오십이 초 등)도 results.json 에 맞춰 고칠 것. 설치 시간은 첫 설치(7.09초)를 `install.first_pip_sec`에 따로 적어 둠(bench 의 pip_sec 는 내려받은 파일 캐시를 썼을 수 있는 두 번째 설치)

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사(`split.py`, `place.py`, `calm_bgm.py`, `add_bgm.py`) → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`(page.html 사본, timing-voice.js 읽기)로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`seewav-long-voice-bgm.mp4` 등)
