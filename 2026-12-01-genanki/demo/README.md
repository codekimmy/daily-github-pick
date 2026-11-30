# demo — 시연 재료와 만드는 순서

| 파일 | 하는 일 |
|---|---|
| `mksample.py` → `sample/` | 시연용 가상 자료를 코드로 만듦: 영어단어장.csv(가상 단어 40개, UTF-8) · 영어단어장_엑셀저장.csv(같은 내용, CP949) · 한국사빈칸.txt(가릴 낱말을 `{{c1::…}}`로 표시한 문장 10개) · 과일그림/*.png(직접 그린 도형 5장) · ding.wav(0.4초 합성 소리) |
| `tools_win/단어장만들기.py` | 예제 파일: CSV(앞면,뒷면[,예문]) → `CSV이름.apkg` (genanki 0.13.1). UTF-8 → CP949 순서로 읽음, 두 방향 카드(`--한쪽만`이면 앞→뒤만), 단어장·카드 틀 번호는 이름으로 고정, **카드 번호(GUID) = 앞면 글자**, 뒷면이 빈 줄은 건너뜀 |
| `tools_win/단어장만들기.bat` | Windows용: CSV를 끌어다 놓으면(여러 개) 1 = 두 방향 / 2 = 앞→뒤만 → CSV 옆에 .apkg (있으면 덮어쓸지 물음). 같은 폴더의 단어장만들기.py를 씀. 안의 명령은 리눅스에서 확인, .bat 자체는 Windows 실행 확인 전 |
| `bench.py` | ① 단어장 40개 ② 엑셀 CP949 ③ 빈칸 카드 ④ 그림·소리 ⑤ 고쳐서 다시 넣기(기본 번호 vs 앞면 번호) ⑥ 단어 1만 개 ⑦ 칸 개수 오류 → `results.json`. 만든 .apkg는 **Anki 공식 파이썬 라이브러리(PyPI `anki` 26.09.4)로 빈 모음집에 불러와** 노트·카드 수와 카드 글자를 확인 (`results-raw.json`에 카드 HTML, 커밋하지 않음). 설치 시간·크기(`install`)와 1초 안 다시 만들기(`update_same_second`)는 따로 재서 더함 |
| `mkdata.py` | results.json + results-raw.json + 가상 자료 → `render/data.js` (RES · CARD = Anki 라이브러리가 그린 카드 글자 · WORDS · CLOZE) + 과일 그림을 `render/img/`로 복사 |
| `demo.sh` | 터미널 녹화용 (`tools/record_terminal.sh demo/demo.sh media/terminal.gif`, 날짜 폴더에서, genanki·anki·pyte·pillow가 든 가상환경 bin 을 PATH 앞에) |
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장) → 말하는 시간(6.3글자/초, 최소 3초) + 쉼(1.1초 · 장 사이 1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-11-30-deface 도구를 고쳐 씀) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`, GUIDE 5-4): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `sheet`(CSV 표 줄이 차오름) · `flash`(앞면 → 뒷면으로 뒤집히는 암기 카드) · `stack`(카드가 쌓이며 장 수 카운트) · `apkg`(카드 파일 카드) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 3장 (`python3 ../../../tools/motion/render_thumbs.py`). thumb.html이 scenes.js를 먼저 읽어 같은 도우미를 씀 |

순서: (가상환경에 `pip install genanki anki`) `python3 mksample.py` → `python3 bench.py` → `python3 mkdata.py` → `python3 build.py` → (demo/render 폴더에서, 시스템 파이썬 + playwright) `python3 ../../../tools/motion/render_thumbs.py` → 확인 화면 `python3 ../../../tools/motion/render_motion.py long ../work/chk --only …` (`work/`는 커밋하지 않음)
환경: 리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13.18, genanki 0.13.1(cached-property · chevron · frozendict · PyYAML), anki 26.09.4(확인용), asciinema + cast2gif.py, 한글 글꼴 Noto Sans CJK(작업 공간에 없어 raw.githubusercontent.com의 notofonts/noto-cjk OTC 파일을 받아 설치)
주의: bench.py 를 다시 돌리면 시간 숫자가 조금 달라짐(0.017초 → 0.02초로 반올림해 씀) → script.py 대본 속 읽는 숫자도 results.json 에 맞춰 고칠 것

## 영상 제작 단계 (운영자 대사 점검·녹음 뒤, `tools/DAILY_TASK.md` 맨 아래)
1. 고친 대사를 `script.py`에 반영 → `python3 build.py`
2. 음성 도구는 `2026-11-25-jrnl/demo/voice/`를 `voice/`로 복사(`split.py`, `place.py`, `calm_bgm.py`, `add_bgm.py`) → `voice/split.py 음성.mp3 long` → `python3 build.py voice` → `render/page-voice.html`(page.html 사본, timing-voice.js 읽기)로 렌더링
3. 렌더 결과는 `work/`, 완성 mp4는 커밋하지 않고 운영자에게 바로 전달 (`genanki-long-voice-bgm.mp4` 등)
