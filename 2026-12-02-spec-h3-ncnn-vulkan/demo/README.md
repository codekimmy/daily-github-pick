# demo — 사양 체크 편 영상·썸네일 만드는 순서

> 이 프로그램(h3-ncnn-vulkan)은 그래픽카드가 필요해 직접 실행하지 않았습니다. 여기 있는 것은 공식 README의 숫자(`render/data.js`의 SPEC)로 **사양 카드·막대·체크리스트 애니메이션**을 그리는 코드뿐이며, 제작자 영상·그림은 쓰지 않았습니다.

| 파일 | 하는 일 |
|---|---|
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장) → 시간 계산(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-11-28-spec-MiniMax-H3-Image 도구를 고쳐 씀) |
| `render/data.js` | 공식 자료 값 SPEC (GitHub README requirements 표·Download·벤치마크·License, GitHub 검색 API, 2026-12-02 확인) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`): 롱폼 14개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `ladder`(영상 크기별 VRAM 사용 계획값 막대가 자라며 MiB → GiB 표시) · `shelfDesk`(책장 = 저장 공간에서 '지금 읽을 쪽'을 책상 = 그래픽카드 메모리로 꺼내 왔다 돌려놓음) · `diskBar`(쌓이는 저장 공간 막대) |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 2장(`spec-card.png`·`license.png`) — `python3 ../../../tools/motion/render_thumbs.py` (thumb.html이 scenes.js를 먼저 읽어 같은 도우미를 씀) |

확인 화면: (render 폴더에서) `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 20.5,89.5,128,…,last` (`work/`는 커밋하지 않음)
영상 제작 단계: `tools/DAILY_TASK.md` 맨 아래 순서 그대로 (음성 도구는 `2026-11-25-jrnl/demo/voice/` 복사)
