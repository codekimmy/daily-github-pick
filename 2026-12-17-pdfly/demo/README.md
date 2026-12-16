# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` → `sample/` | 시연용 가상 자료 만들기: 연말정산 증빙 PDF 4개(의료비·교육비 2쪽·기부금·안경), 관리비 안내문 8쪽(2·7쪽 광고, 8쪽 빈 쪽), 영수증 사진 JPG 3장(3000×4000), 비밀번호 걸린 카드 명세서(비밀번호 960101). 이름·금액·사업자번호는 모두 가상, 쪽마다 '시연용 가상 자료' 표시. 글꼴 나눔고딕(OFL), 암호 PDF는 pikepdf로 만듦 |
| `bench.py` | pdfly 0.7.1로 ① 새 가상 환경 설치(시간·크기·함께 설치되는 프로그램 수) ② 합치기 ③ 쪽 빼기(`1 6:8`) ④ 사진 → PDF ⑤ 비밀번호 PDF(실패 → decrypt → 합치기, 틀린 비밀번호) ⑥ 쪽 번호 0부터(`2` 입력 실수) ⑦ 없는 쪽 번호 ⑧ 덮어쓰기 ⑨ 8쪽 PDF 30개 합치기 ⑩ HWP 넣기 ⑪ 원본 그대로인지 → `results.json`, 결과 파일은 `work/`(커밋하지 않음). README의 `cat … 0:3`(1~3쪽 뽑기)·`rotate 90 :3`(1~3쪽 돌리기)은 같은 날 손으로 한 번 더 실행해 3쪽·[90,90,90,0…]을 확인 |
| `mkdata.py` | `work/`의 결과 PDF를 pypdfium2로 쪽마다 그려(폭 360) `render/img/`(m1~5 합친 5쪽 · a1~8 관리비 · c1 풀린 명세서 · p1~3 사진), 측정값 → `render/data.js`(RES·IM) |
| `tools_win/PDF정리.bat` | Windows용: PDF·사진·폴더를 끌어다 놓으면 1 합치기 · 2 쪽 빼기(1쪽부터 세는 번호 → pdfly 번호로 바꿈) · 3 사진을 PDF로 · 4 비밀번호 풀기 중 골라 원본과 같은 폴더에 만듦, 같은 이름이면 `(2)` (UTF-8 · CRLF · `chcp 65001`). 안 명령은 리눅스에서 같은 옵션으로 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (날짜 폴더에서 `bash ../tools/record_terminal.sh demo/demo.sh media/terminal.gif`) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, pdfly는 "피디에프 플라이") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-07-kordoc 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 10개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `pageCard`(실제 결과 PDF 쪽 그림 + 쪽 번호 꼬리표 + 뺄 쪽 빨간 ✗) · `staple`(쪽이 모이면 스테이플러 심이 '탁') · 뺄 쪽이 위로 빠지고 남은 쪽이 틈을 메우는 움직임. page.html은 쪽 그림을 다 읽은 뒤 시작 |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 4장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `python3 mksample.py` → `python3 bench.py`(약 15초, 새 가상 환경에 pip 설치 포함) → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, Python 3.13, pdfly 0.7.1·pypdf 7.4.0(PyPI), 한글 글꼴 Noto Sans CJK·나눔고딕(작업 공간에 없어 raw.githubusercontent.com의 notofonts/noto-cjk·google/fonts에서 받음), 화면 렌더링은 Playwright(파이썬 1.63.0) + Chromium
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐(0.5~0.8초 사이에서 바뀜) → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링 (page-voice.html도 쪽 그림을 먼저 읽는 부분을 그대로 둘 것)
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`pdfly-long-voice-bgm.mp4` 등)
