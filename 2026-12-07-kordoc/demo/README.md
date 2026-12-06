# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `sample/결재표.hwp` | kordoc GitHub 저장소 `tests/fixtures/textbox-nested/textbox-nested.hwp`(MIT, 글은 모두 합성 — 한/글이 HWP 5.0으로 저장한 21,504바이트 결재표)를 이름만 바꿔 둔 것 |
| `sample/안내문.md` · `안내문_수정.md` | 이 채널이 만든 가상 가정통신문 21줄(이름·전화번호·이메일 모두 가상, `example.com`) · 수정본은 40명 → 45명, '점심 식사(도시락 지참)' |
| `bench.py` | kordoc 4.25.51로 ① 새 폴더 설치(기본·`--omit=optional`) ② HWP → 글·HWPX·쪽 그림 ③ 메모장 글 → 공문서·되읽기·표기법 검사 ④ 개인정보 가리기(기본·이름 포함) ⑤ 두 문서 대조 ⑥ PDF(Chromium으로 만든 안내문 PDF) → 글 ⑦ 가상 보고서 100개 절 ⑧ 글자 인식 모델·오류 문구·덮어쓰기를 재서 → `results.json`, 결과 파일은 `work/`(커밋하지 않음) |
| `mkdata.py` | `work/`의 kordoc 실제 쪽 그림을 잘라 줄여 `render/img/`(notice·notice_redact·approval.png), 실제 입출력 글과 측정값 → `render/data.js`(RES·TXT) |
| `tools_win/한글문서변환.bat` | Windows용: 문서를 끌어다 놓으면 1 글로(.md) · 2 HWPX로(HWP만) · 3 쪽 그림(PNG) · 4 가린 사본 중 골라 같은 폴더에 만듦, 같은 이름이면 `(2)` (UTF-8 · CRLF · `chcp 65001`). 안 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (날짜 폴더에서 `bash ../tools/record_terminal.sh demo/demo.sh media/terminal.gif`) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, kordoc은 "코르독", HWP는 "에이치더블유피") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-06-pedalboard 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `docCard`(실제 쪽 그림이 인쇄되듯 드러남·가린 사본이 띠를 따라 덮임) · `textCard`(변환된 글이 한 줄씩) · `fileTag`(HWP·HWPX·MD·PDF 꼬리표) · `counter`(민원 창구 4칸) · `halfStar`(반 개 별). page.html은 쪽 그림을 다 읽은 뒤 시작 |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 4장 (`python3 ../../../tools/motion/render_thumbs.py`, thumb.html은 scenes.js도 읽음) |

순서: `python3 bench.py`(약 40초, npm 설치 포함 · playwright(Node)로 PDF를 만듦) → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, Node.js 22.23.5, kordoc 4.25.51(npm), 한글 글꼴 Noto Sans CJK(작업 공간에 없어 raw.githubusercontent.com의 notofonts/noto-cjk에서 받아 설치), 화면 렌더링은 Playwright(파이썬) + Chromium(`/opt/pw-browsers/chromium`을 `/usr/bin/chromium`으로 연결)
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐(돌릴 때마다 0.3~0.6초 사이에서 바뀜) → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링 (page-voice.html도 쪽 그림을 먼저 읽는 부분을 그대로 둘 것)
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`kordoc-long-voice-bgm.mp4` 등)
