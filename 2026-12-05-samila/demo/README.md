# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `bench.py` | samila 1.6으로 ① 명령어 그냥 두 번 ② 씨앗 번호(공식 씨앗·그림 씨앗) 같게 두 번·그림 씨앗만 바꿈 ③ 무작위 공식 20장(공식 씨앗 1~20) 채운 비율 ④ `--function1`(빈 그림) ⑤ `--load-config`(오류) ⑥ `--size`(무시) ⑦ 색 옵션 ⑧ 예제 파일 `수학그림.py`(색·크기·설정 파일·같은 이름) + 예시 공식 씨앗 1~20 채운 비율 ⑨ 같은 이름 덮어쓰기를 재서 → `results.json`, 그림은 `out/`(커밋하지 않음) |
| `mkdata.py` | `results.json` + `out/` 그림 → `render/data.js`(RES, PTS = 예제 파일 공식으로 samila가 계산한 점 16,000개씩, 씨앗 1018·77) · `render/img/*.jpg`(실제 결과 그림을 줄인 것) |
| `tools_win/수학그림.py` | 예제 파일: 씨앗 번호 여러 개 · `--색` 밤하늘·금빛·노을·연필 · `--모양` 원·네모 · `--크기` 정사각·바탕화면·휴대폰 · `--공식 무작위` · `--설정 파일.json`(다시 그리기) → `수학그림_번호_색_모양_크기.png` + `.json`, 같은 이름이면 `(2)` (덮어쓰지 않음). samila 명령어의 `--function1`·`--load-config`·`--size`가 작동하지 않아 파이썬 기능(GenerativeImage)을 직접 부름 |
| `tools_win/수학그림.bat` | Windows용: 두 번 누르면 번호 → 색 → 크기를 묻고 같은 폴더의 .py로 그림 (UTF-8 · CRLF · `chcp 65001`). 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `demo.sh` | 터미널 녹화용 (`PATH=/tmp/sv/bin:$PATH ../../tools/record_terminal.sh demo.sh ../media/terminal.gif`, demo 폴더에서) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장, samila는 "사밀라") → 시간(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-04-unsilence 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `grow`(점 키우기) · `gallery`(결과 그림 격자 + 채운 비율 %) · `art`(그림 카드) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 3장 (`python3 ../../../tools/motion/render_thumbs.py`) |

순서: `python3 -m venv /tmp/sv && /tmp/sv/bin/pip install samila==1.6` → `python3 bench.py` (약 5분) → `/tmp/sv/bin/python mkdata.py` → `python3 build.py` → (demo/render 폴더에서) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 초,초,…,last` (`work/`·`out/`은 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개(시간 측정 기준), 파이썬 3.13.18, samila 1.6(matplotlib 3.11.2 등 12개), 한글 글꼴 Noto Sans CJK(작업 공간에 없어 raw.githubusercontent.com의 notofonts/noto-cjk에서 받아 설치), 화면 렌더링은 Playwright + Chrome
주의: bench.py를 다시 돌리면 시간 숫자가 조금 달라짐 → script.py 대본 속 읽는 숫자도 results.json에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사 → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`samila-long-voice-bgm.mp4` 등)
