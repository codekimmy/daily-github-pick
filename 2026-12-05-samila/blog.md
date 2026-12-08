<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → samila 썸네일: 시드 1018로 만든 원 모양 밤하늘 그림과 시드 77 금빛 그림 카드, 약 4.0초 도장, '숫자 하나로 하나뿐인 그림' 글자와 '같은 번호 = 같은 그림' 알약
compare.png → samila 무작위 수식과 예제 파일 비교 그림: 명령어로 수식까지 무작위로 만든 20장 중 9장은 채운 비율 5% 미만으로 회색과 ✗ 표시, 예제 파일로 시드 1~20을 넣은 20장은 모두 20.6~36.2%를 채운 원 모양 그림
seed.png → samila 같은 시드 그림: 예제 파일로 시드 1018을 넣은 첫 번째 그림, 다시 넣은 그림, 설정 파일(.json)로 다시 그린 그림 세 장이 모두 같은 원 모양 밤하늘 그림, 한 장 약 4.0초
styles.png → samila 색·크기 그림: 밤하늘 기본 2000×2000, 노을 휴대폰 1080×1920, 연필 네모 바탕화면 1920×1080, 금빛 시드 77 그림을 나란히 놓은 결과 그림
terminal.gif → samila 터미널 시연: 버전 1.6 확인 → 시드 1004로 두 번 그린 두 파일의 md5 지문이 같음 → --load-config 오류 → 예제 파일로 시드 1018 밤하늘 그림 3.9초·노을 휴대폰 그림 3.8초 순으로 바뀌는 명령 창 화면
-->
# samila란? 숫자 하나로 세상에 하나뿐인 수학 그림을 만드는 무료 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 시드 번호와 수식으로 점 수십만 개를 찍어 추상화(PNG)를 그려 주는 무료 파이썬 프로그램입니다. 시드 번호 1018을 넣자 약 4초 만에 2000×2000 그림이 나왔고, 같은 번호를 다시 넣으면 파일 내용까지 같은 그림이 나왔습니다.
> ⭐ 약 1.2천 (2026-10-30 조사) · 무료 오픈소스 · MIT 라이선스

> **일반인 쓸모 ★★½☆☆ (2.5)** — 바탕화면·표지 그림으로 쓸 수 있지만 쓸 일이 자주 있지는 않습니다. 수식까지 무작위로 맡기는 명령어는 20장 중 9장이 거의 빈 그림이었고, 명령어 옵션 일부가 작동하지 않아 예제 파일이 필요해서 별 두 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. **휴대폰·컴퓨터 바탕화면**을 하나뿐인 추상화로 만든다
> 2. **블로그 글·발표 자료 표지 그림**을 번호만 바꿔 여러 장 뽑아 보고 고른다
> 3. 생일 같은 **기념일 숫자를 시드로** 넣어 다시 만들 수 있는 선물 그림을 만든다

[이미지: thumbnail.jpg | 대체 텍스트: samila 썸네일: 시드 1018로 만든 원 모양 밤하늘 그림과 시드 77 금빛 그림 카드, 약 4.0초 도장, '숫자 하나로 하나뿐인 그림' 글자와 '같은 번호 = 같은 그림' 알약]

## 목차
1. samila란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. samila란 무엇입니까?
samila(사밀라)는 수식으로 추상화를 그려 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. 2021년에 공개됐고, 만든 사람들이 2025년에 소개 논문(arXiv 2504.04298)도 냈습니다.

samila는 점의 위치를 계산하는 수식 두 개(사인·코사인 같은 계산을 섞은 식)로 -π~π 사이 629×629 = 395,641개 점마다 새 자리를 계산합니다. 그다음 그 자리에 옅은 점을 겹쳐 찍습니다. 수식 속 무작위 수는 시드 번호(seed)가 정하므로, 번호가 같으면 그림도 같습니다.

## 2. 비유로 쉽게 이해하기
samila는 **수학 그림 자판기**입니다.

- **번호 누르기**: 시드 번호로 1018처럼 아무 정수나 넣습니다
- **수식이 점을 찍음**: 수식이 점 약 40만 개의 자리를 계산하고, 많이 겹친 곳이 진하게 보여 그림이 됩니다
- **같은 번호 = 같은 그림**: 번호가 같으면 점 하나까지 같은 그림이 다시 나옵니다. 번호를 하나만 바꿔도 다른 그림입니다
- **그림 틀 고르기**: 원 모양·네모 같은 틀과 점 색·바탕색을 고릅니다

## 3. 실제 화면으로 보기
아래는 2026-12-05에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 samila 1.6을 자동 실행한 결과입니다. 그림은 모두 samila가 만든 실제 결과입니다.

> **읽는 법** — '채운 비율'은 그림에서 바탕색과 다른 점이 차지하는 비율입니다. 5% 아래면 선 몇 줄만 보이는 거의 빈 그림입니다. 그림이 예쁜지는 사람마다 다르므로, 비율은 '빈 그림인지'만 가려 줍니다. '같은 그림'은 두 파일 내용(md5 지문)이 한 글자도 다르지 않다는 뜻입니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">시연</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">① 명령어 그냥</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">수식도 samila가 무작위로 지음(사인·코사인·로그 같은 계산을 무작위로 섞음) · 한 장 <b>평균 7.33초</b> · 20장 중 <b>9장이 채운 비율 5% 미만</b>, 가장 높은 것 20.05%</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">② 시드 번호</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--function-seed 1004 --seed 1004</code> 두 번 → <b>파일 내용까지 같음</b> · 그림 시드만 1005 → 다른 그림</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">③ 예제 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 README 예시 수식 + 원 모양 · 시드 1018 <b>약 4.0초</b> · 시드 1~20 → <b>20장 모두 20% 넘게 채움</b>(20.57~36.16%) · 설정 파일로 다시 → 같은 그림</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">④ 색·크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">금빛·노을·연필 · 휴대폰 <b>1080×1920</b> · 바탕화면 <b>1920×1080</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑤ 막힌 점</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--function1</code> → 빈 그림(0.0%) · <code>--load-config</code> → 오류, 그림 없음 · <code>--size</code> → 무시되고 2000×2000 · 명령어는 같은 이름 그림을 묻지 않고 덮어씀</td></tr>
</tbody>
</table>

[이미지: compare.png | 대체 텍스트: samila 무작위 수식과 예제 파일 비교 그림: 명령어로 수식까지 무작위로 만든 20장 중 9장은 채운 비율 5% 미만으로 회색과 ✗ 표시, 예제 파일로 시드 1~20을 넣은 20장은 모두 20.6~36.2%를 채운 원 모양 그림]

명령어로 수식까지 무작위로 맡긴 위쪽 20장 중 9장은 선 몇 줄뿐이었습니다. 예제 파일로 공식 설명서의 예시 수식을 쓴 아래쪽 20장은 모두 화면의 20% 넘게 채웠습니다.

[이미지: seed.png | 대체 텍스트: samila 같은 시드 그림: 예제 파일로 시드 1018을 넣은 첫 번째 그림, 다시 넣은 그림, 설정 파일(.json)로 다시 그린 그림 세 장이 모두 같은 원 모양 밤하늘 그림, 한 장 약 4.0초]

[이미지: styles.png | 대체 텍스트: samila 색·크기 그림: 밤하늘 기본 2000×2000, 노을 휴대폰 1080×1920, 연필 네모 바탕화면 1920×1080, 금빛 시드 77 그림을 나란히 놓은 결과 그림]

[이미지: terminal.gif | 대체 텍스트: samila 터미널 시연: 버전 1.6 확인 → 시드 1004로 두 번 그린 두 파일의 md5 지문이 같음 → --load-config 오류 → 예제 파일로 시드 1018 밤하늘 그림 3.9초·노을 휴대폰 그림 3.8초 순으로 바뀌는 명령 창 화면]

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 방법은 samila 도움말·공식 README·PyPI 설치 파일 목록(Windows용 파일 있음)·winget 목록을 바탕으로 정리했습니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.**

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3 (시연은 3.13) + samila 1.6</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (그림은 함께 설치되는 matplotlib이 그림)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">matplotlib · numpy · pillow · art 등 12개, 약 141MB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면 없는 명령어 도구 · GitHub 저장소의 <code>수학그림.bat</code>을 두 번 눌러 번호만 넣어 쓸 수도 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요 (그림은 내 PC 안에서 계산)</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
1. 명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
- winget이 없다는 말이 나오면: https://www.python.org/downloads/ 에서 설치 파일을 받아 첫 화면 아래 **`Add python.exe to PATH`에 체크**한 뒤 **Install Now**

### 2. samila 설치
**설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 파이썬 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: samila 설치 → 마지막 줄에 "Successfully installed … samila-1.6 …"이 나오면 성공
py -m pip install samila

:: 설치 확인 → "1.6"이 나오면 성공
py -m samila --version
```

### 3. 내 번호로 그림 만들어 보기
1. GitHub 저장소의 [`demo/tools_win/수학그림.py`](demo/tools_win/수학그림.py)를 받아 원하는 폴더(예: 바탕화면의 `수학그림` 폴더)에 둡니다
2. 탐색기에서 그 폴더를 열고 **주소창에 `cmd` 입력 → Enter** → 그 폴더에서 명령 창이 열립니다
3. 아래 명령을 붙여 넣습니다. **결과는 지금 폴더에 `수학그림_번호_색_모양_크기.png`** 로 생기고, 같은 이름의 `.json`(설정 파일)도 함께 생깁니다
```cmd
:: ① 시드 1018, 기본(밤하늘 색, 원 모양, 2000×2000) → 수학그림_1018_밤하늘_원_정사각.png
py 수학그림.py 1018

:: ② 시드 여러 개를 한 번에
py 수학그림.py 1018 77 2026

:: ③ 색 바꾸기: 밤하늘 · 금빛 · 노을 · 연필
py 수학그림.py 77 --색 금빛

:: ④ 휴대폰 배경(1080×1920) · 컴퓨터 바탕화면(1920×1080)
py 수학그림.py 2026 --색 노을 --크기 휴대폰
py 수학그림.py 1018 --크기 바탕화면

:: ⑤ 네모 모양 (기본은 원)
py 수학그림.py 1018 --모양 네모 --색 연필

:: ⑥ 저장해 둔 설정 파일로 같은 그림 다시 만들기 → 수학그림_…_다시.png
py 수학그림.py --설정 수학그림_1018_밤하늘_원_정사각.json

:: ⑦ 결과 폴더 열기
explorer .
```
- 같은 이름 그림이 있으면 `(2)`를 붙여 새로 만들고 **덮어쓰지 않습니다**
- `--수식 무작위`를 붙이면 samila가 수식을 새로 지어 그립니다. 시연에서는 이 방식이 거의 빈 그림을 자주 만들었습니다(20장 중 9장)
- 예제 파일 없이 명령어만 쓰려면 `py -m samila --function-seed 1004 --seed 1004 --projection polar --color white --bgcolor black --save-image 그림.png --no-display`처럼 시드 두 개를 함께 적습니다. `--no-display`를 빼면 그림 창이 먼저 뜨고, 창을 닫아야 저장됩니다[추정: matplotlib 창 동작]

### 4. 명령어 없이 쓰기 — 두 번 눌러 쓰는 실행 파일
- GitHub 저장소의 [`demo/tools_win/수학그림.bat`](demo/tools_win/수학그림.bat)과 [`수학그림.py`](demo/tools_win/수학그림.py)를 **같은 폴더에** 받아 두고, **.bat 파일을 마우스로 두 번 누르면** 시드 번호 → 색(1 밤하늘·2 금빛·3 노을·4 연필) → 크기(1 정사각·2 바탕화면·3 휴대폰)를 차례로 묻습니다
  - 번호를 넣고 Enter → **.bat 파일이 있는 폴더**에 그림이 생기고 폴더가 열립니다. 시드 번호를 비워 두면 예제 파일이 번호를 하나 골라 알려 줍니다
- 파이썬이나 samila가 없으면 무엇을 설치할지 안내하고 멈춥니다
- `.py` 예제 파일은 리눅스에서 같은 옵션으로 확인했고(시드 1018 약 4초, 휴대폰 1080×1920, 바탕화면 1920×1080, 같은 이름은 `(2)`, 설정 파일로 다시 그리면 같은 그림), `.bat` 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬이 설치 안 됨, 또는 예전 명령 창을 그대로 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 닫고 새로 열기 → 그래도 안 되면 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'samila'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pip가 만든 실행 파일 폴더(Scripts)가 PATH에 없음[추정]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>samila</code> 대신 <code>py -m samila</code>로 실행</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>samila가 설치되어 있지 않습니다.</code> (예제 파일 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">samila 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install samila</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>RuntimeWarning: The given functions are undefined at some points.</code> + 빈 그림 (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령어의 <code>--function1</code>·<code>--function2</code>가 수식을 계산하지 못함</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">수식을 바꾸려면 예제 파일 <code>수학그림.py</code>의 <code>F1</code>·<code>F2</code> 줄을 고쳐 씀</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>[ERROR] Something went wrong. Message: Provided config file is not supported.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령어의 <code>--load-config</code>가 설정 파일을 열지 못함</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py 수학그림.py --설정 파일이름.json</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그림 크기가 늘 2000×2000 (시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령어의 <code>--size</code>가 무시됨</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일 <code>--크기 바탕화면</code>·<code>--크기 휴대폰</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그림이 거의 비어 있음 (선 몇 줄)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">수식을 무작위로 맡김(시연: 20장 중 9장 5% 미만)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">다른 번호로 다시, 또는 예제 파일 기본 수식</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>error: argument --색: invalid choice</code> [추정: argparse 문구]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일에 없는 색·크기 이름</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">색은 밤하늘·금빛·노을·연필, 크기는 정사각·바탕화면·휴대폰</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: samila 지우기 (matplotlib 등은 다른 프로그램이 쓸 수 있어 남김)
py -m pip uninstall samila

:: 파이썬까지 지우기 (winget 으로 설치했을 때)
winget uninstall Python.Python.3.13
```
- 설치 파일로 파이썬을 설치했다면 `설정` → `앱` → `설치된 앱`에서 Python을 찾아 제거합니다. 만든 그림은 지워지지 않습니다

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">예제 파일 <code>수학그림.py</code></th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>번호 …</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">시드 번호 (여러 개 가능, 비우면 무작위 번호)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--색 이름</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">밤하늘(기본) · 금빛 · 노을 · 연필</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--모양 이름</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원(기본) · 네모</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--크기 이름</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">정사각 2000×2000(기본) · 바탕화면 1920×1080 · 휴대폰 1080×1920</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--수식 무작위</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">samila가 수식을 새로 지음 (빈 그림이 자주 나옴)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--설정 파일.json</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">저장해 둔 설정으로 같은 그림 다시</td></tr>
</tbody>
</table>

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">명령어 <code>samila</code></th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--function-seed 숫자</code> · <code>--seed 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">수식 시드 · 그림 시드 (둘 다 적어야 같은 그림을 다시 만듦)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--projection polar</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원 모양 (rectilinear 기본 · aitoff · hammer · lambert · mollweide · random)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--color 색</code> · <code>--bgcolor 색</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">점 색 · 바탕색 (white, black, gold, midnightblue 등 영어 색 이름)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--alpha 숫자</code> · <code>--spot-size 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">점 진하기(기본 0.1) · 점 크기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--save-image 이름.png</code> · <code>--no-display</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그림 저장 · 그림 창 띄우지 않음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--save-config 이름.json</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설정 저장 (명령어로 다시 불러오기는 시연에서 오류)</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **바탕화면**: 휴대폰(1080×1920)·컴퓨터(1920×1080) 크기로 남과 겹치지 않는 그림을 만들 수 있습니다
- **표지 그림**: 블로그 글·발표 자료 맨 앞 장에 쓸 그림을 번호만 바꿔 여러 장 뽑아 고를 수 있습니다
- **기념일 그림**: 생일 같은 숫자를 시드로 넣으면, 같은 번호로 언제든 같은 그림을 다시 만들 수 있습니다

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. samila는 MIT 라이선스라 무료입니다. 만든 그림을 상업적으로 쓸 때의 권리 관계는 공식 GitHub 저장소와 전문가에게 확인하시기 바랍니다.

**Q. AI 그림 프로그램입니까?**
A. 아닙니다. samila는 학습한 그림 없이 수식으로 점의 자리를 계산해 찍습니다. 그래픽카드나 모델 파일 없이 작동합니다(시연: 그래픽카드 없는 클라우드에서 한 장 약 4초).

**Q. 원하는 그림을 고를 수 있습니까?**
A. 어떤 그림이 나올지는 미리 알 수 없습니다. 번호 여러 개를 한 번에 넣어(`py 수학그림.py 1 2 3 4 5`) 마음에 드는 그림을 고르시기 바랍니다.

**Q. 그림이 인터넷으로 나갑니까?**
A. 아닙니다. 내 PC 안에서 계산하고 저장합니다. 인터넷은 설치할 때만 필요합니다.

## 마무리
samila는 숫자 하나로 다시 만들 수 있는 추상화를 그려 주는 무료 프로그램입니다. 명령어 옵션 일부가 작동하지 않으므로, GitHub 저장소의 예제 파일(수학그림.py·.bat)로 번호 몇 개를 넣어 보고 마음에 드는 그림을 고르시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-05에 클라우드 작업 공간(리눅스)에서 자동으로 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·파이썬·matplotlib 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 저희는 samila 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 명령어로 그릴 때는 같은 이름 파일을 덮어쓰므로, 아끼는 그림은 다른 이름으로 옮겨 두고 결과를 확인하시기 바랍니다.

---
**태그**: samila, 수학 그림, 제너레이티브 아트, 추상화 만들기, 바탕화면 만들기, 무료 프로그램, 파이썬, matplotlib, 오픈소스, 오늘의 오픈소스
