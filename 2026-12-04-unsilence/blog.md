<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → unsilence 썸네일: 칠판에 쓰는 장면이 담긴 가상 강의 화면 옆에 원본 99.6초 구간 막대와 결과 50.9초 막대, 48.9% 짧게 도장, '조용한 곳만 6배 빨리 감기' 글자
compare.png → unsilence 원본·결과 비교 그림: 칠판에 쓰는 장면이 담긴 가상 강의 원본과 결과 화면, 말소리 초록·조용함 회색 구간 막대가 99.6초에서 50.9초로 줄어든 모습, 조용한 구간 11곳 59.6초·처리 7.6초
speed.png → unsilence 속도 조합 그림: 기본 50.9초, 몰아보기 말 1.25배 조용함 8배 41.1초, 조용함 20배 44.7초, 가상 팟캐스트 mp3 -ao 29.1초를 구간 막대로 비교한 결과 그림
noise.png → unsilence 선풍기 잡음 그림: 0.1초마다 소리 최고점 그래프에서 기본 기준 -35 dB는 잡음까지 모두 말소리로 보고, 기준 -20 dB는 말소리만 초록으로 나눈 모습, 기본 99.6초 그대로·-25 dB 92.3초·-20 dB 50.8초
terminal.gif → unsilence 터미널 시연: 버전 1.0.9 확인 → 99.6초 가상 강의를 조용한 곳만 6배로 빨리 감아 50.8초 결과 → 50.6초 가상 팟캐스트 mp3를 -ao로 29.0초로 → 예제 파일이 소리 없는 영상을 미리 건너뛰는 순으로 바뀌는 명령 창 화면
-->
# unsilence란? 강의·회의 녹화에서 조용한 곳만 빨리 감는 무료 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 영상·녹음에서 말소리는 보통 속도로 두고, 조용한 곳만 6배 빨리 감은 새 파일을 만들어 주는 무료 파이썬 도구입니다. 99.6초짜리 가상 강의가 7.6초 만에 50.9초로 줄었습니다.
> ⭐ 595 (2026-12-04 확인) · 무료 오픈소스 · MIT 라이선스

> **일반인 쓸모 ★★★½☆ (3.5)** — 칠판에 글씨를 쓰는 조용한 시간이 절반을 넘는 가상 강의를 넣자, 말은 그대로이고 칠판 장면은 빠르게 지나가는 50.9초짜리 영상이 나왔습니다. 강의·회의 녹화를 다시 볼 일은 자주 있지만, 파이썬과 ffmpeg를 설치하는 명령어 도구이고, setuptools를 따로 설치해야 하며, 잡음이 깔린 녹음은 기준을 직접 바꿔야 해서 별 세 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. **온라인 강의 녹화**에서 판서·자료 넘기는 시간만 빨리 지나가게 만든다
> 2. **회의·팟캐스트 녹음**의 긴 침묵을 줄여 다시 듣는 시간을 아낀다
> 3. 말 1.25배·조용한 곳 8배로 **몰아보기 영상**을 만든다

[이미지: thumbnail.jpg | 대체 텍스트: unsilence 썸네일: 칠판에 쓰는 장면이 담긴 가상 강의 화면 옆에 원본 99.6초 구간 막대와 결과 50.9초 막대, 48.9% 짧게 도장, '조용한 곳만 6배 빨리 감기' 글자]

## 목차
1. unsilence란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. unsilence란 무엇입니까?
unsilence(언사일런스)는 영상·소리 파일에서 조용한 곳만 빠르게 재생되는 새 파일을 만들어 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. 2020년에 개인 개발자가 공개했고, GitHub 별은 595개, 최신 버전은 2022-11-03에 PyPI에 올라온 1.0.9입니다.

unsilence는 소리 크기를 살펴 말소리가 나는 곳과 조용한 곳을 나눕니다. 그다음 말소리는 원래 속도로, 조용한 곳은 6배 빠르게 이어 붙입니다. 조용한 곳을 잘라 내지 않으므로, 말없이 칠판에 쓰는 장면도 빠르게 지나갈 뿐 화면에 남습니다. 명령어로 쓰는 도구라서, 명령어 없이 영상을 끌어다 놓아 쓰는 **.bat 파일과 예제 파일(조용한곳빨리감기.py)**을 이 채널 GitHub 저장소에 함께 올려 두었습니다.

## 2. 비유로 쉽게 이해하기
unsilence는 **조용하면 빨리 감는 리모컨**입니다.

- **▶ 말소리가 들리면 보통 속도**: 선생님이 말하는 곳은 원래 속도 그대로 재생합니다
- **⏩ 조용해지면 빨리 감기**: 리모컨이 저절로 빨리 감기를 눌러 조용한 곳을 6배로 지나갑니다
- **잘라 내지 않음**: 빨리 감기일 뿐이라 칠판에 쓴 글씨는 화면에 남습니다
- **'조용함'을 알아채는 기준**: 소리가 -35 dB보다 작으면 조용하다고 봅니다. 선풍기 소리가 계속 깔리면 리모컨이 '조용함'을 알아채지 못해 기준을 올려야 합니다

## 3. 실제 화면으로 보기
아래는 2026-12-04에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13, ffmpeg 6.1.1)에서 unsilence 1.0.9를 자동 실행한 결과입니다. 영상·소리는 모두 합성 목소리로 만든 **시연용 가상 자료**(분리수거 강의 99.6초, 두 사람 팟캐스트 50.6초 등)입니다. 강의 화면 오른쪽 위에는 '원본 시계'를 넣어 빨리 감은 곳이 보이게 했습니다.

> **읽는 법** — '처리 시간'은 명령을 넣고 결과 파일이 다 만들어질 때까지 걸린 시간입니다. 줄어든 비율 = 1 − 결과 길이 ÷ 원본 길이입니다. dB(데시벨)는 소리 크기로, 0 dB가 가장 큰 소리이고 마이너스 숫자가 클수록 작은 소리입니다. 그래서 `-sl -20`은 기본 -35보다 '조용함' 기준이 높습니다. 내 PC에서는 시간이 다를 수 있습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">시연</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">① 가상 강의 (기본)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">조용한 구간 <b>11곳·59.6초</b>를 찾음 → <b>99.6초 → 50.9초 (48.9% 줄어듦)</b> · 처리 <b>7.6초</b> · 칠판 장면은 빠르게 남음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">② 몰아보기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">말 1.25배·조용함 8배 → <b>41.1초</b> · 조용함 20배 → <b>44.7초</b> · <code>-sv 0</code>은 조용한 곳 소리만 끔(길이 50.9초)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">③ 팟캐스트 mp3</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-ao</code> → <b>50.6초 → 29.1초</b> · <b>1.0초</b> · <code>-ao</code>를 빼면 3분을 기다려도 끝나지 않음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">④ 선풍기 잡음 강의</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">기본값 → <b>99.6초 그대로 (0%)</b> · <code>-sl -25</code> → 92.3초 · <b><code>-sl -20</code> → 50.8초</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑤ 10분 강의</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">597.6초 → <b>306.5초</b> · 처리 <b>37.9초</b> · <code>-t 4</code> → <b>31.6초</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑥ 주의</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">소리 없는 영상 → 오류 없이 멈춤 · 오류가 나도 종료 코드 0 · setuptools 없으면 <code>pkg_resources</code> 오류</td></tr>
</tbody>
</table>

[이미지: compare.png | 대체 텍스트: unsilence 원본·결과 비교 그림: 칠판에 쓰는 장면이 담긴 가상 강의 원본과 결과 화면, 말소리 초록·조용함 회색 구간 막대가 99.6초에서 50.9초로 줄어든 모습, 조용한 구간 11곳 59.6초·처리 7.6초]

말소리(초록)는 길이가 그대로이고, 조용한 곳(회색)만 6분의 1로 줄었습니다. 결과 영상에서 칠판에 쓰는 동안에는 오른쪽 위 원본 시계가 빠르게 돌아갑니다.

[이미지: speed.png | 대체 텍스트: unsilence 속도 조합 그림: 기본 50.9초, 몰아보기 말 1.25배 조용함 8배 41.1초, 조용함 20배 44.7초, 가상 팟캐스트 mp3 -ao 29.1초를 구간 막대로 비교한 결과 그림]

[이미지: noise.png | 대체 텍스트: unsilence 선풍기 잡음 그림: 0.1초마다 소리 최고점 그래프에서 기본 기준 -35 dB는 잡음까지 모두 말소리로 보고, 기준 -20 dB는 말소리만 초록으로 나눈 모습, 기본 99.6초 그대로·-25 dB 92.3초·-20 dB 50.8초]

선풍기 잡음 강의는 조용한 곳의 소리 최고점이 약 -26 dB로, 기본 기준 -35 dB보다 커서 전체를 말소리로 봤습니다. 기준을 -20 dB로 올리자 잡음 없는 강의와 같은 11곳을 찾았습니다.

[이미지: terminal.gif | 대체 텍스트: unsilence 터미널 시연: 버전 1.0.9 확인 → 99.6초 가상 강의를 조용한 곳만 6배로 빨리 감아 50.8초 결과 → 50.6초 가상 팟캐스트 mp3를 -ao로 29.0초로 → 예제 파일이 소리 없는 영상을 미리 건너뛰는 순으로 바뀌는 명령 창 화면]

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 방법은 unsilence 도움말·공식 README·PyPI 설치 파일 목록(모든 운영체제용)·winget 목록을 바탕으로 정리했습니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.**

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3 (시연은 3.13) + unsilence 1.0.9 + setuptools 80 아래 버전</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>ffmpeg</b> (영상·소리를 읽고 만드는 프로그램)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">rich 등 4개 (진행 막대·표를 그리는 프로그램, 가상환경 전체 22.3MB)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령어 도구 · 끌어다 놓는 .bat 파일로도 사용</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요</td></tr>
</tbody>
</table>

### 1. 파이썬·ffmpeg 설치 (한 번만)
`윈도우 키` → `cmd` 입력 → Enter로 명령 프롬프트를 엽니다.
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13

:: ffmpeg 설치 → 설치 동의를 물으면 Y, "설치 성공"이 나오면 성공
winget install Gyan.FFmpeg
```
winget이 없다는 말이 나오면 파이썬은 python.org에서 설치 파일을 받아 **`Add python.exe to PATH`에 체크**한 뒤 설치하고, ffmpeg는 Microsoft Store에서 '앱 설치 관리자'를 업데이트한 뒤 위 명령을 다시 실행합니다.

### 2. unsilence 설치
**설치가 끝나면 명령 프롬프트 창을 모두 닫고 새로 엽니다.**
```cmd
:: 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: ffmpeg 확인 → 첫 줄이 "ffmpeg version …"이면 성공
ffmpeg -version

:: unsilence + setuptools(80 아래) 설치 → "Successfully installed … unsilence-1.0.9 …"가 나오면 성공
py -m pip install unsilence "setuptools<80"

:: 설치 확인 → "usage: unsilence [-h] [-ao] …" 도움말이 나오면 성공 (SyntaxWarning 경고 줄은 나와도 됨)
py -m unsilence -h
```
`"setuptools<80"`은 큰따옴표까지 그대로 붙여 넣습니다. setuptools를 빼면 시연에서는 `No module named 'pkg_resources'` 오류가 나고 실행되지 않았습니다.

### 3. 내 영상으로 해 보기
탐색기에서 영상이 있는 폴더를 열고 **주소창에 `cmd` 입력 → Enter**로 그 폴더에서 명령 창을 엽니다. 결과는 두 번째로 적은 이름으로 같은 폴더에 생기고, 원본은 바뀌지 않습니다.
```cmd
:: ① 기본: 말은 그대로, 조용한 곳 6배 → 결과.mp4
py -m unsilence 강의.mp4 결과.mp4

:: ② 몰아보기: 말 1.25배, 조용한 곳 8배
py -m unsilence 강의.mp4 몰아보기.mp4 -as 1.25 -ss 8

:: ③ 녹음 파일은 -ao 를 꼭 붙임 (빼면 멈춤)
py -m unsilence 회의녹음.mp3 회의녹음_빠르게.mp3 -ao

:: ④ 선풍기·에어컨 소리가 깔린 녹음: 기준을 -20 dB로
py -m unsilence 강의.mp4 결과.mp4 -sl -20

:: ⑤ 띄어쓰기 있는 이름은 큰따옴표
py -m unsilence "내 강의.mp4" "내 강의 빠르게.mp4"

:: ⑥ 결과 폴더 열기
explorer .
```
같은 이름 결과가 있으면 `File already exists. Overwrite?`를 묻습니다(`-y`면 묻지 않고 덮어씀). **소리 없는 영상을 넣거나 녹음 파일에 `-ao`를 빠뜨리면 멈춰 끝나지 않으니**, 1분이 지나도 진행 막대가 그대로면 `Ctrl + C`로 멈춥니다.

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
이 채널 GitHub 저장소 `2026-12-04-unsilence/demo/tools_win/` 폴더의 **`조용한곳빨리감기.bat`과 `조용한곳빨리감기.py`를 같은 폴더에** 받아 두고, .bat 파일 위에 영상·녹음 파일(여러 개·폴더도 됨)을 끌어다 놓습니다. `1 = 기본, 2 = 몰아보기, 3 = 잡음이 깔린 녹음` 가운데 번호를 넣으면 원본 옆에 `이름_빨리감기.mp4`가 생깁니다.

- 같은 이름이 있으면 `(2)`를 붙여 **덮어쓰지 않습니다**
- 녹음 파일은 `-ao`를 저절로 붙이고, 소리 없는 영상은 건너뛰어 멈추지 않게 합니다
- 예제 파일은 리눅스에서 같은 방식으로 확인했고(강의 99.6 → 50.8초, 소리 없는 영상 건너뜀), .bat 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 미설치 또는 예전 명령 창</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 새로 열기 → 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'unsilence'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">실행 파일 폴더가 PATH에 없음[추정]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m unsilence</code>로 실행</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ModuleNotFoundError: No module named 'pkg_resources'</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">setuptools 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install "setuptools&lt;80"</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>FileNotFoundError: File does not exist</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파일 이름이 틀림·다른 폴더</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>dir</code>로 이름 확인, 주소창 <code>cmd</code>로 그 폴더에서 열기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Calculating Intervals…</code>에서 멈춤 (시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">녹음 파일에 <code>-ao</code> 빠짐, 소리 없는 영상</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Ctrl + C</code> → <code>-ao</code> 붙이기, 소리 없는 영상은 쓸 수 없음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과 길이가 거의 같음 (시연: 잡음 강의 0%)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">잡음이 기준 -35 dB보다 큼</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-sl -25</code> → <code>-sl -20</code>처럼 올리기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>File already exists. Overwrite?</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 이름 결과가 있음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>y</code>·<code>n</code> 또는 새 이름</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: unsilence 지우기
py -m pip uninstall unsilence

:: ffmpeg 지우기 (다른 프로그램이 안 쓸 때만)
winget uninstall Gyan.FFmpeg
```

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">옵션</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-ss 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">조용한 곳 배속 (기본 6)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-as 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">말하는 곳 배속 (기본 1)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-sl 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">조용함 기준 dB (기본 -35, 잡음이 깔리면 -20처럼 올림)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-sv 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">조용한 곳 소리 크기 (기본 0.5, 0이면 끔)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-ao</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">소리만 만듦 (녹음 파일이면 꼭)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-t 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">동시 작업 수 (기본 2)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-y</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 이름 결과를 묻지 않고 덮어씀</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **온라인 강의 녹화**: 판서·자료 넘기는 시간만 빨리 지나가게 해 복습 시간을 줄일 수 있습니다
- **회의·팟캐스트 녹음**: 머뭇거림과 긴 침묵을 줄여 다시 듣는 시간을 아낄 수 있습니다
- **게임·작업 과정 녹화**: 말없이 기다리는 시간을 빠르게 넘긴 영상을 만들 수 있습니다

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. unsilence는 MIT 라이선스라 무료이고, 회사 일에도 쓸 수 있습니다. ffmpeg도 무료입니다.

**Q. 조용한 곳을 아예 잘라 낼 수는 없습니까?**
A. unsilence는 빨리 감기만 합니다. `-ss 20`처럼 배속을 크게 올리면 거의 지나가 버립니다(시연 44.7초). 아예 잘라 내려면 다른 도구(이 채널 Day 3의 auto-editor)를 쓰시기 바랍니다.

**Q. 한국어 강의도 됩니까?**
A. unsilence는 말의 뜻이 아니라 소리 크기만 봅니다. 시연의 한국어 합성 목소리 강의에서 열 문장이 모두 '말소리'로 남았습니다. 실제 사람 목소리·마이크에서는 결과가 다를 수 있습니다.

**Q. 영상이 인터넷으로 나갑니까?**
A. 아닙니다. 내 PC 안에서 ffmpeg로 처리합니다. 인터넷은 설치할 때만 필요합니다.

## 마무리
unsilence는 '다시 보기는 해야 하는데 조용한 시간이 아까운' 강의·회의 녹화를 빠르게 훑게 해 주는 무료 도구입니다. 끌어다 놓는 .bat으로 기본값부터 해 보시고, 잡음이 깔린 녹음은 3번(잡음)으로 다시 해 보시기 바랍니다. 예제 파일과 시연 코드는 이 채널 GitHub 저장소(codekimmy/daily-github-pick)의 `2026-12-04-unsilence` 폴더에 있습니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-04에 클라우드 작업 공간(리눅스)에서 합성 목소리로 만든 가상 강의·가상 팟캐스트로 자동 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·CPU·파이썬·ffmpeg 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 unsilence 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 원본 영상은 따로 보관하고, 결과 영상에서 빠르게 지나간 부분에 놓친 내용이 없는지 꼭 확인하시기 바랍니다. 다른 사람의 강의·녹음은 허락 없이 편집해 올리지 마시기 바랍니다.

---
**태그**: unsilence, 무음 구간 빨리 감기, 강의 영상 배속, 녹음 침묵 줄이기, 영상 편집 자동화, 무료 프로그램, 파이썬, ffmpeg, 오픈소스, 오늘의 오픈소스
