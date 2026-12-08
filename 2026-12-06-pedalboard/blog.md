<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → pedalboard 썸네일: 원본 가상 목소리 소리 모양과 다람쥐 효과를 건 146.5Hz 소리 모양 카드, 빨간 다람쥐 페달, 0.67초 도장, '내 목소리에 효과 페달 8개' 글자
effects.png → pedalboard 효과 8가지 그림: 가상 목소리 21.8초에 동굴·메아리·전화기·라디오·다람쥐·굵은목소리·로봇·다듬기 효과를 건 결과 소리 모양 8개와 처리 시간 0.03~0.67초
pitch.png → pedalboard 목소리 높이 그림: 원본 96.5Hz, 다람쥐 효과 146.5Hz, 굵은목소리 효과 75.0Hz의 높이 점 그래프와 세 파일 모두 길이 21.8초 그대로라는 알약
phone.png → pedalboard 전화기 효과 그림: 낮은 소리부터 높은 소리까지 28칸 막대에서 원본은 3.4kHz 위 막대가 남아 있고 전화기 효과는 사라져, 높은 소리 비율 2.57%가 0.09%로 줄어든 결과 그림
reverb.png → pedalboard 울림 끊김 그림: 원본 가상 목소리, pedalboard에 그냥 넣어 21.8초에서 빨간 선으로 잘린 동굴 효과, 예제 파일로 뒤에 3초를 붙여 주황 끝 울림까지 남은 24.6초 동굴 효과의 소리 모양 비교
terminal.gif → pedalboard 터미널 시연: 버전 0.9.26 확인 → 예제 파일로 가상 목소리 21.8초에 동굴·전화기·다람쥐·다듬기 효과를 적용해 파일 4개 생성 → 1.5배 빠르게 14.5초 → mp3를 메아리 mp3로 저장 → m4a 읽기 실패 순으로 바뀌는 명령 창 화면
-->
# pedalboard란? 내 녹음을 동굴·전화기·다람쥐 목소리로 바꾸는 Spotify의 무료 소리 효과 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 녹음 파일에 울림·메아리·목소리 높이·소리 크기 같은 효과를 거는 무료 파이썬 프로그램입니다. 가상 목소리 21.8초에 효과 8가지를 걸자 효과 하나에 0.03~0.67초가 걸렸고, 60분 녹음 다듬기도 8.3초였습니다.
> ⭐ 약 6.4천 (GitHub 페이지 표시) · 무료 오픈소스 · GPL-3.0 라이선스 · 만든 곳 Spotify

> **일반인 쓸모 ★★★☆☆ (3)** — 효과가 빠르고 mp3도 바로 읽지만, 명령어도 화면 프로그램도 없어 예제 파일이나 코드가 필요하고, 영상·녹음을 만드는 사람이 아니면 쓸 일이 가끔이라 별 세 개입니다.
> **이걸로 할 수 있는 것**
> 1. **영상 내레이션·팟캐스트 녹음**의 크기를 고르게 다듬는다
> 2. **숏폼·게임 영상**에 다람쥐 목소리·전화기 소리·동굴 울림을 넣는다
> 3. **강의·외국어 듣기 녹음**을 목소리 높이는 그대로 두고 1.5배 빠르게 만든다

[이미지: thumbnail.jpg | 대체 텍스트: pedalboard 썸네일: 원본 가상 목소리 소리 모양과 다람쥐 효과를 건 146.5Hz 소리 모양 카드, 빨간 다람쥐 페달, 0.67초 도장, '내 목소리에 효과 페달 8개' 글자]

## 목차
1. pedalboard란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. pedalboard란 무엇입니까?
pedalboard(페달보드)는 음악 서비스 Spotify가 공개한 소리 효과 프로그램입니다. 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)이고, wav·mp3 파일을 바로 읽고 저장합니다. 그래픽카드 없이도 빠르게 처리합니다.

다만 pedalboard에는 명령어도 화면도 없습니다. 파이썬 코드로 쓰는 프로그램이라, 이 채널이 효과 이름만 골라 쓰는 예제 파일 `소리효과.py`와 끌어다 놓는 `소리효과.bat`을 만들었습니다.

## 2. 비유로 쉽게 이해하기
pedalboard는 **소리 효과 페달 발판**입니다. 기타 연주자가 발로 밟는 효과 페달을 한 줄로 늘어놓은 판에서 이름을 따왔습니다.

- **녹음을 꽂음**: wav·mp3 파일을 발판 맨 앞에 꽂습니다
- **페달을 차례로 지나감**: 울림, 높이, 크기 같은 페달을 지나갈 때마다 소리가 바뀝니다
- **페달 묶음 = 효과 이름**: 예제 파일의 '전화기'는 낮은 소리 자르기 → 높은 소리 자르기 → 휴대폰 압축 → 크기 키우기 페달 네 개를 이은 묶음입니다
- **결과를 녹음**: 다 지나간 소리를 새 파일로 저장합니다. 원본 파일은 바뀌지 않습니다

## 3. 실제 화면으로 보기
아래는 2026-12-06에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 pedalboard 0.9.26을 자동 실행한 결과입니다. 목소리와 기타 소리는 모두 시연용 가상 자료입니다.

> **읽는 법** — '목소리 높이'는 목소리의 기본 높이(Hz)이고, 숫자가 클수록 높은 목소리입니다. 'dB(데시벨)'은 0이 가장 큰 소리이고 마이너스는 값에 붙는 부호입니다. 평균 크기 -24.7 → -19.1dB는 **5.6dB 커졌다**는 뜻입니다. 어떻게 들리는지는 숫자로 잴 수 없으므로 직접 들어 보고 고르시기 바랍니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">효과 (가상 목소리 21.8초)</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">처리 시간</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">동굴</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.07초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">끝 울림까지 24.6초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">메아리</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.03초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.35초마다 되돌아옴 · 23.1초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">전화기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.19초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">3.4kHz 위 높은 소리 2.57% → 0.09%</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">다람쥐 (+7음)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.67초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">목소리 높이 96.5 → 146.5Hz · 길이 그대로</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">굵은목소리 (−5음)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.48초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">75.0Hz · 길이 그대로</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">다듬기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.05초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">평균 크기 5.6dB 커짐</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">1.5배 빠르게</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.65초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">21.8 → 14.5초 · 높이 98.2Hz</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">60분 녹음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">다듬기 8.3초 · 동굴 7.4초 · 다람쥐 103.3초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">317.5MB wav</td></tr>
</tbody>
</table>

[이미지: effects.png | 대체 텍스트: pedalboard 효과 8가지 그림: 가상 목소리 21.8초에 동굴·메아리·전화기·라디오·다람쥐·굵은목소리·로봇·다듬기 효과를 건 결과 소리 모양 8개와 처리 시간 0.03~0.67초]

효과 8가지 모두 1초 안에 끝났습니다. 목소리 높이를 바꾸는 다람쥐·굵은목소리·로봇이 다른 효과보다 오래 걸렸습니다.

[이미지: pitch.png | 대체 텍스트: pedalboard 목소리 높이 그림: 원본 96.5Hz, 다람쥐 효과 146.5Hz, 굵은목소리 효과 75.0Hz의 높이 점 그래프와 세 파일 모두 길이 21.8초 그대로라는 알약]

[이미지: phone.png | 대체 텍스트: pedalboard 전화기 효과 그림: 낮은 소리부터 높은 소리까지 28칸 막대에서 원본은 3.4kHz 위 막대가 남아 있고 전화기 효과는 사라져, 높은 소리 비율 2.57%가 0.09%로 줄어든 결과 그림]

전화기 효과는 옛 휴대폰이 쓰던 압축 방식(GSM)을 그대로 거칩니다. 그래서 3.4kHz 위 높은 소리가 거의 사라졌습니다.

[이미지: reverb.png | 대체 텍스트: pedalboard 울림 끊김 그림: 원본 가상 목소리, pedalboard에 그냥 넣어 21.8초에서 빨간 선으로 잘린 동굴 효과, 예제 파일로 뒤에 3초를 붙여 주황 끝 울림까지 남은 24.6초 동굴 효과의 소리 모양 비교]

pedalboard에 울림 효과를 그냥 걸면 결과 길이가 원본과 같은 21.8초라서, 마지막 울림이 들리는 중에 잘렸습니다. 예제 파일은 뒤에 조용한 3초를 붙여 처리해 끝 울림까지 남깁니다.

[이미지: terminal.gif | 대체 텍스트: pedalboard 터미널 시연: 버전 0.9.26 확인 → 예제 파일로 가상 목소리 21.8초에 동굴·전화기·다람쥐·다듬기 효과를 적용해 파일 4개 생성 → 1.5배 빠르게 14.5초 → mp3를 메아리 mp3로 저장 → m4a 읽기 실패 순으로 바뀌는 명령 창 화면]

mp3는 바로 읽고 mp3로 저장했지만(297.9KB, 같은 결과 wav는 2,120.3KB), 휴대폰 녹음에 많은 m4a 파일은 리눅스에서 읽지 못했습니다.

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 공식 README(지원 운영체제에 Windows amd64)·PyPI 설치 파일 목록(`pedalboard-0.9.26-cp313-cp313-win_amd64.whl` 등 파이썬 3.10~3.15용 Windows 64비트 파일)·winget 목록(`Python.Python.3.13`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.** 각 단계의 '성공 화면'과 다르게 나오면 아래 '자주 나는 오류'를 보시기 바랍니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 <b>64비트</b> (PyPI에 64비트용 파일만 있음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3.10 이상 (시연은 3.13) + pedalboard 0.9.26</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (mp3 읽기·저장도 pedalboard 안에 들어 있음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">numpy 1개, pedalboard와 합쳐 약 75MB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면·명령어가 없는 파이썬 프로그램 · GitHub 저장소의 <code>소리효과.bat</code>에 녹음 파일을 끌어다 놓고 번호만 골라 쓸 수 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요 (소리는 내 PC 안에서 처리)</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
1. 명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
- winget이 없다는 말이 나오면: https://www.python.org/downloads/ 에서 설치 파일을 받아 첫 화면 아래 **`Add python.exe to PATH`에 체크**한 뒤 **Install Now**

### 2. pedalboard 설치
**설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 파이썬 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: pedalboard 설치 → 마지막 줄에 "Successfully installed numpy-… pedalboard-0.9.26"이 나오면 성공
py -m pip install pedalboard

:: 설치 확인 → "0.9.26"이 나오면 성공
py -c "import pedalboard; print(pedalboard.__version__)"
```

### 3. 내 녹음에 효과 적용해 보기
1. GitHub 저장소의 [`demo/tools_win/소리효과.py`](demo/tools_win/소리효과.py)를 받아 녹음 파일이 있는 폴더(예: 바탕화면의 `녹음` 폴더)에 둡니다
2. 탐색기에서 그 폴더를 열고 **주소창에 `cmd` 입력 → Enter** → 그 폴더에서 명령 창이 열립니다
3. 아래 명령을 붙여 넣습니다. **결과는 원본과 같은 폴더에 `원래이름_효과.wav`** 로 생기고, **원본 파일은 바뀌지 않습니다**. 파일 이름에 띄어쓰기가 있으면 `"내 녹음.wav"`처럼 큰따옴표로 감쌉니다
```cmd
:: ① 효과 이름 보기
py 소리효과.py --목록

:: ② 동굴 울림 → 내녹음_동굴.wav
py 소리효과.py 내녹음.wav 동굴

:: ③ 효과 여러 개를 한 번에 (효과마다 파일 하나씩)
py 소리효과.py 내녹음.wav 다람쥐 굵은목소리 전화기 로봇

:: ④ 팟캐스트·내레이션 크기 다듬기 → mp3로 저장
py 소리효과.py 내녹음.mp3 다듬기 --mp3

:: ⑤ 목소리 높이는 그대로 1.5배 빠르게 → 내녹음_원래대로_1.5배.wav
py 소리효과.py 내녹음.wav 원래대로 --속도 1.5

:: ⑥ 결과 폴더 열기
explorer .
```
- 같은 이름 결과가 있으면 `(2)`를 붙여 새로 만들고 **덮어쓰지 않습니다**
- 효과 이름: 동굴 · 메아리 · 전화기 · 라디오 · 다람쥐 · 굵은목소리 · 로봇 · 다듬기 · 기타록 · 원래대로(--속도와 함께)
- 읽는 파일: wav · mp3 · flac · ogg. 휴대폰 녹음에 많은 **m4a는 리눅스 시연에서 읽지 못했습니다.** 공식 README에는 운영체제에 따라 AAC 등을 더 읽는다고 적혀 있어 Windows에서는 읽힐 수도 있습니다[확인 필요]. 안 되면 wav·mp3로 바꿔 넣으시기 바랍니다
- 효과 세기(울림 크기, 높이 몇 음 등)를 바꾸려면 예제 파일 위쪽 `PRESETS` 줄의 숫자를 고칩니다(예: `PitchShift(semitones=7)`의 7)

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
- GitHub 저장소의 [`demo/tools_win/소리효과.bat`](demo/tools_win/소리효과.bat)과 [`소리효과.py`](demo/tools_win/소리효과.py)를 **같은 폴더에** 받아 두고, **녹음 파일을 마우스로 끌어 .bat 파일 위에 놓으면** 번호 목록(1 동굴 · 2 메아리 · 3 전화기 · 4 라디오 · 5 다람쥐 · 6 굵은목소리 · 7 로봇 · 8 다듬기 · 9 1.5배 빠르게)이 나옵니다
  - 번호를 넣고 Enter → **녹음 파일이 있는 폴더**에 결과가 생기고 그 폴더가 열립니다
- 파이썬이나 pedalboard가 없으면 무엇을 설치할지 안내하고 멈춥니다
- `.py` 예제 파일은 리눅스에서 같은 옵션으로 확인했고(효과 8가지, 1.5배, mp3 저장, 같은 이름 `(2)`, 60분 녹음), `.bat` 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬이 설치 안 됨, 또는 예전 명령 창을 그대로 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 닫고 새로 열기 → 그래도 안 되면 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>pedalboard가 설치되어 있지 않습니다.</code> (예제 파일 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pedalboard 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install pedalboard</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>No module named pedalboard.__main__</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pedalboard에는 명령어가 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일 <code>py 소리효과.py 파일 효과이름</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>소리 파일을 읽지 못했습니다 (… does not seem to contain audio data in a known or supported format.)</code> (시연 문구, m4a)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그 운영체제에서 읽지 못하는 파일 종류</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">wav·mp3로 바꿔 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>없는 효과 이름: 동굴소리 → py 소리효과.py --목록 으로 확인</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">효과 이름 오타</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--목록</code>으로 이름 확인</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ERROR: No matching distribution found for pedalboard</code> [추정: pip 문구]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">32비트 파이썬이거나 파이썬 3.9 이하</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">64비트 파이썬 3.10 이상으로 다시 설치</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">울림 끝이 뚝 끊김 (직접 코드를 쓸 때, 시연)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pedalboard는 결과 길이를 원본과 같게 만듦</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원본 뒤에 조용한 시간을 붙여 처리(예제 파일은 자동)</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: pedalboard 지우기 (numpy는 다른 프로그램이 쓸 수 있어 남김)
py -m pip uninstall pedalboard

:: 파이썬까지 지우기 (winget 으로 설치했을 때)
winget uninstall Python.Python.3.13
```
- 설치 파일로 파이썬을 설치했다면 `설정` → `앱` → `설치된 앱`에서 Python을 찾아 제거합니다. 만든 결과 파일은 지워지지 않습니다

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">예제 파일 <code>소리효과.py</code></th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>파일 효과이름 …</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">효과 이름을 여러 개 쓰면 효과마다 파일 하나씩 (효과 이름을 빼면 '다듬기')</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--속도 숫자</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">빠르기 배수 0.25~4 (1.5 = 빠르게, 0.8 = 느리게) · 목소리 높이는 그대로</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--mp3</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과를 mp3로 저장 (기본 wav)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--목록</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">효과 이름과 설명 보기</td></tr>
</tbody>
</table>

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">pedalboard 파이썬 기능 (공식 README)</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Reverb</code> · <code>Delay</code> · <code>Chorus</code> · <code>Phaser</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">울림 · 메아리 · 코러스 · 위상 흔들기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>PitchShift</code> · <code>time_stretch</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">높이 바꾸기 · 높이는 두고 빠르기 바꾸기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Compressor</code> · <code>NoiseGate</code> · <code>Gain</code> · <code>Limiter</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">큰 소리 누르기 · 작은 잡음 닫기 · 키우기 · 최고점 제한</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>HighpassFilter</code> · <code>LowpassFilter</code> · <code>GSMFullRateCompressor</code> · <code>MP3Compressor</code> · <code>Bitcrush</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">낮은/높은 소리 자르기 · 휴대폰 압축 · mp3 압축 소리 · 거친 소리</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>load_plugin("파일.vst3")</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">다른 회사의 VST3 효과 플러그인 불러오기 (공식 README 기능, 시연하지 않음)</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **내레이션·팟캐스트**: '다듬기'로 작은 잡음은 닫고 전체 크기를 고르게 키울 수 있습니다(시연 +5.6dB)
- **숏폼·게임 영상**: 다람쥐 목소리, 전화 통화 소리, 동굴 울림을 효과 이름만 바꿔 넣을 수 있습니다
- **강의·외국어 듣기**: 목소리 높이는 그대로 두고 1.5배 빠르게 만들 수 있습니다(21.8 → 14.5초)
- **기타 연습 녹음**: '기타록'으로 찌그러진 록 기타 소리를 낼 수 있습니다(가상 기타 0.04초)

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. pedalboard는 GPL-3.0 라이선스라 무료입니다. 프로그램을 고쳐 다른 사람에게 배포할 때는 소스를 공개해야 합니다. 만든 소리를 상업적으로 쓸 때의 권리 관계는 공식 GitHub 저장소와 전문가에게 확인하시기 바랍니다.

**Q. 그래픽카드가 필요합니까?**
A. 아닙니다. 시연은 그래픽카드 없는 클라우드에서 했고, 효과 하나가 1초 안에 끝났습니다.

**Q. 휴대폰 녹음(m4a)도 됩니까?**
A. 리눅스 시연에서는 m4a를 읽지 못했습니다. 공식 README에는 운영체제에 따라 더 많은 파일을 읽는다고 적혀 있어 Windows에서는 읽힐 수도 있지만 확인하지 못했습니다. 안 되면 wav·mp3로 바꿔 넣으시기 바랍니다.

**Q. 녹음이 인터넷으로 나갑니까?**
A. 아닙니다. 내 PC 안에서 처리하고 저장합니다. 인터넷은 설치할 때만 필요합니다.

## 마무리
pedalboard는 녹음에 효과 페달을 줄줄이 거는 무료 프로그램입니다. 명령어가 없으므로, GitHub 저장소의 예제 파일(소리효과.py·.bat)로 효과 이름만 골라 쓰고, 결과는 직접 들어 보고 고르시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-06에 클라우드 작업 공간(리눅스)에서 자동으로 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·파이썬 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 pedalboard 제작자(Spotify)와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(GPL-3.0)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 원본 녹음은 따로 보관하고 결과는 귀로 직접 들어 확인하시기 바랍니다. 목소리를 바꾸는 효과를 다른 사람을 흉내 내거나 속이는 데 쓰지 마시기 바랍니다.

---
**태그**: pedalboard, 페달보드, Spotify, 목소리 변조, 음성 효과, 리버브, 팟캐스트 녹음, 무료 프로그램, 파이썬, 오픈소스, 오늘의 오픈소스
