# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` | 시연용 가상 자료를 만듦 → `sample/`(커밋하지 않음): `가상브이로그목소리.wav`(espeak-ng 합성 목소리 4문장 21.8초) · `가상기타.wav`(직접 계산한 기타 줄 소리 코드 4개 8.6초) · `가상목소리.mp3`·`.m4a`(ffmpeg로 바꿈) · `가상60분녹음.wav`(목소리를 되풀이한 60분, 317.5MB) · 합성 목소리는 `tts/`(npm `espeak-ng`, `npm install` 먼저) |
| `bench.py` | pedalboard 0.9.26으로 ① 새 가상환경 설치 ② 예제 파일 효과 8가지(처리 시간·길이·목소리 높이·3.4kHz 위 소리 비율·크기) ③ 울림을 그냥 걸 때 끝이 잘리는지 ④ `--속도 1.5`·`0.8` ⑤ mp3 읽기·쓰기, m4a 읽기 ⑥ 60분 녹음(다듬기·동굴·다람쥐, 메모리) ⑦ 같은 이름 저장 ⑧ 가상 기타 '기타록' ⑨ 효과 이름 오타를 재서 → `results.json`, 결과 파일은 `work/out/`(커밋하지 않음) |
| `mkdata.py` | `work/out/`의 실제 결과 파일에서 소리 모양(WAVE)·목소리 높이(PITCH)·높낮이별 에너지(SPEC)·소리 크기(LEVEL) → `render/data.js` |
| `tools_win/소리효과.py` | 예제 파일: 효과 이름(동굴·메아리·전화기·라디오·다람쥐·굵은목소리·로봇·다듬기·기타록·원래대로) · `--속도` · `--mp3` · `--목록` → `이름_효과.wav`, 이미 있으면 `(2)`… (덮어쓰지 않음) · 울림·메아리는 뒤에 조용한 시간을 붙여 끝 울림을 살림 · 읽지 못하는 파일은 wav·mp3로 바꾸라고 안내 |
| `tools_win/소리효과.bat` | Windows용: 녹음 파일을 끌어다 놓으면 1~9번 효과 중 골라 같은 폴더의 .py로 처리 (UTF-8 · CRLF · `chcp 65001`). 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (날짜 폴더에서 `bash ../tools/record_terminal.sh demo/demo.sh media/terminal.gif`) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, pedalboard는 "페달보드", Spotify는 "스포티파이") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-04-unsilence 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `waveCard`(소리 모양 카드) · `pedal`(효과 페달) · `pitchGraph`(목소리 높이 점) · `specBars`(높낮이 막대) · `levelGraph` · `hbars` |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 4장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `pip install pedalboard` → (`tts/`에서 `npm install`) → `python3 mksample.py` → `python3 bench.py`(약 2분 20초, 다람쥐 60분이 대부분) → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개(시간 측정 기준), 파이썬 3.13.18, pedalboard 0.9.26(numpy 2.5.5), ffmpeg(mp3·m4a 견본 만들기만), 한글 글꼴 Noto Sans CJK, 화면 렌더링은 Playwright + Chromium
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐(두 번 돌린 사이 다람쥐 0.78 → 0.67초) → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`pedalboard-long-voice-bgm.mp4` 등)
