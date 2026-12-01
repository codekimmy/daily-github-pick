# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `sample/` | scikit-image 예제 사진: `rocket.png`(로켓 발사대 640×427, SpaceX 퍼블릭 도메인) · `coffee.png`(커피잔 600×400, CC0) |
| `bench.py` | seam-carving 1.1.0으로 ① 정사각형(640×427 → 427×427, 솔기 213줄) ② 옆으로 늘리기(640 → 760) ③ 피뢰탑 지우기 ④ 커피잔 지킬 곳 ⑤ 9:16(솔기 400줄) ⑥ 큰 사진(1920 → 1280)을 재고, 로켓 굵기(같은 가로줄에서 밝은 점이 이어진 개수)를 비교 → `results.json`, 결과 사진은 `out/`(커밋하지 않음) |
| `mkdata.py` | 솔기가 0 → 213줄로 늘어나는 단계 그림(`seam_NNN.jpg`)·폭이 줄어드는 그림(`carve_NNN.jpg`)·중요도 지도·결과 사진 → `render/img/`, 숫자 → `render/data.js` (RES · STEPS) |
| `tools_win/사진비율바꾸기.py` | 예제 파일: `사진.jpg --비율 1:1` · `가로 세로` · `--지킬곳 x1,y1,x2,y2(또는 흰색 마스크 PNG)` · `--지울곳 …` · `--앞으로`(forward energy) → `이름_솔기_가로x세로.jpg` |
| `tools_win/사진비율바꾸기.bat` | Windows용: 사진을 끌어다 놓으면 1 = 1:1 · 2 = 4:5 · 3 = 16:9 · 4 = 9:16 중에서 골라 바꿈. 같은 폴더의 사진비율바꾸기.py를 씀. 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (`tools/record_terminal.sh demo/demo.sh media/terminal.gif`, 날짜 폴더에서) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, seam-carving은 "심 카빙"으로 읽음) → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-01-genanki 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `seamSeq`(빨간 솔기가 늘어나는 사진) · `carveSeq`(솔기를 뺄수록 폭이 줄어드는 사진) · `photo`(사진 결과 카드) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 4장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `pip install seam-carving pillow scikit-image` → `python3 bench.py` → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개(시간 측정 기준), 파이썬 3, seam-carving 1.1.0(numpy · scipy · numba · llvmlite), 한글 글꼴 Noto Sans CJK(raw.githubusercontent.com의 notofonts/noto-cjk OTC 파일)
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐 → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`seam-carving-long-voice-bgm.mp4` 등)
