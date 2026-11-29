<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → deface 썸네일: 공개 사진으로 만든 가상 단체 사진 원본 카드에서 화살표로 이어진, 얼굴 6개가 흐려진 결과 카드와 0.7초 도장, '사진 속 얼굴만 자동으로 흐림' 글자
terminal.gif → deface 터미널 시연: 버전 1.5.0 확인 → 가상 단체 사진을 넣자 가상단체사진_anonymized.jpg가 생김 → 모자이크 옵션 → 위치 정보가 든 사진의 GPS가 기본 결과에서는 없음, -m 결과에서는 있음으로 바뀌는 명령 창 화면
faces.png → deface 단체 사진 결과 그림: 공개 사진으로 만든 가상 단체 사진 원본과, 사람 얼굴 6개만 흐려지고 고양이 얼굴은 그대로인 결과를 나란히 놓은 그림, 걸린 시간 0.7초
conditions.png → deface 얼굴 조건 12가지 결과 그림: 기본·작은 얼굴·밝기 5%·흑백·흐림·거꾸로·마스크·선글라스 등 12칸 중 9칸은 얼굴이 흐려지고, 얼굴 폭 7px·많이 흐림·눈 아래 가림 3칸은 그대로 남은 실제 결과
options.png → deface 가리는 방식 그림: 같은 가상 단체 사진을 모자이크, 검은 상자, 웃는 얼굴 그림으로 가린 결과와 문턱값 0.02로 낮춰 고양이·헬멧까지 62곳이 흐려진 결과 4장
-->
# deface란? 사진·영상 속 얼굴만 자동으로 흐려 주는 무료 얼굴 모자이크 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 사진이나 영상을 넣으면 얼굴을 찾아 그 자리만 흐림·모자이크·검은 상자로 가려 새 파일로 저장해 주는 무료 파이썬 프로그램입니다.
> ⭐ 1,647 (2026-11-30 확인) · 무료 오픈소스 · MIT 라이선스

> **일반인 쓸모 ★★★½☆ (3.5)** — 공개 사진으로 만든 가상 단체 사진을 넣자 사람 얼굴 6개가 모두 흐려진 사진이 0.7초 만에 나왔고, 고양이 얼굴은 그대로 남았습니다. 파이썬 하나만 설치하면 되고 사진 속 위치 정보도 기본으로 지워 줍니다. 다만 명령어 도구이고 설치 크기가 약 700MB이며, 아주 작거나 많이 가린 얼굴은 놓쳐 결과를 눈으로 다시 확인해야 하므로 별 세 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. 아이 사진을 **단톡방·SNS에 올리기 전** 다른 사람 얼굴을 흐리게 한다
> 2. 거리·행사 **영상 속 지나가는 사람 얼굴**을 가린다
> 3. 사진 여러 장을 **폴더째 한꺼번에** 가리고, **위치 정보(GPS)도 함께 지운다**

[이미지: thumbnail.jpg | 대체 텍스트: deface 썸네일: 공개 사진으로 만든 가상 단체 사진 원본 카드에서 화살표로 이어진, 얼굴 6개가 흐려진 결과 카드와 0.7초 도장, '사진 속 얼굴만 자동으로 흐림' 글자]

## 목차
1. deface란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. deface란 무엇입니까?
deface(디페이스)는 사진·영상 속 얼굴만 찾아 자동으로 가려 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. 2020년에 GitHub 저장소가 만들어졌고(GitHub 계정 이름은 독일 하이델베르크 대학교의 ORB-HD 그룹), GitHub 별은 1,647개입니다. 최신 버전은 2023-10-15에 PyPI에 올라온 1.5.0입니다.

얼굴을 찾는 모델 파일(centerface.onnx)이 설치 파일 안에 들어 있어 따로 받을 파일이 없고, 영상을 다루는 ffmpeg도 함께 설치되는 프로그램(imageio-ffmpeg) 안에 들어 있습니다. 명령은 `deface 사진.jpg` 한 줄이고, 결과는 `사진_anonymized.jpg`라는 새 파일로 생깁니다. 원본은 바뀌지 않습니다.

## 2. 비유로 쉽게 이해하기
deface는 **얼굴에만 붙는 흐림 스티커**입니다.

- **얼굴 찾기 + 확신 점수**: 사진에서 얼굴처럼 보이는 곳을 찾고, 얼굴이라는 확신을 0~1 점수로 매깁니다
- **기준을 넘은 곳에만 스티커**: 점수가 문턱값(기본 0.2)을 넘은 곳에만 타원 모양 흐림 스티커를 붙입니다. 기준을 너무 낮추면 엉뚱한 곳에도 붙습니다
- **스티커 종류**: 흐림(기본)·모자이크·검은 상자·내가 고른 그림
- **스티커를 못 붙이는 얼굴**: 너무 작거나 많이 흐리거나 눈 아래를 다 가린 얼굴은 찾지 못해 그대로 남습니다

## 3. 실제 화면으로 보기
아래는 2026-11-30에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 deface 1.5.0을 자동 실행한 결과입니다. 사진은 모두 **scikit-image에 들어 있는 저작권 없는 공개 사진 3장**(NASA 우주비행사 사진 = 퍼블릭 도메인, 사진사·고양이 사진 = CC0)을 코드로 붙이고 바꿔 만든 **가상 자료**입니다. 가상 단체 사진은 폴라로이드 7장(사람 6명 + 고양이 1마리)을 탁자에 흩어 놓은 모양입니다.

[이미지: terminal.gif | 대체 텍스트: deface 터미널 시연: 버전 1.5.0 확인 → 가상 단체 사진을 넣자 가상단체사진_anonymized.jpg가 생김 → 모자이크 옵션 → 위치 정보가 든 사진의 GPS가 기본 결과에서는 없음, -m 결과에서는 있음으로 바뀌는 명령 창 화면]

**① 단체 사진** — `deface 가상단체사진.jpg`(1920×1080)를 넣자 **0.7초** 만에 `가상단체사진_anonymized.jpg`가 생겼습니다. 사람 얼굴 6개는 모두 흐려졌고(점수 0.79~0.92), 고양이 얼굴은 그대로 남았습니다.

[이미지: faces.png | 대체 텍스트: deface 단체 사진 결과 그림: 공개 사진으로 만든 가상 단체 사진 원본과, 사람 얼굴 6개만 흐려지고 고양이 얼굴은 그대로인 결과를 나란히 놓은 그림, 걸린 시간 0.7초]

**② 가리는 방식** — `--replacewith mosaic`은 모자이크, `--replacewith solid --boxes`는 검은 네모 상자, `--replacewith img --replaceimg 그림.png`는 내가 고른 그림으로 얼굴을 덮었습니다. 어느 방식이든 약 0.6초였습니다.

**③ 어떤 얼굴까지 찾나** — 공개 사진 한 장의 얼굴을 12가지로 바꿔 넣자 **9가지에서 얼굴을 찾았습니다.** 밝기 5%로 아주 어둡게, 흑백, 거꾸로 180도, 마스크, 선글라스+마스크까지 찾았습니다. 반대로 **얼굴 폭 약 7px의 아주 작은 얼굴, 많이 흐린 얼굴, 눈 아래를 전부 가린 얼굴은 놓쳐** 그대로 남았습니다. 고양이 사진과 직접 그린 웃는 얼굴 그림은 얼굴로 보지 않았습니다.

[이미지: conditions.png | 대체 텍스트: deface 얼굴 조건 12가지 결과 그림: 기본·작은 얼굴·밝기 5%·흑백·흐림·거꾸로·마스크·선글라스 등 12칸 중 9칸은 얼굴이 흐려지고, 얼굴 폭 7px·많이 흐림·눈 아래 가림 3칸은 그대로 남은 실제 결과]

**④ 문턱값** — 같은 단체 사진에서 문턱값(`-t`) 0.2·0.5·0.7은 6곳, 0.9는 3곳만 가렸습니다. 0.02로 낮추자 62곳을 얼굴로 보고 고양이·헬멧·손 근처까지 흐려졌습니다.

[이미지: options.png | 대체 텍스트: deface 가리는 방식 그림: 같은 가상 단체 사진을 모자이크, 검은 상자, 웃는 얼굴 그림으로 가린 결과와 문턱값 0.02로 낮춰 고양이·헬멧까지 62곳이 흐려진 결과 4장]

**⑤ 영상·큰 사진** — 가상 영상 12초(1280×720, 소리 있음)는 **35.9초** 걸렸고, **기본 결과에는 소리가 빠졌습니다.** `-k`를 넣자 소리가 남았고(39.1초), `--scale 640x360`(얼굴 찾는 그림만 줄이기)을 넣자 13.8초로 줄었습니다. 4000×2250 큰 사진은 1.8초, `--scale 1280x720`으로 0.5초였고 가린 얼굴 수(6개)는 같았습니다.

**⑥ 위치 정보·폴더째** — 가상 GPS 좌표가 든 사진을 넣자 **결과 사진에서는 GPS를 포함한 사진 정보(EXIF)가 모두 지워졌습니다.** `-m`을 넣으면 GPS까지 그대로 남았습니다. 사진 3장이 든 폴더를 통째로 넣자 0.8초 만에 처리됐는데, **같은 폴더에 한 번 더 실행하자 결과 사진까지 다시 처리해 `_anonymized_anonymized.jpg`가 3개 더 생겼습니다.**

> **읽는 법** — 시간은 명령을 입력하고 결과 파일이 다 만들어질 때까지 걸린 전체 시간(프로그램을 켜는 시간 포함, 한 번 실행)입니다. 점수는 deface가 매긴 '얼굴이라는 확신'(0~1)이고 문턱값보다 높은 곳만 가립니다. 내 PC에서는 크게 다를 수 있습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해 본 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">걸린 시간</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 단체 사진 1920×1080 · 옵션 없이</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사람 얼굴 6/6 흐림 · 고양이 그대로</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.7초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모자이크 · 검은 상자 · 그림으로 덮기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모두 성공</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.58~0.60초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">얼굴 조건 12가지</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">9가지 찾음 · 3가지 놓침(7px·많이 흐림·눈 아래 가림)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">문턱값 0.9 / 0.2 / 0.02</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">3곳 / 6곳 / 62곳</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 영상 12초 · 기본 / <code>-k</code> / <code>--scale 640x360</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">소리 빠짐 / 소리 유지 / 소리 빠짐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">35.9초 / 39.1초 / 13.8초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">4000×2250 사진 · 기본 / <code>--scale 1280x720</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">얼굴 6개 / 6개</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">1.8초 / 0.5초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">GPS 든 사진 · 기본 / <code>-m</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">GPS 지워짐 / GPS 남음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진 3장 폴더</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">3장 모두 처리</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.8초</td></tr>
</tbody>
</table>

**아쉬운 점** — 아주 작거나 많이 흐리거나 많이 가린 얼굴은 놓칩니다. 화면 없는 명령어 도구이고, 설치하면 함께 설치되는 프로그램 12개를 합쳐 약 697MB(시연 리눅스)입니다. 같은 이름 결과는 묻지 않고 덮어썼고, 영상 소리는 기본으로 빠졌습니다. 없는 파일을 넣는 등 오류가 나도 프로그램은 '성공'으로 끝나서, 결과 파일이 생겼는지 직접 확인해야 했습니다.

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 deface 공식 README(Windows 지원 명시)·도움말(`deface -h`)·deface 코드·PyPI 설치 파일 목록(deface는 모든 운영체제용 `py3-none-any`, 함께 설치되는 opencv-python·scikit-image·scipy·numpy는 Windows용 `win_amd64`, imageio-ffmpeg는 ffmpeg가 들어 있는 Windows용 설치 파일이 올라와 있음)·winget 목록(`Python.Python.3.13`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.** 각 단계의 '성공 화면'과 다르게 나오면 아래 '자주 나는 오류'를 보시기 바랍니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3 (시연은 3.13) + deface 1.5.0</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (ffmpeg는 함께 설치되는 imageio-ffmpeg 안에 들어 있음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">opencv-python · scikit-image · scipy · numpy · imageio · imageio-ffmpeg · pillow 등 12개 (시연 리눅스에서 합쳐 약 697MB · Windows 크기는 확인 못 함)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면 없는 명령어 도구 (명령 프롬프트에서 사용) · GitHub 저장소의 <code>얼굴가림.bat</code>에 사진·영상을 끌어다 놓아 쓸 수도 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요 (얼굴 찾는 모델이 설치 파일 안에 있음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그래픽카드</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요 없음 (시연도 CPU로 실행)</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
1. 명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
- winget이 없다는 말이 나오면: https://www.python.org/downloads/ 에서 설치 파일을 받아 첫 화면 아래 **`Add python.exe to PATH`에 체크**한 뒤 **Install Now**를 누릅니다

### 2. deface 설치
**파이썬 설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 파이썬 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: deface 설치 (함께 설치되는 프로그램이 커서 몇 분 걸릴 수 있음) → 마지막 줄에 "Successfully installed … deface-1.5.0 …"이 나오면 성공
py -m pip install deface

:: 설치 확인 → "1.5.0"이 나오면 성공 (deface를 점으로 두 번 적음)
py -m deface.deface --version
```
- `py -m deface`(한 번만 적기)는 `No module named deface.__main__` 오류가 납니다(시연). **`py -m deface.deface`**로 실행합니다

### 3. 내 사진·영상으로 해 보기
1. 사진·영상이 있는 폴더를 탐색기로 엽니다
2. 탐색기 **주소창에 `cmd` 입력 → Enter** → 그 폴더에서 명령 창이 열립니다
3. 아래 명령을 붙여넣습니다. **결과는 같은 폴더에 `원래이름_anonymized.확장자`로**(`-o`를 적으면 그 이름으로) 생기고, 원본은 바뀌지 않습니다
```cmd
:: ① 사진 한 장: 얼굴만 흐리게 → 사진_anonymized.jpg
py -m deface.deface 사진.jpg

:: ② 모자이크로 → 모자이크.jpg
py -m deface.deface 사진.jpg --replacewith mosaic -o 모자이크.jpg

:: ③ 검은 네모 상자로 → 상자.jpg
py -m deface.deface 사진.jpg --replacewith solid --boxes -o 상자.jpg

:: ④ 영상: 소리까지 남기려면 -k → 영상_anonymized.mp4
py -m deface.deface 영상.mp4 -k

:: ⑤ 영상이 오래 걸리면 얼굴 찾는 그림 크기를 줄임 (16:9 영상)
py -m deface.deface 영상.mp4 -k --scale 640x360

:: ⑥ 놓친 얼굴이 있으면 문턱값을 조금 낮추고 점수를 보며 확인 (기본 0.2)
py -m deface.deface 사진.jpg -t 0.1 --draw-scores -o 점수확인.jpg

:: ⑦ 폴더 안 사진·영상 전부 (결과는 같은 폴더에 생김)
py -m deface.deface 사진폴더

:: ⑧ 파일 이름에 띄어쓰기가 있으면 큰따옴표
py -m deface.deface "가족 사진.jpg" -o "가족 사진 흐림.jpg"

:: ⑨ 결과 폴더 열기
explorer .
```
- **결과를 꼭 눈으로 확인하시기 바랍니다.** 아주 작거나 많이 흐리거나 많이 가린 얼굴은 그대로 남았습니다(시연)
- **같은 이름 결과가 있으면 묻지 않고 덮어씁니다**(시연). 결과 이름을 새로 적으시기 바랍니다
- 폴더째 넣은 뒤 **같은 폴더에 다시 실행하면 결과 사진까지 또 처리**합니다(시연). 결과 파일은 다른 폴더로 옮겨 두시기 바랍니다
- 영상은 `-k`를 넣지 않으면 **소리가 빠집니다**(시연)
- 사진 속 위치 정보(GPS 등)는 결과에서 **기본으로 지워집니다**. 남기고 싶을 때만 `-m`을 넣습니다
- 아이폰 HEIC 사진은 시연하지 않았습니다. 안 되면 JPG로 바꿔 넣으시기 바랍니다

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
- GitHub 저장소의 `demo/tools_win/얼굴가림.bat`을 받아 바탕화면 등에 두고, **그 파일 위에 사진·영상 파일을 끌어다 놓으면**(여러 개 가능) `1 = 흐림, 2 = 모자이크, 3 = 검은 상자`를 묻습니다
  - 번호를 넣고 Enter → 원본 옆에 `이름_얼굴가림.확장자`가 생기고, 다 끝나면 그 파일이 있는 폴더가 열립니다 (같은 이름이 있으면 덮어쓸지 먼저 물음, 영상은 소리도 남김)
- 파이썬이나 deface가 없으면 무엇을 설치할지 안내하고 멈춥니다. `py -m deface.deface`로 실행합니다
- `.bat` 안의 명령은 리눅스에서 같은 옵션으로 확인했고, `.bat` 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code> (Windows 안내 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬이 설치 안 됨, 또는 예전 명령 창을 그대로 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 닫고 새로 열기 → 그래도 안 되면 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'deface'은(는) 내부 또는 외부 명령 … 아닙니다</code> (Windows 안내 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pip가 만든 실행 파일 폴더(Scripts)가 PATH에 없음[추정]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>deface</code> 대신 <code>py -m deface.deface</code>로 실행</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>No module named deface.__main__; 'deface' is a package and cannot be directly executed</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m deface</code>로 실행함</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m deface.deface</code>처럼 deface를 두 번 적기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>File 없는사진.jpg not found. Skipping...</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파일 이름이 틀렸거나 다른 폴더에서 명령 창을 엶</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>dir</code>로 이름 확인, 탐색기 주소창 <code>cmd</code>로 그 폴더에서 열기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>File 내 not found. Skipping...</code> (시연 문구, <code>내 사진.jpg</code>를 따옴표 없이 적었을 때)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">띄어쓰기 있는 파일 이름을 따옴표 없이 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>"내 사진.jpg"</code>처럼 큰따옴표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>File 메모.txt has an unknown type text/plain. Skipping...</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진·영상이 아닌 파일을 넣음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">jpg·png·mp4 같은 사진·영상만 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Could not find video device &lt;video0&gt;. Please set a valid input.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>deface cam</code>을 썼는데 카메라가 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카메라를 연결하거나 사진·영상 파일을 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과 영상에 소리가 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">기본으로 소리를 빼고 저장함(시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-k</code> 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">얼굴 몇 개가 그대로 남음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">얼굴이 아주 작거나 흐리거나 많이 가려져 점수가 0.2보다 낮음(시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-t 0.1 --draw-scores</code>로 점수를 보며 낮추기, 너무 낮추면(0.02) 엉뚱한 곳도 가려짐</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>_anonymized_anonymized</code> 파일이 생김</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과가 있는 폴더에 다시 실행함(시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과 파일을 다른 폴더로 옮긴 뒤 실행</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원래 있던 결과 파일이 바뀜</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 이름이 있어도 묻지 않고 덮어씀(시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-o</code>로 새 이름 적기, 또는 묻고 진행하는 <code>얼굴가림.bat</code> 쓰기</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: deface 지우기 (함께 설치된 opencv-python 등은 다른 프로그램이 쓸 수 있어 남김)
py -m pip uninstall deface

:: 함께 설치된 큰 프로그램까지 지우기 (다른 프로그램이 안 쓸 때만)
py -m pip uninstall opencv-python scikit-image scipy imageio-ffmpeg

:: 파이썬까지 지우기 (winget 으로 설치했을 때)
winget uninstall Python.Python.3.13
```
- 설치 파일로 파이썬을 설치했다면 `설정` → `앱` → `설치된 앱`에서 Python을 찾아 제거합니다. 만든 결과 파일은 지워지지 않습니다

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">옵션</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>사진·영상·폴더</code> · <code>-o 결과</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">넣을 파일(여러 개·폴더 가능) · 결과 이름 (빼면 <code>원래이름_anonymized</code>)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-t 숫자</code> · <code>--draw-scores</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">문턱값(기본 0.2, 낮추면 더 많이 가림) · 얼굴 점수를 결과에 표시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--replacewith blur·mosaic·solid·img</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가리는 방식 (기본 blur 흐림)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--boxes</code> · <code>--mask-scale 1.3</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">타원 대신 네모 · 가리는 크기(기본 얼굴 상자의 1.3배)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--mosaicsize 20</code> · <code>--replaceimg 그림.png</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모자이크 칸 크기(픽셀) · <code>img</code> 방식에서 덮을 그림</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-k</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">영상 소리 유지 (기본은 소리를 뺌)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--scale 640x360</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">얼굴을 찾을 때만 그림을 줄여 빠르게 (결과 크기는 그대로)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-m</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진 정보(EXIF, GPS 포함) 유지 (기본은 지움)</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **아이 사진을 단톡방·SNS에 올리기 전** → 다른 아이들 얼굴 흐리게 (`py -m deface.deface 사진.jpg`)
- **거리·행사 영상** → 지나가는 사람 얼굴 가리기 (`-k`로 소리 유지)
- **사진 여러 장 한꺼번에** → 폴더째 넣기, 위치 정보도 함께 지워짐

## 6. 자주 묻는 질문
**Q. 무료입니까?**
**A.** 무료입니다. MIT 라이선스라 상업적으로도 쓸 수 있습니다.

**Q. 얼굴을 모두 찾아 줍니까?**
**A.** 아닙니다. 시연에서 얼굴 조건 12가지 중 9가지만 찾았고, 얼굴 폭 약 7px의 아주 작은 얼굴, 많이 흐린 얼굴, 눈 아래를 전부 가린 얼굴은 놓쳤습니다. 올리기 전에 결과를 눈으로 꼭 확인하시기 바랍니다.

**Q. 내 사진이 인터넷으로 나갑니까?**
**A.** 얼굴 찾는 모델이 설치 파일 안에 들어 있어, 설치 뒤에는 내 PC 안에서 처리합니다. 인터넷은 설치할 때만 필요합니다.

**Q. 영상 소리가 없어졌습니다.**
**A.** 기본으로 소리를 빼고 저장합니다(시연). `-k`를 넣으면 원래 소리가 남았습니다.

**Q. 그래픽카드가 있어야 합니까?**
**A.** 아닙니다. 시연은 그래픽카드 없이 CPU로 실행했고, 사진 한 장은 1초 안쪽이었습니다. 영상은 12초에 35.9초가 걸려 긴 영상은 오래 걸립니다.

**Q. 화면이 있는 프로그램입니까?**
**A.** 명령 창에서 쓰는 도구입니다. 사진·영상을 끌어다 놓는 `.bat` 파일을 함께 올려 두었습니다.

## 마무리
deface는 얼굴에만 흐림 스티커를 붙여 주는 무료 프로그램입니다. 시연에서 가상 단체 사진의 얼굴 6개가 0.7초 만에 흐려졌고, 사진 속 위치 정보도 기본으로 지워졌습니다. 다만 아주 작거나 많이 가린 얼굴은 놓치므로 결과를 눈으로 확인해야 하고, 영상은 `-k`를 넣어야 소리가 남는다는 점을 기억하시기 바랍니다. 명령어와 시연 코드는 GitHub 저장소 https://github.com/codekimmy/daily-github-pick/tree/main/2026-11-30-deface 에 있습니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-11-30에 클라우드 작업 공간(리눅스)에서 저작권 없는 공개 사진으로 만든 가상 사진·가상 영상으로 자동 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·CPU·파이썬 버전 등)과 사진에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 deface 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- deface는 얼굴을 모두 찾아 준다고 보장하지 않습니다. 결과를 눈으로 확인한 뒤 올리시고, 다른 사람이 나온 사진·영상은 가능하면 당사자의 허락을 받아 쓰시기 바랍니다. 얼굴을 가려도 옷·이름표·배경·목소리로 사람을 알아볼 수 있습니다.

---
**태그**: deface, 디페이스, 얼굴모자이크, 얼굴블러, 사진모자이크, 개인정보보호, 단톡방사진, 위치정보삭제, 파이썬프로그램, 무료프로그램, 오픈소스, 깃허브추천
