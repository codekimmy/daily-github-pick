# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` → `sample/` | 시연용 가상 사진을 코드로 만듦: scikit-image 에 들어 있는 저작권 없는 공개 사진 3장(astronaut = NASA 퍼블릭 도메인, camera·chelsea = CC0)을 붙이고 바꿈 → 가상단체사진.jpg(1920×1080, 폴라로이드 7장 = 사람 6 + 고양이 1) · 조건/01~12.png(얼굴 조건 12가지) · 고양이.jpg · 웃는얼굴그림.png · 위치정보사진.jpg(가상 GPS 좌표) · 큰사진_4000.jpg · 가상영상.mp4(12초, 화음 소리). 실제 인물 사진 아님. mp4·큰 사진은 커밋하지 않음(`sample/.gitignore`, 다시 실행하면 생김) |
| `bench.py` | deface 1.5.0 으로 ① 단체 사진 ② 가리는 방식 4가지 ③ 조건 12가지·고양이·그림 ④ 문턱값 6가지 ⑤ 큰 사진·영상(기본·`-k`·`--scale`) ⑥ 위치 정보(기본·`-m`)·폴더째 두 번 ⑦ 덮어쓰기·오류 → `results.json` (설치 시간·크기 `install`, `py -m deface` 오류 `pym`, .bat 명령 확인 `bat_check`는 따로 재서 더함) |
| `mkdata.py` | results.json → `render/data.js` (RES) + **DET**: deface 의 얼굴 찾기가 돌려준 상자·점수(그림 대비 0~1) → 영상 속 점선 상자·점수·흐림 자리는 이 값 그대로. 결과 그림은 `render/img/` (deface 를 다시 실행해 만듦, 가상환경을 켜고 실행) |
| `demo.sh` | 터미널 녹화용 (`tools/record_terminal.sh demo/demo.sh media/terminal.gif`, 날짜 폴더에서, 가상환경 bin 을 PATH **뒤쪽**에 붙여야 녹화 도구의 파이썬(pyte)이 그대로 쓰임) |
| `tools_win/얼굴가림.bat` | Windows용: 사진·영상을 끌어다 놓으면(여러 개) 1 = 흐림 / 2 = 모자이크 / 3 = 검은 상자로 `이름_얼굴가림.확장자` (있으면 덮어쓸지 물음, 영상은 `-k`로 소리 유지). 안의 명령(`py -m deface.deface`, 같은 옵션)은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장) → 말하는 시간(6.3글자/초, 최소 3초) + 쉼(1.1초 · 장 사이 1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-11-29-seewav 도구를 고쳐 씀) |
| `render/img/*` | deface 가 실제로 만든 결과 그림 (collage-blur·mosaic·solid·img·t002·t09·scores, cond-out01~12, video-out-2·6·10 등) + 원본 축소본 |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 15개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇, 얼굴 흐림 스티커 `faces()`(이 편에서 새로 만듦) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 3장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: (가상환경에 `pip install deface scikit-image`) `python3 mksample.py` → `python3 bench.py` → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서, 시스템 파이썬) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only …` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13.18, deface 1.5.0(opencv-python 5.1.0.95 · scikit-image 0.26.0 · imageio-ffmpeg 0.8.2 등 12개, onnxruntime 없음 → OpenCV로 얼굴 찾기), asciinema + cast2gif.py, 한글 글꼴 Noto Sans CJK(`apt-get install fonts-noto-cjk`로 설치)
주의: bench.py 를 다시 돌리면 시간 숫자가 달라짐 → script.py 대본 속 읽는 숫자(영 쩜 칠 초 등)도 results.json 에 맞춰 고칠 것. 렌더링 스크립트는 가상환경이 아닌 시스템 파이썬(playwright 설치된 쪽)으로 실행

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사(`split.py`, `place.py`, `calm_bgm.py`, `add_bgm.py`) → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`(page.html 사본, timing-voice.js 읽기)로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`deface-long-voice-bgm.mp4` 등)
