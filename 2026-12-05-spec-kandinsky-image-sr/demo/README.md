# demo — 사양 체크 편 영상·썸네일 만드는 순서

> 이 모델(Kandinsky-ImageSR-2.0)은 그래픽카드가 필요해 직접 실행하지 않았습니다. 여기 있는 것은 공식 자료의 숫자(`render/data.js`의 SPEC)로 **사양 카드·막대·조각 그리기 애니메이션**을 그리는 코드뿐이며, 제작자 영상·그림은 쓰지 않았습니다. 화면의 풍경 사진은 도형으로 직접 그린 예시입니다.

| 파일 | 하는 일 |
|---|---|
| `script.py` · `build.py` | 롱폼·숏폼 대본(화면 자막 + 읽는 문장) → 시간 계산(6.3글자/초, 최소 3초, 쉼 1.1·1.4초) → `render/timing.js`, `narration-*.txt` 4개 (2026-12-02-spec-h3-ncnn-vulkan 도구를 고쳐 씀) |
| `render/data.js` | 공식 자료 값 SPEC (HF 모델 카드 · GitHub README · docs/optimizations.md · comfyui/README.md · W4A8 ConvRot 모델 카드, 2026-12-05 확인) |
| `render/page.html` · `render/scenes.js` | 모션 스타일 키트(`tools/motion`): 롱폼 16개 장 + 숏폼 5장면 모두 직접 만든 장면, 엔딩 뺀 모든 장에 냥봇. 이 편에서 새로 만든 연출: `photo`·`photoCard`(도형 풍경 사진, blur로 흐림 → 선명) · `tile` 장(1024픽셀 조각이 하나씩 선명해지고 이음매를 섞음) · `dial`(창의성 0~8) · `bars`(가로 막대 표, 단위 GiB·초) · `taskMgr` · `checkList` |
| `render/thumb.html` · `render/thumbs.js` | 썸네일 2장 + 블로그 그림 1장(`spec-card.png`) — `python3 ../../../tools/motion/render_thumbs.py` (thumb.html이 scenes.js를 먼저 읽어 같은 도우미를 씀) |

확인 화면: (render 폴더에서) `python3 ../../../tools/motion/render_motion.py long ../work/chk --only 14.7,58.1,86.5,109.3,140.7,171.4,last` (`work/`는 커밋하지 않음)
영상 제작 단계: `tools/DAILY_TASK.md` 맨 아래 순서 그대로 (음성 도구는 `2026-11-25-jrnl/demo/voice/` 복사)
