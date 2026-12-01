<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → seam-carving 썸네일: 빨간 솔기 213줄이 표시된 로켓 발사대 사진에서 화살표로 이어진 정사각형 427×427 결과 사진, 1.12초 도장, '사진 비율만 쏙 바꾸기' 글자
compare.png → seam-carving 세 가지 방법 비교 그림: 로켓 사진 640×427을 정사각형으로 만든 결과, 가운데 자르기는 양쪽 106px씩 잘림, 눌러 줄이기는 로켓 굵기 13→9px, 솔기 빼기는 로켓 13px 그대로 1.12초
seams.png → seam-carving 솔기가 빠지는 과정 그림: 로켓 사진의 중요도 지도(철탑·로켓이 밝음) → 빈 하늘을 지나는 빨간 솔기 213줄 → 427×427 정사각형 결과
keep.png → seam-carving 지킬 곳 그림: 커피잔 사진에 초록 타원(사진의 44.3%)을 지킬 곳으로 표시한 원본, 그냥 솔기를 뺀 결과(잔·접시 테두리 찌그러짐), 지킬 곳을 정한 결과(잔 모양 그대로, 0.98초)
remove.png → seam-carving 지우기 그림: 로켓 발사대 사진의 왼쪽 피뢰탑에 빨간 네모를 표시한 원본과, 피뢰탑이 사라지고 원래 크기 640×427로 다시 채운 결과(0.72초)
terminal.gif → seam-carving 터미널 시연: seam-carving 1.1.0 확인 → 로켓 사진 640x427을 정사각형으로(솔기 213줄, 1.15초) → 가로 760으로 늘리기 → 왼쪽 피뢰탑 지우기 → 커피잔을 지킬 곳과 함께 정사각형으로 → 결과 파일 4개 목록으로 이어지는 명령 창 화면
-->
# seam-carving이란? 사진 속 주인공은 그대로 두고 비율만 바꾸는 무료 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 사진에서 빈 하늘처럼 티가 덜 나는 줄(솔기)만 한 줄씩 빼거나 끼워 넣어, 주인공 모양은 그대로 둔 채 사진 비율을 바꿔 주는 무료 파이썬 도구입니다.
> ⭐ 120 (2026-12-02 확인) · 무료 오픈소스 · MIT 라이선스

> **일반인 쓸모 ★★★☆☆ (3)** — 로켓 발사대 사진(640×427)을 넣자 로켓 굵기는 그대로인 정사각형 사진이 1.12초 만에 나왔고, 늘리기·물건 지우기도 됩니다. 다만 seam-carving 자체는 명령어도 화면도 없어 파이썬 예제 파일이 있어야 하고, 주인공이 큰 사진은 '지킬 곳'을 직접 정해야 하므로 별 세 개입니다.
> **이걸로 할 수 있는 것**
> 1. 옆으로 긴 **풍경 사진을 인스타그램 정사각형·4:5**로 바꾼다
> 2. 사진을 **발표 자료 16:9 배경**처럼 더 넓게 늘린다
> 3. 사진 한쪽의 **작은 전봇대·표지판을 지운다**

[이미지: thumbnail.jpg | 대체 텍스트: seam-carving 썸네일: 빨간 솔기 213줄이 표시된 로켓 발사대 사진에서 화살표로 이어진 정사각형 427×427 결과 사진, 1.12초 도장, '사진 비율만 쏙 바꾸기' 글자]

## 목차
1. seam-carving이란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. seam-carving이란 무엇입니까?
seam-carving(심 카빙)은 2007년에 발표된 '심 카빙' 방법으로 사진 비율을 바꿔 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. li-plus가 2020년에 GitHub 저장소를 만들었고, GitHub 별은 120개입니다. 최신 버전은 2022-11-12에 PyPI에 올라온 1.1.0입니다.

사진을 정사각형으로 바꾸는 흔한 방법은 가운데만 자르기(양쪽이 잘림)와 눌러 줄이기(모두 홀쭉해짐)입니다. seam-carving은 세 번째 방법으로, **사진에서 덜 중요한 줄만 골라 뺍니다.** seam-carving은 다른 파이썬 코드가 불러 쓰는 도구라서 명령어도 화면도 없습니다. 그래서 사진을 넣으면 결과 사진을 저장하는 **예제 파일(사진비율바꾸기.py)과 끌어다 놓는 .bat 파일**을 이 채널 GitHub 저장소에 함께 올려 두었습니다.

## 2. 비유로 쉽게 이해하기
seam-carving은 **사진 수선집**입니다.

- **옷 품 줄이기**: 수선집은 옷 품을 줄일 때 가슴 로고를 자르지 않고, 무늬 없는 옆구리를 솔기 따라 덜어냅니다. seam-carving도 로켓·잔 같은 '로고'는 두고, 빈 하늘·탁자 같은 '무늬 없는 곳'만 덜어냅니다
- **무늬 찾기**: 먼저 사진에서 무늬와 경계가 많은 곳을 찾습니다. 철탑·로켓은 무늬가 많고 빈 하늘은 적습니다
- **솔기 따라 한 줄씩**: 위에서 아래까지 이어지면서 무늬 없는 곳만 지나는 구불구불한 한 점 폭의 줄(솔기)을 찾아 빼고, 원하는 폭이 될 때까지 되풀이합니다
- **품 늘리기·얼룩 빼기**: 같은 솔기를 끼워 넣으면 사진이 넓어지고, 지울 물건 위를 지나는 솔기만 빼면 그 물건이 사라집니다
- **수선이 어려운 옷**: 무늬 없는 곳이 적은 사진은 어디를 덜어내도 주인공이 찌그러집니다. 이때는 '지킬 곳'을 표시해 줍니다

## 3. 실제 화면으로 보기
아래는 2026-12-02에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 seam-carving 1.1.0을 자동 실행한 결과입니다. 사진은 scikit-image(파이썬 그림 처리 도구)에 들어 있는 예제 사진으로, 로켓 발사대는 퍼블릭 도메인(SpaceX 촬영), 커피잔은 CC0(Rachel Michetti 촬영)입니다.

> **읽는 법** — 시간은 파이썬 안에서 사진을 넣고 결과가 나올 때까지 걸린 시간(파이썬을 켜는 시간·파일 저장 제외)입니다. px(픽셀)은 사진을 이루는 점 하나이고, '로켓 굵기'는 사진의 같은 가로줄에서 로켓 몸통의 밝은 점이 이어진 개수로 잰 값입니다. 내 PC에서는 시간이 다를 수 있습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">시연</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">17.9초 · 함께 설치되는 프로그램 5개(numpy·scipy·numba·llvmlite·pillow) · 약 371MB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">① 정사각형 640×427 → 427×427</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">솔기 213줄 뺌 · <b>1.12초</b> · 로켓 굵기 13px 그대로, 철탑 4개 모두 남음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">① 비교: 가운데 자르기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">양쪽 106px씩 잘려 바깥 철탑이 잘림</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">① 비교: 눌러 줄이기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">로켓 굵기 13 → 9px (홀쭉해짐)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">② 늘리기 640 → 760</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">솔기 120줄 끼워 넣음 · 0.7초 · 로켓 13px 그대로 (잡아 늘리기는 15px)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">③ 피뢰탑 지우기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">지울 곳 네모 → 584×427 · 0.35초 / 원래 크기로 다시 채우기 0.72초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">④ 커피잔 600×400 → 400×400</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그냥 빼면 잔·접시 테두리 찌그러짐 → 지킬 곳(사진의 44.3%)을 정하자 잔 모양 그대로 · 0.98초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑤ 9:16 (640 → 240)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가로의 62.5%(400줄)를 빼자 철탑이 겹치고 휨 · 1.71초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑤ 큰 사진 1920 → 1280</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">29.2초</td></tr>
</tbody>
</table>

[이미지: compare.png | 대체 텍스트: seam-carving 세 가지 방법 비교 그림: 로켓 사진 640×427을 정사각형으로 만든 결과, 가운데 자르기는 양쪽 106px씩 잘림, 눌러 줄이기는 로켓 굵기 13→9px, 솔기 빼기는 로켓 13px 그대로 1.12초]

솔기가 어디를 지나는지 보려고, seam-carving 안의 함수로 솔기를 하나씩 빼며 원본의 어느 점이 빠졌는지 기록했습니다. 다 뺀 결과는 `resize()` 결과와 점 하나까지 같았습니다. 빨간 줄은 처음에는 오른쪽 빈 하늘에 몰리고, 213줄까지 가면 철탑 사이 하늘 전체로 퍼집니다.

[이미지: seams.png | 대체 텍스트: seam-carving 솔기가 빠지는 과정 그림: 로켓 사진의 중요도 지도(철탑·로켓이 밝음) → 빈 하늘을 지나는 빨간 솔기 213줄 → 427×427 정사각형 결과]

커피잔 사진은 잔과 접시가 사진을 꽉 채워서, 그냥 빼면 테두리가 찌그러졌습니다. 잔과 접시를 덮는 타원을 '지킬 곳'으로 정하자 나무 탁자만 줄어들었습니다.

[이미지: keep.png | 대체 텍스트: seam-carving 지킬 곳 그림: 커피잔 사진에 초록 타원(사진의 44.3%)을 지킬 곳으로 표시한 원본, 그냥 솔기를 뺀 결과(잔·접시 테두리 찌그러짐), 지킬 곳을 정한 결과(잔 모양 그대로, 0.98초)]

[이미지: remove.png | 대체 텍스트: seam-carving 지우기 그림: 로켓 발사대 사진의 왼쪽 피뢰탑에 빨간 네모를 표시한 원본과, 피뢰탑이 사라지고 원래 크기 640×427로 다시 채운 결과(0.72초)]

[이미지: terminal.gif | 대체 텍스트: seam-carving 터미널 시연: seam-carving 1.1.0 확인 → 로켓 사진 640x427을 정사각형으로(솔기 213줄, 1.15초) → 가로 760으로 늘리기 → 왼쪽 피뢰탑 지우기 → 커피잔을 지킬 곳과 함께 정사각형으로 → 결과 파일 4개 목록으로 이어지는 명령 창 화면]

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 방법은 seam-carving 공식 README·PyPI 설치 파일 목록(함께 설치되는 프로그램 모두 파이썬 3.13용 Windows 64비트 설치 파일이 있음, 2026-12-02 확인)·winget 목록을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.**

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3.12 이상 (함께 설치되는 numpy·scipy가 3.12 이상 요구)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">이 채널 GitHub 저장소의 <code>사진비율바꾸기.py</code>·<code>사진비율바꾸기.bat</code> (같은 폴더에)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치 크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 프로그램 포함 약 371MB (시연 리눅스)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면 없는 파이썬 도구 · <code>.bat</code>에 사진을 끌어다 놓아 쓸 수 있음</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
`윈도우 키` → `cmd` 입력 → Enter로 명령 프롬프트를 엽니다.
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
winget이 없다는 말이 나오면 https://www.python.org/downloads/ 에서 받아, 설치 첫 화면 아래 **`Add python.exe to PATH`에 체크**하고 **Install Now**를 누릅니다.

### 2. seam-carving 설치
**파이썬 설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: seam-carving과 사진 읽는 프로그램(pillow) 설치 → "Successfully installed … seam-carving-1.1.0 …"이 나오면 성공
py -m pip install seam-carving pillow

:: 설치 확인 → 아무 글자 없이 다음 줄로 넘어가면 성공
py -c "import seam_carving, PIL"
```

### 3. 내 사진으로 해 보기
예제 파일 `사진비율바꾸기.py`를 사진과 같은 폴더에 두고, 탐색기 **주소창에 `cmd` 입력 → Enter**로 그 폴더에서 명령 창을 엽니다.
```cmd
:: ① 정사각형으로 (긴 쪽만 줄임)
py 사진비율바꾸기.py 사진.jpg --비율 1:1

:: ② 인스타그램 세로 4:5
py 사진비율바꾸기.py 사진.jpg --비율 4:5

:: ③ 가로·세로 픽셀을 직접 (늘리기도 됨)
py 사진비율바꾸기.py 사진.jpg 760 427

:: ④ 주인공이 찌그러지면 지킬 곳을 네모(왼쪽,위,오른쪽,아래)로
py 사진비율바꾸기.py 사진.jpg --비율 1:1 --지킬곳 75,15,485,390

:: ⑤ 작은 물건 지우기
py 사진비율바꾸기.py 사진.jpg --지울곳 160,115,216,427

:: ⑥ 띄어쓰기 이름은 큰따옴표 · 결과 폴더 열기
py 사진비율바꾸기.py "제주 바다.jpg" --비율 1:1
explorer .
```
- 결과는 **원본과 같은 폴더에 `원본이름_솔기_가로x세로.jpg`**로 생기고, 원본 사진은 바뀌지 않습니다. 같은 이름 결과 파일은 묻지 않고 덮어씁니다
- 네모 좌표는 사진을 그림판으로 열고 마우스를 올리면 창 아래 왼쪽에 보이는 숫자(예: `160, 115px`)로 찾습니다
- 큰 사진은 오래 걸립니다(시연: 가로 1920 → 1280에 29.2초). 휴대폰 원본은 먼저 크기를 줄이면 빨라집니다

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
`사진비율바꾸기.bat`과 `사진비율바꾸기.py`를 같은 폴더에 두고, **.bat 파일 위에 사진을 끌어다 놓으면**(여러 장 가능) `1 = 정사각형, 2 = 인스타그램 세로 4:5, 3 = 가로 16:9, 4 = 세로 쇼츠 9:16`을 묻습니다. 번호를 넣으면 사진 옆에 결과가 생기고 폴더가 열립니다. 파이썬이나 seam-carving이 없으면 무엇을 설치할지 안내합니다. .bat 안의 명령은 리눅스에서 같은 옵션으로 확인했고, .bat 파일 자체는 Windows에서 실행해 보지 않았습니다.

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 미설치 또는 예전 명령 창</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 새로 열기 → 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ModuleNotFoundError: No module named 'seam_carving'</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">seam-carving 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install seam-carving pillow</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>can't open file '…사진비율바꾸기.py'</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일이 그 폴더에 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일을 사진 폴더에 두고 주소창에서 <code>cmd</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>FileNotFoundError: … '없는사진.jpg'</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">이름이 틀림 · 띄어쓰기 이름에 따옴표 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>dir</code>로 확인, 큰따옴표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>PIL.UnidentifiedImageError: cannot identify image file</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진이 아니거나 못 읽는 형식 (아이폰 HEIC는 확인 못 함)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">JPG·PNG로 바꿔 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>가림 그림 크기 …가 사진 크기 …와 다릅니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가림 그림과 사진 크기가 다름</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 크기로 다시 만들기 또는 네모 좌표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사람·물건이 찌그러짐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">빈 곳이 적은 사진</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--지킬곳</code>으로 주인공 둘레 네모</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한참 동안 끝나지 않음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">큰 사진</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진 크기를 먼저 줄이기</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: seam-carving 지우기
py -m pip uninstall seam-carving

:: 함께 설치된 프로그램까지 (다른 프로그램이 안 쓸 때만)
py -m pip uninstall numba llvmlite scipy numpy pillow
```

### 자주 쓰는 옵션 (예제 파일)
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">바꿀 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">방법</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">비율</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--비율 1:1</code> · <code>4:5</code> · <code>16:9</code> · <code>9:16</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">크기를 직접</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>가로 세로</code> 숫자 (늘리기도 됨)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">지킬 곳 · 지울 곳</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--지킬곳</code> · <code>--지울곳</code> 네모 좌표 또는 흰색 가림 그림(PNG)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">계산 방식</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--앞으로</code> = forward 방식 (시연 1.20초, 기본 1.12초)</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **여행·풍경 사진을 SNS 비율로**: 하늘·바다가 넓은 사진은 양쪽을 자르지 않고 정사각형·4:5로 맞출 수 있습니다
- **발표 자료 배경**: 사진을 16:9 화면에 꽉 차게 늘릴 수 있습니다
- **작은 물건 지우기**: 풍경 한쪽의 가는 전봇대·표지판처럼 빈 곳 앞에 선 작은 물건을 지울 수 있습니다

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. MIT 라이선스 오픈소스라 무료이고 상업적 사용도 됩니다.

**Q. 아무 사진이나 잘 됩니까?**
A. 아닙니다. 빈 하늘·바다·벽처럼 무늬 없는 곳이 넓은 사진에서 잘 됩니다. 시연에서는 커피잔처럼 주인공이 사진을 꽉 채우면 찌그러졌고, 가로의 62.5%를 빼면 철탑이 겹쳤습니다. 결과를 꼭 확인하시기 바랍니다.

**Q. 사진이 인터넷으로 나갑니까?**
A. 예제 파일은 내 PC 안에서만 사진을 바꿉니다. 인터넷은 설치할 때만 필요합니다.

**Q. 휴대폰 사진은 오래 걸립니까?**
A. 시연에서 가로 1920 → 1280px에 29.2초가 걸렸습니다. 휴대폰 원본처럼 큰 사진은 먼저 크기를 줄이면 빨라집니다.

## 마무리
seam-carving은 사진 비율을 바꿀 때 자르기·눌러 줄이기 말고 '빈 곳만 덜어내기'라는 세 번째 방법을 써 볼 수 있게 해 주는 무료 도구입니다. 하늘이 넓은 사진이라면 끌어다 놓는 .bat으로 결과를 비교해 보시고, 주인공이 찌그러지면 지킬 곳을 정해 보시기 바랍니다. 예제 파일과 시연 코드는 이 채널 GitHub 저장소(codekimmy/daily-github-pick)의 `2026-12-02-seam-carving` 폴더에 있습니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-02에 클라우드 작업 공간(리눅스)에서 scikit-image 예제 사진(로켓 = 퍼블릭 도메인, 커피잔 = CC0)으로 자동 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 seam-carving 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소에서만 받으시기 바랍니다.
- 원본 사진은 따로 보관하고, 결과 사진에서 사람·물건이 찌그러지지 않았는지 꼭 확인하시기 바랍니다. 바꾼 사진을 원래 모습처럼 올리면 오해를 부를 수 있으니 바꾼 사진임을 밝히시기 바랍니다.

---
**태그**: seam-carving, 심카빙, 사진비율바꾸기, 사진정사각형, 인스타그램사진비율, 사진크기조절, 사진물건지우기, 파이썬프로그램, 무료프로그램, 오픈소스, 깃허브추천
