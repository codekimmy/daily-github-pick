# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` | 시연용 가상 자료를 만듦 → `sample/`(커밋하지 않음): `가상내노래.wav`(직접 계산한 피아노·베이스·북 소리 40초, 높은 소리를 깎고 가운데로 몰고 -25 LUFS로 작게) · `가상참고곡_신나는.wav`(밝고 넓고 큰 곡) · `가상참고곡_잔잔한.wav`(낮은 소리가 많은 중간 크기 곡) · mp3·모노·0.05초·10분·16분 파일 (ffmpeg로 mp3 만들기) |
| `measure.py` | 소리 파일 재기: 크기(LUFS, pyloudnorm) · 최고점 · 4kHz 위·150Hz 아래 비율 · 좌우 넓이(가운데 소리 대비 양옆 소리 %) · 높낮이 28칸 |
| `bench.py` | matchering 2.0.6으로 ① 새 가상환경 설치 ② 신나는·잔잔한 참고곡에 맞추기(시간·크기·넓이·모양 차이) ③ 리미터 끔 ④ 저장 형식 4가지 ⑤ 예제 파일로 기본·같은 이름·mp3·미리듣기·mp3 입력(ffmpeg 없음)·m4a(ffmpeg 없음/있음)·모노·같은 파일·짧은 파일·16분·없는 파일 ⑥ 같은 이름 덮어쓰기 ⑦ 10분 노래(시간·메모리) ⑧ 명령어 있는지 → `results.json`, 결과 파일은 `work/out/`(커밋하지 않음) |
| `mkdata.py` | 가상 자료와 `work/out/`의 실제 결과 파일에서 소리 모양(WAVE)·높낮이 28칸(SPEC)·좌우 퍼짐 점(DOTS) → `render/data.js` |
| `tools_win/참고곡맞추기.py` | 예제 파일: `내노래 참고곡 [--mp3 | --24비트] [--미리듣기]` → `내노래_맞춤.wav`, 이미 있으면 `(2)`… (덮어쓰지 않음) · matchering 오류 번호를 한국어 안내로 바꿈 |
| `tools_win/참고곡맞추기.bat` | Windows용: 내 노래를 끌어다 놓으면 참고곡을 창에 끌어 넣게 묻고, 1 wav · 2 mp3 · 3 미리듣기 중 골라 같은 폴더의 .py로 처리 (UTF-8 · CRLF · `chcp 65001`). 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (날짜 폴더에서 `bash ../tools/record_terminal.sh demo/demo.sh media/terminal.gif`) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, matchering은 "매처링", LUFS는 "러프스") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-06-pedalboard 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `meter`(크기 자) · `specCard`(높낮이 막대 + 참고곡 점선) · `dotsCard`(좌우 퍼짐 점) · `waveCard`(전→후 소리 모양, 0dB 넘침 빨강) · 견본 옷 그림 |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 4장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `pip install matchering pyloudnorm` → `python3 mksample.py` → `python3 bench.py`(약 1분) → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개(시간 측정 기준), 파이썬 3.13.18, matchering 2.0.6(numpy 2.5.x, soundfile 0.14.0, libsndfile 1.2.2), ffmpeg(mp3·m4a 견본 만들기와 m4a 시험), 한글 글꼴 Noto Sans CJK(`apt-get install fonts-noto-cjk`), 화면 렌더링은 Playwright(파이썬) + `/usr/bin/google-chrome`
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐(두 번 돌린 사이 신나는 0.71 → 0.55초) → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`matchering-long-voice-bgm.mp4` 등)
