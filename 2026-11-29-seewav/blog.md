<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → seewav 썸네일: 가상 노래 mp3 카드에서 화살표로 이어진 유튜브 크기 막대 영상 카드와 52초 도장, '노래 파일이 춤추는 영상으로' 글자
terminal.gif → seewav 터미널 시연: 버전 0.1.1 확인 → 가상 노래 앞 10초로 1280×720 영상을 만드는 진행 막대 300장 → 결과에 영상과 소리가 함께 들어간 확인 → 화면 있는 영상 파일을 넣자 should contain only audio 오류 순으로 바뀌는 명령 창 화면
sizes.png → seewav 크기별 결과 그림: 30초 가상 노래로 만든 유튜브 가로 1920×1080 영상과 쇼츠 세로 1080×1920 영상의 실제 화면, 걸린 시간 기본 11.1초·가로 52.3초·세로 53.0초
loudness.png → seewav 소리 따라 바뀌는 막대 그림: 가상 노래 3초 조용한 앞부분은 막대가 낮게 깔리고, 18초 큰 후렴은 막대가 높이 솟고, 25초 소리 멈춤은 막대가 사라진 실제 영상 화면 3장
style.png → seewav 꾸미기 옵션 그림: 흰 바탕 주황 막대, 가는 막대 100개, 굵은 막대 20개, 왼쪽·오른쪽 소리를 초록·보라 두 줄로 나눈 스테레오 실제 영상 화면 4장
-->
# seewav란? 노래·녹음 파일을 막대가 춤추는 영상으로 바꾸는 무료 오디오 비주얼라이저 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 소리 파일을 넣으면 소리가 클수록 막대가 높이 솟는 영상(mp4)을 원래 소리까지 넣어 만들어 주는 무료 파이썬 프로그램입니다.
> ⭐ 340 (2026-11-29 확인) · 무료 오픈소스 · Unlicense 라이선스

> **일반인 쓸모 ★★★☆☆ (3)** — 코드로 만든 30초 가상 노래를 넣자 유튜브 크기 영상이 52.3초, 쇼츠용 세로 영상이 53.0초 만에 나왔습니다. 다만 파이썬과 ffmpeg를 둘 다 설치해야 하는 명령어 도구이고, 모양은 막대 하나뿐이라 가끔 쓰는 도구로 보고 별 세 개입니다.
> **이걸로 할 수 있는 것**
> 1. 직접 만든 노래·연주 녹음을 **유튜브에 올릴 영상**으로 바꾼다
> 2. 팟캐스트·낭독 녹음을 **쇼츠·릴스용 세로 영상**으로 바꾼다
> 3. 노래의 **후렴만 잘라** 짧은 미리 듣기 영상을 만든다

[이미지: thumbnail.jpg | 대체 텍스트: seewav 썸네일: 가상 노래 mp3 카드에서 화살표로 이어진 유튜브 크기 막대 영상 카드와 52초 도장, '노래 파일이 춤추는 영상으로' 글자]

## 목차
1. seewav란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. seewav란 무엇입니까?
seewav(시웨이브)는 노래나 녹음 같은 소리 파일을 '막대가 춤추는 영상'으로 바꿔 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. 이런 화면을 흔히 '오디오 비주얼라이저'(소리를 그림으로 보여 주는 화면)라고 부릅니다. 2020년에 GitHub 저장소가 만들어졌고 GitHub 별은 340개입니다. 최신 버전은 2025-03-07에 PyPI에 올라온 0.1.1입니다.

유튜브에는 소리 파일만 올릴 수 없어서, 노래를 올리려면 화면이 있는 영상이 필요합니다. seewav는 소리 크기를 재서 막대 높이로 바꾼 그림을 한 장씩 그리고, ffmpeg(영상·소리를 다루는 무료 프로그램)로 그 그림들과 원래 소리를 이어 붙여 mp4 한 개를 만듭니다. 명령은 `seewav 노래.mp3 결과.mp4` 한 줄이면 됩니다.

## 2. 비유로 쉽게 이해하기
seewav는 **음악 분수**입니다.

- **소리가 커지면 물줄기가 솟음**: 노래가 큰 곳에서는 막대가 높이 솟습니다
- **조용하면 낮게, 멈추면 잔잔**: 조용한 부분에서는 막대가 낮게 깔리고, 소리가 멈추면 막대도 사라집니다
- **조명 색·물줄기 개수·두 줄 분수**: 막대 색, 흰 바탕, 막대 개수, 왼쪽·오른쪽 두 줄을 옵션으로 바꿉니다
- **펌프(ffmpeg)가 없으면 작동 안 함**: ffmpeg가 설치되어 있지 않으면 seewav는 오류를 내고 멈춥니다

## 3. 실제 화면으로 보기
아래는 2026-11-29에 클라우드(리눅스, CPU 4개, 파이썬 3.13)에서 seewav 0.1.1을 **코드로 합성한 가상 노래·가상 말소리**로 자동 실행한 결과입니다. 가상 노래(30초)는 조용한 앞부분 → 점점 커짐 → 큰 후렴(14~24초) → 무음(24~26초) → 마무리 순서로 만들었습니다.

[이미지: terminal.gif | 대체 텍스트: seewav 터미널 시연: 버전 0.1.1 확인 → 가상 노래 앞 10초로 1280×720 영상을 만드는 진행 막대 300장 → 결과에 영상과 소리가 함께 들어간 확인 → 화면 있는 영상 파일을 넣자 should contain only audio 오류 순으로 바뀌는 명령 창 화면]

**① 기본으로 만들기** — `seewav 가상노래.mp3`를 넣자 **11.1초** 만에 `out.mp4`가 생겼습니다. 기본 크기는 480×300으로 작고, 초당 60장, 검은 바탕에 초록 막대 50개였습니다. 영상 길이는 노래와 같은 30초였고 원래 소리도 함께 들어 있었습니다.

**② 유튜브·쇼츠 크기** — `-W 1920 -H 1080 -r 30`으로 유튜브 크기를 적자 **52.3초**, 가로세로를 바꾼 쇼츠용 세로(1080×1920)는 **53.0초** 걸렸습니다. 큰 화면용 영상이 필요하면 크기와 초당 장수를 직접 적어야 합니다.

[이미지: sizes.png | 대체 텍스트: seewav 크기별 결과 그림: 30초 가상 노래로 만든 유튜브 가로 1920×1080 영상과 쇼츠 세로 1080×1920 영상의 실제 화면, 걸린 시간 기본 11.1초·가로 52.3초·세로 53.0초]

**③ 소리 따라 움직이나** — 조용한 3초 지점은 막대가 낮게 깔렸고, 큰 후렴 18초 지점은 막대가 높이 솟았고, 소리가 멈춘 25초 지점은 막대가 사라졌습니다.

[이미지: loudness.png | 대체 텍스트: seewav 소리 따라 바뀌는 막대 그림: 가상 노래 3초 조용한 앞부분은 막대가 낮게 깔리고, 18초 큰 후렴은 막대가 높이 솟고, 25초 소리 멈춤은 막대가 사라진 실제 영상 화면 3장]

**④ 색·막대 개수·두 줄** — `-c 1,0.45,0.1 --white`를 넣자 흰 바탕에 주황 막대가 나왔습니다. `-B 100`은 가는 막대 100개, `-B 20`은 굵은 막대 20개가 됐습니다. `--stereo`를 넣자 왼쪽 소리(멜로디)와 오른쪽 소리(베이스·박자)가 위아래 두 줄로 따로 움직였습니다.

[이미지: style.png | 대체 텍스트: seewav 꾸미기 옵션 그림: 흰 바탕 주황 막대, 가는 막대 100개, 굵은 막대 20개, 왼쪽·오른쪽 소리를 초록·보라 두 줄로 나눈 스테레오 실제 영상 화면 4장]

**⑤ 말소리·일부만·긴 노래** — 가상 말소리 20초를 넣자 말하는 동안에만 막대가 솟고 쉬는 동안에는 가라앉았습니다. `-s 14 -d 10`(14초부터 10초)으로 후렴만 고르자 10초 영상이 8.9초 만에 나왔습니다. 3분 노래는 기본 크기로 60.7초, 유튜브 크기로 5분 16초 걸렸습니다.

> **읽는 법** — 시간은 명령을 입력하고 영상 파일이 다 만들어질 때까지 걸린 전체 시간(클라우드 CPU 4개 기준, 한 번 실행)입니다. 크기가 클수록, 노래가 길수록, 초당 장수가 많을수록 오래 걸리며 내 PC에서는 크게 다를 수 있습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해 본 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">걸린 시간</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">30초 노래 · 옵션 없이</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">480×300 · 초당 60장 · 소리 포함 · 2.12MB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">11.1초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">30초 노래 · 1920×1080 · 초당 30장</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">유튜브 크기 · 2.8MB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">52.3초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">30초 노래 · 1080×1920 · 초당 30장</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쇼츠·릴스 세로 · 2.82MB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">53.0초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">30초 노래 · 1280×720 · 색·막대 개수·두 줄</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모두 성공 · 1.21~4.15MB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">24.6~26.2초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">14초부터 10초만 (<code>-s 14 -d 10</code>)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">10초 영상</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">8.9초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">3분 노래 · 기본 크기 / 1920×1080</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">11.53MB / 15.52MB</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">60.7초 / 5분 16초</td></tr>
</tbody>
</table>

**아쉬운 점** — 파이썬과 ffmpeg를 둘 다 설치해야 하고, 모양은 막대 하나뿐이라 노래 제목이나 그림을 넣을 수 없습니다. 화면이 있는 영상 파일은 넣을 수 없고(`should contain only audio`), 크기를 홀수로 적으면 실패하면서 0바이트 파일이 남았습니다. 같은 이름 결과가 있으면 묻지 않고 덮어썼습니다.

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 seewav 도움말(`seewav -h`)·seewav 코드(ffmpeg·ffprobe를 불러 씀)·PyPI 설치 파일 목록(seewav는 모든 운영체제용 `py3-none-any`, 함께 설치되는 pycairo는 Windows용 `win_amd64` 설치 파일이 올라와 있음)·winget 목록(`Python.Python.3.13`, `Gyan.FFmpeg`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.** 각 단계의 '성공 화면'과 다르게 나오면 아래 '자주 나는 오류'를 보시기 바랍니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3 (시연은 3.13) + seewav 0.1.1</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>ffmpeg</b> (소리를 읽고 영상을 만드는 프로그램, 없으면 seewav가 작동하지 않음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">numpy · pycairo · tqdm 3개 (계산·그림 그리기·진행 막대, 시연 리눅스에서 합쳐 64.3MB)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면 없는 명령어 도구 (명령 프롬프트에서 사용) · GitHub 저장소의 <code>파형영상.bat</code>에 노래 파일을 끌어다 놓아 쓸 수도 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요 (영상 만들기는 인터넷 없이 내 PC 안에서 처리)</td></tr>
</tbody>
</table>

### 1. 파이썬·ffmpeg 설치 (한 번만)
1. 명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13

:: ffmpeg 설치 → 설치 동의를 물으면 Y, "설치 성공"이 나오면 성공
winget install Gyan.FFmpeg
```
- winget이 없다는 말이 나오면: 파이썬은 https://www.python.org/downloads/ 에서 설치 파일을 받아 첫 화면 아래 **`Add python.exe to PATH`에 체크**한 뒤 **Install Now**, ffmpeg는 Microsoft Store에서 '앱 설치 관리자'를 업데이트한 뒤 위 명령을 다시 실행합니다

### 2. seewav 설치
**설치가 끝나면 명령 프롬프트 창을 모두 닫고 새로 엽니다** (새 창에서만 ffmpeg 명령이 보임).
```cmd
:: 파이썬 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: ffmpeg 확인 → 첫 줄이 "ffmpeg version …"으로 시작하면 성공
ffmpeg -version

:: seewav 설치 → 마지막 줄에 "Successfully installed … seewav-0.1.1 …"이 나오면 성공
py -m pip install seewav

:: 설치 확인 → "usage: seewav [-h] [-r RATE] …"로 시작하는 도움말이 나오면 성공
py -m seewav -h
```

### 3. 내 노래로 해 보기
1. 노래·녹음 파일이 있는 폴더를 탐색기로 엽니다
2. 탐색기 **주소창에 `cmd` 입력 → Enter** → 그 폴더에서 명령 창이 열립니다
3. 아래 명령을 붙여넣습니다. **결과는 맨 뒤에 적은 이름(적지 않으면 `out.mp4`)으로 같은 폴더에** 생기고, 원본 노래는 바뀌지 않습니다
```cmd
:: ① 기본: 작은 영상(480×300, 초당 60장) → out.mp4
py -m seewav 노래.mp3

:: ② 유튜브용 가로 1920×1080 (초당 30장) → 유튜브.mp4
py -m seewav -W 1920 -H 1080 -r 30 노래.mp3 유튜브.mp4

:: ③ 쇼츠·릴스용 세로 1080×1920 → 쇼츠.mp4
py -m seewav -W 1080 -H 1920 -r 30 노래.mp3 쇼츠.mp4

:: ④ 색 바꾸기: 주황 막대(빨강,초록,파랑을 0~1로) + 흰 바탕
py -m seewav -W 1280 -H 720 -r 30 -c 1,0.45,0.1 --white 노래.mp3 주황.mp4

:: ⑤ 막대 개수 바꾸기 (기본 50개)
py -m seewav -W 1280 -H 720 -r 30 -B 100 노래.mp3 막대100.mp4

:: ⑥ 왼쪽·오른쪽 소리를 두 줄로 (스테레오 파일만)
py -m seewav -W 1280 -H 720 -r 30 --stereo 노래.wav 두줄.mp4

:: ⑦ 일부만: 14초부터 10초 동안 (후렴만 쇼츠로)
py -m seewav -W 1080 -H 1920 -r 30 -s 14 -d 10 노래.mp3 후렴.mp4

:: ⑧ 파일 이름에 띄어쓰기가 있으면 큰따옴표
py -m seewav "내 노래.mp3" "내 노래 영상.mp4"

:: ⑨ 결과 폴더 열기
explorer .
```
- **같은 이름 결과가 있으면 묻지 않고 덮어씁니다**(시연). 결과 이름을 새로 적으시기 바랍니다
- **가로·세로 크기는 짝수로** 적습니다. 1281처럼 홀수로 적으면 영상이 만들어지지 않았습니다(시연)
- 큰 크기·긴 노래는 시간이 오래 걸리고, 만드는 동안 임시 폴더에 그림 파일이 잔뜩 생깁니다(시연: 3분 노래 1920×1080 → 임시 그림 파일 최대 52.0MB). 다 만들면 저절로 지워집니다
- 화면이 있는 영상 파일(.mp4 등)은 넣을 수 없습니다. ffmpeg로 소리만 먼저 뽑아 넣습니다: `ffmpeg -i 영상.mp4 -vn 소리.m4a`

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
- GitHub 저장소의 [`demo/tools_win/파형영상.bat`](demo/tools_win/파형영상.bat)을 받아 바탕화면 등에 두고, **그 파일 위에 노래·녹음 파일을 끌어다 놓으면** `1 = 유튜브용 가로, 2 = 쇼츠용 세로, 3 = 작은 기본 크기`를 묻습니다
  - 번호를 넣고 Enter → 원본 옆에 `이름_파형.mp4`가 생기고, 다 만들면 그 파일이 있는 폴더가 열립니다 (같은 이름이 있으면 덮어쓸지 먼저 물음)
- 파이썬·ffmpeg·seewav가 없으면 무엇을 설치할지 안내하고 멈춥니다. `seewav` 명령이 안 보이는 경우에도 쓸 수 있게 `py -m seewav`로 실행합니다
- `.bat` 안의 명령(`py -m seewav` 방식과 크기 옵션)은 리눅스에서 같은 옵션으로 확인했고, `.bat` 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬이 설치 안 됨, 또는 예전 명령 창을 그대로 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 닫고 새로 열기 → 그래도 안 되면 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'seewav'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pip가 만든 실행 파일 폴더(Scripts)가 PATH에 없음[추정]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>seewav</code> 대신 <code>py -m seewav</code>로 실행 (시연에서 같은 결과)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>FileNotFoundError: [Errno 2] No such file or directory: 'ffprobe'</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">ffmpeg가 설치 안 됨, 또는 설치 뒤 명령 창을 새로 열지 않음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>winget install Gyan.FFmpeg</code> 뒤 명령 창을 모두 닫고 새로 열기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ValueError: 화면있는영상.mp4 should contain only audio.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면이 있는 영상 파일을 넣음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ffmpeg -i 영상.mp4 -vn 소리.m4a</code>로 소리만 뽑아 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>OSError: 없는노래.mp3 does not exist or is of a wrong type.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파일 이름이 틀렸거나 다른 폴더에서 명령 창을 엶</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>dir</code>로 이름 확인, 탐색기 주소창 <code>cmd</code>로 그 폴더에서 열기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>subprocess.CalledProcessError: Command '['ffmpeg', … returned non-zero exit status 187.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가로·세로 크기를 홀수로 적음 (결과 이름의 파일이 0바이트로 남음)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0바이트 파일을 지우고 1280·1920처럼 짝수로</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>AssertionError: stereo requires stereo audio file</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--stereo</code>를 한쪽 소리(모노) 파일에 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--stereo</code>를 빼기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>OSError: 내 does not exist or is of a wrong type.</code> (시연 문구, <code>내 노래.mp3</code>를 따옴표 없이 적었을 때)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">띄어쓰기 있는 파일 이름을 따옴표 없이 씀 → 앞 낱말만 파일 이름으로 읽힘</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>"내 노래.mp3"</code>처럼 큰따옴표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과 파일이 원래 있던 파일을 덮어씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">seewav는 같은 이름이 있어도 묻지 않음(시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과 이름을 새로 적기, 또는 묻고 진행하는 <code>파형영상.bat</code> 쓰기</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: seewav 지우기 (numpy·pycairo 는 다른 프로그램이 쓸 수 있어 남김)
py -m pip uninstall seewav

:: ffmpeg 지우기 (다른 프로그램이 안 쓸 때만)
winget uninstall Gyan.FFmpeg

:: 파이썬까지 지우기 (winget 으로 설치했을 때)
winget uninstall Python.Python.3.13
```
- 설치 파일로 파이썬을 설치했다면 `설정` → `앱` → `설치된 앱`에서 Python을 찾아 제거합니다. 만든 영상은 지워지지 않습니다

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">옵션</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>노래파일 결과.mp4</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">넣을 소리 · 결과 이름 (결과를 빼면 <code>out.mp4</code>)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-W 가로 -H 세로</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">영상 크기 (기본 480×300, 짝수로)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-r 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">초당 장수 (기본 60, 30이면 만드는 시간이 줄어듦)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-c 빨강,초록,파랑</code> · <code>--white</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">막대 색(0~1, 예: <code>1,0.45,0.1</code> 주황) · 흰 바탕 (기본 검은 바탕)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-B 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한 화면의 막대 개수 (기본 50)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--stereo</code> · <code>-c2 색</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">왼쪽·오른쪽 소리를 두 줄로 · 둘째 줄 색</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-s 초</code> · <code>-d 초</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">시작 위치 · 길이 (노래 일부만)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-T 초</code> · <code>-S 숫자</code> · <code>-O 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한 화면에 보여 줄 소리 길이(기본 0.4초) · 막대가 바뀌는 빠르기(기본 4) · 반응 정도(기본 4)</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **직접 만든 노래를 유튜브에** → 화면 대신 막대 영상 (`-W 1920 -H 1080 -r 30`)
- **팟캐스트·낭독을 쇼츠·릴스로** → 세로 영상 (`-W 1080 -H 1920 -r 30`)
- **후렴만 미리 듣기** → `-s 시작초 -d 길이초`로 일부만

## 6. 자주 묻는 질문
**Q. 무료입니까?**
**A.** 무료입니다. Unlicense(저작권을 내려놓은 공개 라이선스)라 상업적으로도 쓸 수 있습니다. 함께 쓰는 ffmpeg도 무료입니다.

**Q. ffmpeg 없이도 됩니까?**
**A.** 안 됩니다. 시연에서 ffmpeg를 찾지 못하게 하자 `FileNotFoundError: … 'ffprobe'` 오류가 나며 멈췄습니다. `winget install Gyan.FFmpeg`로 먼저 설치하시기 바랍니다.

**Q. 노래 제목이나 앨범 그림을 넣을 수 있습니까?**
**A.** seewav 옵션에는 없습니다. 바꿀 수 있는 것은 크기·초당 장수·막대 색·흰 바탕·막대 개수·두 줄·구간입니다. 글자나 그림은 영상 편집 프로그램에서 따로 얹어야 합니다.

**Q. 영상 파일(mp4)에서 바로 만들 수 있습니까?**
**A.** 화면이 있는 영상 파일은 `should contain only audio` 오류가 났습니다. `ffmpeg -i 영상.mp4 -vn 소리.m4a`로 소리만 뽑아 넣으시기 바랍니다.

**Q. 오래 걸립니까?**
**A.** 시연(클라우드 CPU 4개)에서 30초 노래가 유튜브 크기로 52.3초, 3분 노래는 5분 16초 걸렸습니다. 초당 장수를 30으로 줄이면(`-r 30`) 기본값 60보다 그릴 장수가 절반이 됩니다.

**Q. 화면이 있는 프로그램입니까?**
**A.** 명령 창에서 쓰는 도구입니다. 노래 파일을 끌어다 놓는 `.bat` 파일을 함께 올려 두었습니다.

## 마무리
seewav는 소리 크기만큼 막대가 솟는 "음악 분수" 같은 무료 프로그램입니다. 시연에서 30초 가상 노래가 유튜브 크기로 52.3초, 쇼츠 세로로 53.0초 만에 원래 소리가 든 영상이 됐습니다. ffmpeg를 따로 설치해야 하고 모양은 막대 하나뿐이라는 점, 그리고 내 노래나 허락받은 소리만 써야 한다는 점을 기억하시기 바랍니다. 명령어와 시연 코드는 GitHub 저장소 https://github.com/codekimmy/daily-github-pick/tree/main/2026-11-29-seewav 에 있습니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-11-29에 클라우드 작업 공간(리눅스)에서 코드로 합성한 가상 노래·가상 말소리로 자동 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·CPU·파이썬 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 seewav 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(Unlicense)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 원본 소리 파일은 따로 보관하고 결과 영상을 직접 확인한 뒤 올리시기 바랍니다. 다른 사람의 노래·녹음은 저작권자의 허락 없이 영상으로 만들어 올리지 마시기 바랍니다.

---
**태그**: seewav, 시웨이브, 오디오비주얼라이저, 음악영상만들기, 노래유튜브업로드, 팟캐스트쇼츠, 파형영상, 파이썬프로그램, 무료프로그램, 오픈소스, 깃허브추천
