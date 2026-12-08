<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → matchering 썸네일: 가상 내 노래 -25.0 LUFS 소리 모양이 참고곡에 맞춘 뒤 -10.9 LUFS로 커진 소리 모양 카드, 주황 참고곡 카드, 0.55초 도장, '내 노래를 좋아하는 곡처럼' 글자
loudness.png → matchering 소리 크기 그림: 가상 내 노래 -25.0 LUFS와 신나는 참고곡에 맞춘 -10.9 LUFS 결과의 소리 모양, LUFS 자 위의 내 노래 전·맞춤 결과·참고곡 -8.8 바늘, 0.55초·최고점 -10.6에서 -0.6dB 알약
color.png → matchering 소리 색깔·좌우 넓이 그림: 높낮이 28칸 막대(맞춤 결과)와 참고곡 주황 점선, 모양 차이 12.0에서 4.6dB, 좌우 퍼짐 점 그림 3장(내 노래 3.2%·맞춤 결과 26.8%·참고곡 24.8%)
twoversions.png → matchering 참고곡 바꾸기 그림: 같은 가상 내 노래(-25.0 LUFS·넓이 3.2%)를 신나는 참고곡에 맞춘 -10.9 LUFS·26.8%, 잔잔한 참고곡에 맞춘 -17.1 LUFS·7.8% 결과의 소리 모양 비교와 처리 시간 0.55초·0.60초
limiter.png → matchering 소리 넘침 막기 그림: 소리 넘침 막기를 켠 결과(-10.9 LUFS, 최고점 -0.6dB)와 끈 결과(-9.3 LUFS, 최고점 +6.9dB, 0dB 점선 위로 넘친 곳 빨강)의 소리 모양 비교
terminal.gif → matchering 터미널 시연: 버전 2.0.6 확인 → 예제 파일로 가상 내 노래 40초를 신나는 참고곡에 맞춰 0.69초 → 잔잔한 참고곡에 맞춰 (2) 파일 → 측정 코드로 크기 -25.0, -10.9, -17.1 LUFS와 좌우 넓이 비교 → 같은 파일을 두 번 넣어 실패하는 순서로 바뀌는 명령 창 화면
-->
# matchering이란? 내 노래를 좋아하는 곡처럼 자동으로 다듬는 무료 마스터링 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 내 노래와 좋아하는 곡(참고곡) 파일 두 개를 넣으면, 참고곡의 소리 크기·높낮이 균형·좌우 넓이를 재서 내 노래를 같은 모양으로 다듬는 무료 파이썬 프로그램입니다. 가상 노래 40초를 맞추는 데 0.55초가 걸렸고, 소리 크기는 -25.0에서 -10.9 LUFS로 커졌습니다.
> ⭐ 약 2.7천 (GitHub 페이지 표시) · 무료 오픈소스 · GPL-3.0 라이선스 · 2.0.6 (2022-10-19)

> **일반인 쓸모 ★★½☆☆ (2.5)** — 파일 두 개만 넣으면 1초 안에 끝나지만, 명령어도 화면 프로그램도 없어 예제 파일이나 코드가 필요하고, 직접 노래·연주를 녹음하는 사람이 아니면 쓸 일이 드물어 별 두 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. **집에서 녹음한 노래·커버곡**을 좋아하는 곡과 같은 소리 크기·색깔로 맞춘다
> 2. **같은 노래를 참고곡만 바꿔** 신나는 버전과 잔잔한 버전을 따로 만든다
> 3. **10분짜리 밴드 합주 녹음**도 한 번에 맞춘다 (15분까지)

[이미지: thumbnail.jpg | 대체 텍스트: matchering 썸네일: 가상 내 노래 -25.0 LUFS 소리 모양이 참고곡에 맞춘 뒤 -10.9 LUFS로 커진 소리 모양 카드, 주황 참고곡 카드, 0.55초 도장, '내 노래를 좋아하는 곡처럼' 글자]

## 목차
1. matchering이란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. matchering이란 무엇입니까?
matchering(매처링)은 자동 마스터링 프로그램입니다. 마스터링은 녹음을 마지막으로 다듬어 다른 곡들과 비슷한 크기·소리로 맞추는 작업입니다. 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)이고, 그래픽카드 없이 내 PC 안에서 처리합니다.

matchering에는 명령어도 화면도 없습니다. 파이썬 코드로 쓰는 프로그램이라, 저희가 파일 두 개만 넣으면 되는 예제 파일 `참고곡맞추기.py`와 끌어다 놓는 `참고곡맞추기.bat`을 만들었습니다.

## 2. 비유로 쉽게 이해하기
matchering은 **노래 맞춤 재단사**입니다. 마음에 드는 견본 옷을 가져가면 재단사가 치수를 재서 내 옷을 같은 치수로 고쳐 줍니다.

- **견본 옷 = 참고곡**: 사용자가 "이 곡처럼"이라고 고른 노래입니다
- **치수 세 가지**: 소리 크기, 색깔(낮은 소리와 높은 소리의 균형), 품(좌우 넓이)을 잽니다
- **내 옷 고치기**: 내 노래의 크기·높낮이 균형·좌우 넓이를 참고곡에 가깝게 바꿉니다
- **단 처리**: 마지막에 소리 넘침 막기(리미터)로 소리가 찢어지지 않게 누릅니다. 원본 파일은 바뀌지 않습니다

## 3. 실제 화면으로 보기
아래는 2026-12-08에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 matchering 2.0.6을 자동 실행한 결과입니다. 노래 세 곡은 모두 시연용 가상 자료(40초)입니다.

> **읽는 법** — 'LUFS(러프스)'는 귀에 들리는 소리 크기 단위로, 0에 가까울수록 큽니다. 마이너스는 값에 붙는 부호라 -25.0 → -10.9 LUFS는 **14.1만큼 커졌다**는 뜻입니다. '최고점'이 0dB를 넘으면 소리가 찢어집니다. '좌우 넓이'는 왼쪽·오른쪽이 다른 소리의 비율(%)로, 클수록 넓게 들립니다. 어떻게 들리는지는 숫자로 잴 수 없으므로 직접 들어 보고 판단하시기 바랍니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">파일 (40초)</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">소리 크기</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">최고점</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">좌우 넓이</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">걸린 시간</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 내 노래 (전)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-25.0 LUFS</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-10.6dB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">3.2%</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">신나는 참고곡</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-8.8 LUFS</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-0.6dB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">24.8%</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">→ 신나는 참고곡에 맞춤</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>-10.9 LUFS</b></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-0.6dB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>26.8%</b></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.55초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">잔잔한 참고곡</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-17.0 LUFS</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-0.7dB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">7.6%</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">→ 잔잔한 참고곡에 맞춤</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>-17.1 LUFS</b></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">-2.1dB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>7.8%</b></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.60초</td></tr>
</tbody>
</table>

[이미지: loudness.png | 대체 텍스트: matchering 소리 크기 그림: 가상 내 노래 -25.0 LUFS와 신나는 참고곡에 맞춘 -10.9 LUFS 결과의 소리 모양, LUFS 자 위의 내 노래 전·맞춤 결과·참고곡 -8.8 바늘, 0.55초·최고점 -10.6에서 -0.6dB 알약]

소리 크기는 참고곡 가까이 커졌고, 가장 큰 순간도 -0.6dB에서 멈춰 0dB를 넘지 않았습니다.

[이미지: color.png | 대체 텍스트: matchering 소리 색깔·좌우 넓이 그림: 높낮이 28칸 막대(맞춤 결과)와 참고곡 주황 점선, 모양 차이 12.0에서 4.6dB, 좌우 퍼짐 점 그림 3장(내 노래 3.2%·맞춤 결과 26.8%·참고곡 24.8%)]

낮은 소리부터 높은 소리까지 28칸으로 나눠 비교하자, 참고곡과의 모양 차이가 12.0dB에서 4.6dB로 줄었습니다. 가운데로 몰려 있던 소리는 양옆으로 퍼졌습니다.

[이미지: twoversions.png | 대체 텍스트: matchering 참고곡 바꾸기 그림: 같은 가상 내 노래(-25.0 LUFS·넓이 3.2%)를 신나는 참고곡에 맞춘 -10.9 LUFS·26.8%, 잔잔한 참고곡에 맞춘 -17.1 LUFS·7.8% 결과의 소리 모양 비교와 처리 시간 0.55초·0.60초]

같은 노래도 참고곡만 바꾸면 결과가 달라졌습니다. 잔잔한 참고곡에 맞춘 결과는 크기와 넓이가 잔잔한 곡과 거의 같았습니다.

[이미지: limiter.png | 대체 텍스트: matchering 소리 넘침 막기 그림: 소리 넘침 막기를 켠 결과(-10.9 LUFS, 최고점 -0.6dB)와 끈 결과(-9.3 LUFS, 최고점 +6.9dB, 0dB 점선 위로 넘친 곳 빨강)의 소리 모양 비교]

신나는 참고곡에 맞춘 결과는 참고곡보다 2.1 LUFS 작았습니다. 마지막 소리 넘침 막기가 큰 소리를 눌렀기 때문이고, 제한을 끄면 -9.3 LUFS가 되지만 최고점이 +6.9dB로 넘쳤습니다.

[이미지: terminal.gif | 대체 텍스트: matchering 터미널 시연: 버전 2.0.6 확인 → 예제 파일로 가상 내 노래 40초를 신나는 참고곡에 맞춰 0.69초 → 잔잔한 참고곡에 맞춰 (2) 파일 → 측정 코드로 크기 -25.0, -10.9, -17.1 LUFS와 좌우 넓이 비교 → 같은 파일을 두 번 넣어 실패하는 순서로 바뀌는 명령 창 화면]

mp3는 ffmpeg 없이 읽었지만 m4a는 ffmpeg를 설치해야 읽었습니다. 10분 노래는 11.4초가 걸렸고, 16분 노래는 15분을 넘는다는 오류가 났습니다.

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 공식 README(파이썬 3.8 이상, 메모리 4GB 정도, mp3는 ffmpeg 필요라고 안내)·PyPI 설치 파일 목록(`matchering-2.0.6-py3-none-any.whl`, `numba-0.68.1-cp313-cp313-win_amd64.whl`·`scipy-1.18.1-cp313-cp313-win_amd64.whl`·`statsmodels-0.15.0-cp313-cp313-win_amd64.whl`·`soundfile-0.14.0-py2.py3-none-win_amd64.whl` 등)·winget 목록(`Python.Python.3.13`, `Gyan.FFmpeg`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.** 각 단계의 '성공 화면'과 다르게 나오면 아래 '자주 나는 오류'를 보시기 바랍니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 64비트</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3.13 (함께 설치되는 numba·scipy 등의 Windows용 파일이 있는 버전) + matchering 2.0.6</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (wav·flac·mp3만 쓸 때) · <b>m4a 같은 파일을 넣으려면 ffmpeg</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">19개, 리눅스 시연 기준 약 471MB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">메모리</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 README 안내 약 4GB · 시연에서 10분 노래 최고 약 2.9GB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면·명령어가 없는 파이썬 프로그램 · GitHub 저장소의 <code>참고곡맞추기.bat</code>에 내 노래를 끌어다 놓고 참고곡을 끌어 넣어 쓸 수 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요 (소리는 내 PC 안에서 처리)</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
1. 명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13

:: (m4a 파일을 넣을 때만) ffmpeg 설치 → "설치 성공"이 나오면 성공
winget install Gyan.FFmpeg
```
- winget이 없다는 말이 나오면: https://www.python.org/downloads/ 에서 설치 파일을 받아 첫 화면 아래 **`Add python.exe to PATH`에 체크**한 뒤 **Install Now**

### 2. matchering 설치
**설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 파이썬 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: matchering 설치 → 마지막 줄에 "Successfully installed … matchering-2.0.6 …"이 나오면 성공 (함께 설치되는 프로그램 19개라 시간이 더 걸릴 수 있음[추정])
py -m pip install matchering

:: 설치 확인 → "2.0.6"이 나오면 성공
py -c "import matchering; print(matchering.__version__)"
```

### 3. 내 노래를 참고곡에 맞춰 보기
1. GitHub 저장소의 [`demo/tools_win/참고곡맞추기.py`](https://github.com/codekimmy/daily-github-pick/blob/main/2026-12-08-matchering/demo/tools_win/참고곡맞추기.py)를 받아 노래 파일이 있는 폴더(예: 바탕화면의 `녹음` 폴더)에 둡니다
2. 탐색기에서 그 폴더를 열고 **주소창에 `cmd` 입력 → Enter** → 그 폴더에서 명령 창이 열립니다
3. 아래 명령을 붙여 넣습니다. **첫째 파일이 내 노래, 둘째 파일이 참고곡**입니다. **결과는 내 노래와 같은 폴더에 `원래이름_맞춤.wav`** 로 생기고, **원본 파일은 바뀌지 않습니다**. 파일 이름에 띄어쓰기가 있으면 `"내 노래.wav"`처럼 큰따옴표로 감쌉니다
```cmd
:: ① 기본: 내노래_맞춤.wav (16비트)
py 참고곡맞추기.py 내노래.wav 참고곡.wav

:: ② mp3로 저장 → 내노래_맞춤.mp3
py 참고곡맞추기.py 내노래.wav 참고곡.wav --mp3

:: ③ 24비트 wav로 저장
py 참고곡맞추기.py 내노래.wav 참고곡.wav --24비트

:: ④ 30초 미리듣기 2개(원본·결과)도 저장
py 참고곡맞추기.py 내노래.wav 참고곡.wav --미리듣기

:: ⑤ 결과 폴더 열기
explorer .
```
- 같은 이름 결과가 있으면 `(2)`를 붙여 새로 만들고 **덮어쓰지 않습니다**
- 읽는 파일: wav · flac · mp3(리눅스 시연에서 ffmpeg 없이 읽음, Windows에서도 같은 soundfile 0.14를 쓰지만 확인하지 못함[확인 필요]) · m4a 등은 ffmpeg 설치 후
- 노래 길이는 **15분까지**입니다. 처음부터 끝까지 다 들어 있는 원본(wav·flac)을 넣는 편이 좋습니다. 이미 소리 넘침 막기를 적용한 파일이나 찢어진 파일을 넣으면 matchering이 경고합니다(matchering 소스의 안내 문구)

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
- GitHub 저장소의 [`demo/tools_win/참고곡맞추기.bat`](https://github.com/codekimmy/daily-github-pick/blob/main/2026-12-08-matchering/demo/tools_win/참고곡맞추기.bat)과 [`참고곡맞추기.py`](https://github.com/codekimmy/daily-github-pick/blob/main/2026-12-08-matchering/demo/tools_win/참고곡맞추기.py)를 **같은 폴더에** 받아 두고, **내 노래 파일을 마우스로 끌어 .bat 파일 위에 놓습니다**
  - 까만 창에 "참고곡:"이 나오면 **참고곡 파일을 그 창에 끌어다 놓고 Enter**
  - 번호(1 wav · 2 mp3 · 3 wav + 30초 미리듣기)를 넣고 Enter → **내 노래가 있는 폴더**에 결과가 생기고 그 폴더가 열립니다
- 파이썬이나 matchering이 없으면 무엇을 설치할지 안내하고 멈춥니다
- `.py` 예제 파일은 리눅스에서 같은 옵션으로 확인했고(기본·`--mp3`·`--미리듣기`·같은 이름 `(2)`·mp3·m4a·모노·16분·같은 파일), `.bat` 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬이 설치 안 됨, 또는 예전 명령 창을 그대로 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 닫고 새로 열기 → 그래도 안 되면 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>matchering이 설치되어 있지 않습니다.</code> (예제 파일 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">matchering 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install matchering</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>No module named matchering.__main__</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">matchering에는 명령어가 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일 <code>py 참고곡맞추기.py 내노래.wav 참고곡.wav</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>실패: 내 노래 파일을 읽지 못했습니다 …</code> (시연 문구, m4a) — 원래 문구 <code>Audio stream error in the TARGET file</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">ffmpeg 없이 m4a 같은 파일을 넣음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">wav·flac·mp3로 바꿔 넣거나 <code>winget install Gyan.FFmpeg</code> 후 명령 창 새로 열기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>실패: 내 노래가 15분보다 깁니다 …</code> (시연 문구) — <code>Track length is exceeded in the TARGET file</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">15분 넘는 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">15분 안으로 잘라서 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>실패: 내 노래와 참고곡이 같은 소리입니다 …</code> (시연 문구) — <code>The TARGET and REFERENCE files are the same</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 파일을 두 번 넣음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">서로 다른 파일 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>실패: 내 노래가 너무 짧습니다</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">아주 짧은 파일(시연 0.05초)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">노래 전체 파일 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모노 녹음을 맞춰도 양옆으로 넓어지지 않음 (시연: 넓이 0.0%)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한 채널 녹음에는 왼쪽·오른쪽 차이가 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">스테레오로 녹음한 파일 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ERROR: No matching distribution found for …</code> [추정: pip 문구]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 프로그램의 Windows용 파일이 없는 파이썬 버전(아주 새 버전 등)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3.13으로 설치</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: matchering 지우기 (함께 설치된 numpy·scipy 등은 다른 프로그램이 쓸 수 있어 남김)
py -m pip uninstall matchering

:: 함께 설치된 큰 프로그램까지 지우려면 (다른 프로그램이 쓰지 않을 때만)
py -m pip uninstall numba llvmlite statsmodels pandas resampy

:: 파이썬·ffmpeg까지 지우기 (winget 으로 설치했을 때)
winget uninstall Python.Python.3.13
winget uninstall Gyan.FFmpeg
```
- 설치 파일로 파이썬을 설치했다면 `설정` → `앱` → `설치된 앱`에서 Python을 찾아 제거합니다. 만든 결과 파일은 지워지지 않습니다

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">예제 파일 <code>참고곡맞추기.py</code></th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>내노래 참고곡</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">첫째 = 맞출 노래, 둘째 = 참고곡 → <code>내노래_맞춤.wav</code> (16비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--mp3</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과를 mp3로 저장 (시연 40초 746.0KB)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--24비트</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">24비트 wav로 저장 (시연 40초 10,336.0KB)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--미리듣기</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원본·결과에서 가장 큰 부분 30초씩 비교 파일 2개</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--도움말</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사용법 보기</td></tr>
</tbody>
</table>

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">matchering 파이썬 기능 (공식 README·소스)</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>mg.process(target=…, reference=…, results=[…])</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">내 노래(target)를 참고곡(reference)에 맞춰 저장</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>mg.pcm16(파일)</code> · <code>mg.pcm24(파일)</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">16비트·24비트 wav로 저장</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>mg.Result(파일, "PCM_16", use_limiter=False)</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">소리 넘침 막기 없이 저장 (시연: 최고점 +6.9dB로 넘침)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>preview_target=…</code>, <code>preview_result=…</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">30초 미리듣기 파일</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>mg.log(print)</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">처리 과정을 화면에 보여 줌</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **홈 녹음·커버곡**: 다른 곡보다 작고 답답하게 들리는 녹음을 좋아하는 곡에 맞출 수 있습니다(시연 -25.0 → -10.9 LUFS)
- **분위기 다른 버전**: 같은 노래를 신나는 참고곡·잔잔한 참고곡에 따로 맞춰 두 버전을 만들 수 있습니다
- **합주·연습 녹음**: 10분 녹음도 11.4초 만에 맞췄습니다(15분까지)

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. matchering은 GPL-3.0 라이선스라 무료입니다. 프로그램을 고쳐 다른 사람에게 배포할 때는 소스를 공개해야 합니다.

**Q. 그래픽카드가 필요합니까?**
A. 아닙니다. 시연은 그래픽카드 없는 클라우드에서 했고, 40초 노래가 1초 안에 끝났습니다. 다만 10분 노래에 메모리를 약 2.9GB 썼습니다.

**Q. 녹음 실력도 좋아집니까?**
A. 아닙니다. 크기·높낮이 균형·좌우 넓이를 참고곡에 가깝게 바꿀 뿐입니다. 녹음에 이미 없는 높은 소리는 살리지 못했고, 모노 녹음은 좌우 넓이가 0.0% 그대로였습니다.

**Q. 아무 노래나 참고곡으로 써도 됩니까?**
A. 참고곡은 소리 모양을 재는 데만 쓰이지만, 대부분 저작권이 있는 음원입니다. 참고곡 파일을 결과물에 넣거나 다시 배포하지 마시고, 상업적으로 쓸 때의 권리 관계는 전문가에게 확인하시기 바랍니다.

**Q. 노래가 인터넷으로 나갑니까?**
A. 아닙니다. 내 PC 안에서 처리하고 저장합니다. 인터넷은 설치할 때만 필요합니다.

## 마무리
matchering은 참고곡의 치수를 재서 내 노래를 같은 치수로 맞추는 무료 재단사입니다. 명령어가 없으므로 GitHub 저장소의 예제 파일(참고곡맞추기.py·.bat)에 내 노래와 참고곡 두 개만 넣어 쓰고, 결과는 직접 들어 보고 판단하시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-08에 클라우드 작업 공간(리눅스)에서 자동으로 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·파이썬 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 저희는 matchering 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(GPL-3.0)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 원본 녹음은 따로 보관하고 결과는 귀로 직접 들어 확인하시기 바랍니다. 참고곡은 저작권을 지켜 개인 작업에만 쓰시기 바랍니다.

---
**태그**: matchering, 매처링, 자동 마스터링, 마스터링, 홈레코딩, 커버곡, 음원 소리 크기, LUFS, 무료 프로그램, 파이썬, 오픈소스, 오늘의 오픈소스
