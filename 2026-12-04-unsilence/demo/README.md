# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` | 시연용 가상 자료를 만듦 → `sample/`: `분리수거강의.mp4`(99.6초, espeak-ng 합성 목소리 10문장 + 사이사이 칠판에 글씨가 써지는 조용한 시간 2~12초, 오른쪽 위 '원본 시계') · `분리수거강의_선풍기.mp4`(같은 강의 + 선풍기 같은 잡음 -32 dBFS 안팎) · `동네수다팟캐스트.mp3`(두 목소리 7문장, 50.6초) · `소리없는화면.mp4`(소리 줄 없음) · 구간 시각은 `sample_timeline.json` · 합성 목소리는 `tts/`(npm `espeak-ng`, `npm install` 먼저) |
| `bench.py` | unsilence 1.0.9로 ① 기본 ② `-as 1.25 -ss 8` ③ `-ss 20` ④ `-sv 0` ⑤ 선풍기 강의 기본·`-sl -25`·`-20`·`-15` ⑥ 팟캐스트 `-ao`·`-ao` 없이(180초 제한) ⑦ 소리 없는 영상(180초 제한) ⑧ 띄어쓰기 이름 ⑨ 같은 이름(-y 없이 n) ⑩ 10분 강의·`-t 4` ⑪ 새 가상환경 설치(setuptools 없을 때 오류)를 재고, unsilence 라이브러리로 찾은 구간 수를 셈 → `results.json`, 결과 파일은 `work/out/`(커밋하지 않음) |
| `mkdata.py` | 구간(IV)·0.1초마다 소리 최고점(LV)·원본/결과 영상 화면(`render/img/`) → `render/data.js` |
| `tools_win/조용한곳빨리감기.py` | 예제 파일: 파일·폴더 여러 개 · `--몰아보기`(1.25배·8배) · `--잡음`(-sl -20) → `이름_빨리감기.확장자`, 이미 있으면 `(2)`… (덮어쓰지 않음) · 녹음 파일은 `-ao` 자동 · 소리 없는 영상 건너뜀 · 거의 줄지 않으면 `--잡음` 안내 |
| `tools_win/조용한곳빨리감기.bat` | Windows용: 영상·녹음·폴더를 끌어다 놓으면 1 기본 / 2 몰아보기 / 3 잡음 중 골라 같은 폴더의 .py로 처리 (UTF-8 · CRLF · `chcp 65001`). 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (`PATH=/tmp/us/bin:$PATH tools/record_terminal.sh demo/demo.sh media/terminal.gif`, 날짜 폴더에서) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, unsilence는 "언사일런스", ffmpeg는 "에프에프 엠펙") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-03-pdf2docx 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `segBar`(구간 막대) · `remote`(리모컨) · `lvGraph`(소리 크기 그래프) · `screen`(영상 화면 카드) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 3장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `python3 -m venv /tmp/us && /tmp/us/bin/pip install unsilence "setuptools<80"` → (`tts/`에서 `npm install`) → `python3 mksample.py` → `python3 bench.py` → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개(시간 측정 기준), 파이썬 3.13.18, ffmpeg 6.1.1, unsilence 1.0.9(rich 10.10.0 등 4개 + setuptools 79.0.1), 한글 글꼴 Noto Sans CJK, 화면 렌더링은 Playwright + Chromium
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐 → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것. bench.py는 멈추는 두 경우 때문에 6분 넘게 걸림

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`unsilence-long-voice-bgm.mp4` 등)
