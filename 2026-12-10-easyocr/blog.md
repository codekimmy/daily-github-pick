<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → EasyOCR 썸네일: 가상 단톡방 공지 캡처가 글 10줄로 바뀐 카드, 계좌번호 줄 초록 표시, 7.9초 도장, '캡처 속 글자를 그대로 복사' 글자
notice.png → EasyOCR 가상 단톡방 공지 그림: 캡처 한 장을 넣자 7.9초 만에 글 10줄이 나온 결과, 133자 중 130자 그대로이고 계좌번호 줄 초록 표시, 틀린 글자 남부·여부튼·대글 빨강 표시
bill.png → EasyOCR 가상 관리비 안내문 그림: 휴대폰으로 비스듬히 찍은 사진과 읽은 글 두 칸, 163자 중 161자 그대로, 금액이 항목 이름보다 먼저 나온 줄 노랑, 합계 257,100원이 두 조각으로 나뉜 줄 분홍 표시
batch.png → EasyOCR 가상 강의 캡처 10장 그림: 캡처 10장 모두 초록 체크, 걸린 시간 예제 파일 31.6초와 명령 10번 80.3초 막대, 353자 중 EasyOCR 337자와 Tesseract 기본 설정 191자 막대, 틀린 글자 16자 알약
fail.png → EasyOCR 안 되는 경우 그림: 180×60 픽셀로 줄어든 캡처는 40자 중 29자, 같은 글 원래 크기는 40자 모두, 옆으로 누운 사진은 0자로 엉뚱한 글자 7줄, 대신 쓸 방법 알약 두 개
terminal.gif → EasyOCR 터미널 시연: 설치 버전 1.7.2 확인 → 예제 파일로 가상 단톡방 공지 캡처를 읽어 10줄 글 파일 저장 → 가상 강의 캡처 10장 폴더를 한 번에 읽어 글 파일 11개(모아보기 포함) → 옆으로 누운 사진은 엉뚱한 글자만 나오는 순서로 바뀌는 명령 창 화면
-->
# 사진 글자 추출 무료 프로그램 EasyOCR — 캡처 속 한국어 글자를 여러 장 한 번에 글로 복사하는 법 (설치법 포함)

> **고민** — 캡처·사진 속 한국어 글자를 복사하고 싶은데, 사진을 웹사이트에 올리기 싫고 여러 장이면 하나씩 하기가 번거롭습니다.
> **결과** — 무료 프로그램 EasyOCR에 가상 단톡방 공지 캡처를 넣자 7.9초 만에 글 10줄이 나왔고(133자 중 130자 그대로, 계좌번호 ✓), 가상 강의 캡처 10장은 폴더째 넣어 31.6초 만에 글 파일 10개가 됐습니다.
> ⭐ 약 3.01만 (GitHub 페이지 표시) · 무료 오픈소스 · Apache-2.0 라이선스 · 1.7.2 (2024-09-24)

> **일반인 쓸모 ★★★½☆ (3.5)** — 캡처를 끌어다 놓기만 하면 글 파일이 나오지만, 파이썬을 먼저 설치해야 하고(설치 크기가 큼) 틀린 글자가 섞여 원본과 대조해야 해서 별 세 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. **단톡방 공지·문자 캡처** 속 날짜·계좌번호를 다시 치지 않고 복사한다
> 2. **강의·회의 자료 캡처 여러 장**을 폴더째 넣어 장마다 글 파일로 만든다
> 3. **휴대폰으로 찍은 안내문·가정통신문 사진** 속 글을 옮겨 적는다

[이미지: thumbnail.jpg | 대체 텍스트: EasyOCR 썸네일: 가상 단톡방 공지 캡처가 글 10줄로 바뀐 카드, 계좌번호 줄 초록 표시, 7.9초 도장, '캡처 속 글자를 그대로 복사' 글자]

## 목차
1. 보통은 이렇게 합니다
2. EasyOCR이란 무엇입니까?
3. 실제 화면으로 보기 (상황 3가지 + 안 되는 경우)
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 이럴 때 쓰고, 이럴 땐 필요 없습니다
6. 자주 묻는 질문

## 1. 보통은 이렇게 합니다
- **윈도우 캡처 도구의 '텍스트 작업'** — 캡처한 그림에서 `텍스트 작업` 단추를 누르면 글자를 골라 복사하거나 `모든 텍스트 복사`를 할 수 있습니다. 마이크로소프트 안내에는 글자 인식이 모두 기기 안에서 처리된다고 적혀 있습니다. 다만 안내에는 캡처 한 장을 다루는 방법만 나와 있고, 한국어를 얼마나 읽는지는 적혀 있지 않습니다(Microsoft 지원 페이지, 2026-12-10 확인)
- **글자 인식(OCR) 웹사이트·앱** — 사진을 그 사이트의 서버로 올려야 합니다

캡처가 열 장이면 어느 쪽이든 열 번을 되풀이해야 합니다. EasyOCR은 **폴더째 넣으면 장마다 글 파일을 만들고**, 처음 한 번 모델을 받은 뒤에는 **사진을 밖으로 보내지 않고 내 PC 안에서** 읽습니다.

## 2. EasyOCR이란 무엇입니까?
EasyOCR(이지 오씨알)은 사진이나 캡처 속 글자를 찾아 읽고, 복사할 수 있는 글로 바꿔 주는 글자 인식(OCR, 그림 속 글자를 글로 바꾸는 기술) 프로그램입니다. 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)이고, 한국어를 포함해 80개가 넘는 언어를 읽으며(공식 README), 그래픽카드 없이도 돌아갑니다.

쉽게 말해 **받아쓰기 도우미**입니다. 사진을 보여 주면 글자가 있는 자리를 먼저 찾고, 한 줄씩 읽어 공책(글 파일)에 받아 적어 줍니다. 다만 받아쓰기 도우미도 비슷한 글자를 틀리므로, 받아 적은 글은 사람이 원본과 맞춰 봐야 합니다.

EasyOCR은 명령어로 쓰는 프로그램이라, 저희가 사진을 끌어다 놓기만 하면 되는 `글자꺼내기.bat`과 예제 파일 `글자꺼내기.py`를 만들었습니다.

## 3. 실제 화면으로 보기
클라우드 작업 공간(리눅스, 그래픽카드 없음, CPU 4개)에서 EasyOCR 1.7.2를 설치해 2026-12-10에 자동 실행한 **시연 결과**입니다. 캡처·사진은 모두 시연용 가상 자료입니다.

> **읽는 법** — '그대로 나온 글자'는 띄어쓰기를 뺀 정답 글자 가운데 결과에 그대로 나온 글자 수입니다. '133자 중 130자'는 3자가 다른 글자로 바뀌었거나 빠졌다는 뜻입니다. 시간은 글자 읽기 모델을 불러오는 시간까지 넣은 값이고, 클라우드에서 한 번 실행한 값이라 내 PC에서는 다를 수 있습니다.

### 상황 ① 가상 단톡방 공지 캡처 한 장
동창회 공지가 담긴 가상 단톡방 캡처를 명령 한 줄로 읽게 하자, 7.9초 만에 공지 글 10줄이 나왔습니다. 날짜·장소·회비·계좌번호가 그대로 나왔고, 틀린 글자는 3개(납부→남부, 여부는→여부튼, 댓글→대글)였습니다.

[이미지: notice.png | 대체 텍스트: EasyOCR 가상 단톡방 공지 그림: 캡처 한 장을 넣자 7.9초 만에 글 10줄이 나온 결과, 133자 중 130자 그대로이고 계좌번호 줄 초록 표시, 틀린 글자 남부·여부튼·대글 빨강 표시]

### 상황 ② 휴대폰으로 찍은 가상 관리비 안내문
종이가 2.2도 기울고 한쪽에 그림자가 진 사진(JPG)을 넣자 10.2초 만에 163자 중 161자가 그대로 나왔습니다. 다만 **표는 금액이 항목 이름보다 먼저** 나왔고, 합계 `257,100원`은 `257`과 `',100원` 두 조각으로 나뉘었습니다. 표 속 숫자는 꼭 원본을 보고 맞춰야 합니다.

[이미지: bill.png | 대체 텍스트: EasyOCR 가상 관리비 안내문 그림: 휴대폰으로 비스듬히 찍은 사진과 읽은 글 두 칸, 163자 중 161자 그대로, 금액이 항목 이름보다 먼저 나온 줄 노랑, 합계 257,100원이 두 조각으로 나뉜 줄 분홍 표시]

### 상황 ③ 가상 엑셀 강의 캡처 10장
캡처 10장이 든 폴더를 예제 파일에 넣자 31.6초 만에 장마다 글 파일 10개와 한데 모은 파일 하나가 생겼습니다. 명령을 한 장씩 10번 넣으면 80.3초였습니다. 353자 가운데 337자가 그대로였고, 엑셀→액설·셀→실처럼 틀린 글자가 16자 있었습니다. 같은 10장을 다른 무료 프로그램 Tesseract(5.3.4, 기본 설정)로 읽게 하자 191자만 그대로였습니다.

[이미지: batch.png | 대체 텍스트: EasyOCR 가상 강의 캡처 10장 그림: 캡처 10장 모두 초록 체크, 걸린 시간 예제 파일 31.6초와 명령 10번 80.3초 막대, 353자 중 EasyOCR 337자와 Tesseract 기본 설정 191자 막대, 틀린 글자 16자 알약]

### 안 되는 경우
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">넣은 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">대신 쓸 방법</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">180×60 픽셀로 아주 작게 줄어든 택배 문자 캡처</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">40자 중 29자</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면을 키워 다시 캡처 (같은 글 원래 크기는 40자 모두 ✓)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 글을 옆으로 눕힌 사진</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0자 (엉뚱한 글자 7줄), 돌림 옵션을 넣어도 안 나옴</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진 앱에서 바로 세워 저장</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">손글씨 메모</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">시연하지 않음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
</tbody>
</table>

[이미지: fail.png | 대체 텍스트: EasyOCR 안 되는 경우 그림: 180×60 픽셀로 줄어든 캡처는 40자 중 29자, 같은 글 원래 크기는 40자 모두, 옆으로 누운 사진은 0자로 엉뚱한 글자 7줄, 대신 쓸 방법 알약 두 개]

[이미지: terminal.gif | 대체 텍스트: EasyOCR 터미널 시연: 설치 버전 1.7.2 확인 → 예제 파일로 가상 단톡방 공지 캡처를 읽어 10줄 글 파일 저장 → 가상 강의 캡처 10장 폴더를 한 번에 읽어 글 파일 11개(모아보기 포함) → 옆으로 누운 사진은 엉뚱한 글자만 나오는 순서로 바뀌는 명령 창 화면]

## 4. Windows에서 쓰는 법
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 공식 README·PyPI 설치 파일 목록(`easyocr-1.7.2-py3-none-any.whl`, `torch-2.15.0-cp313-cp313-win_amd64.whl` 126.7MB 등)·winget 목록(`Python.Python.3.13`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.**

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 64비트</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3.13 + EasyOCR 1.7.2</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치 크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 프로그램이 많아 큼 (주요 Windows 설치 파일 12개만 약 247MB 내려받음, 설치 뒤 크기는 재지 못함)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">글자 읽기 모델</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">처음 실행 때 약 99MB를 자동으로 받음 (<code>C:\Users\사용자이름\.EasyOCR\model</code>)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그래픽카드</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없어도 됨</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령어 프로그램 · <code>글자꺼내기.bat</code>에 사진을 끌어다 놓아 쓸 수 있음</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
`윈도우 키` → `cmd` 입력 → Enter로 명령 프롬프트를 엽니다.
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
winget이 없다는 말이 나오면 https://www.python.org/downloads/ 에서 설치 파일을 받아 첫 화면 아래 **`Add python.exe to PATH`에 체크**한 뒤 **Install Now**를 누릅니다.

### 2. EasyOCR 설치
**파이썬 설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 파이썬 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: EasyOCR 설치 → 마지막 줄에 "Successfully installed … easyocr-1.7.2 …"이 나오면 성공
py -m pip install easyocr

:: 설치 확인 → 사용법(usage: …)이 나오면 성공
py -m easyocr.cli --help
```

### 3. 내 사진으로 해 보기
1. GitHub 저장소 codekimmy/daily-github-pick의 `2026-12-10-easyocr/demo/tools_win/글자꺼내기.py`를 받아 캡처가 있는 폴더에 둡니다
2. 탐색기에서 그 폴더를 열고 **주소창에 `cmd` 입력 → Enter**
3. 아래 명령을 붙여 넣습니다. **결과는 사진과 같은 폴더에 `사진이름.txt`** 로 생기고, **원본 사진은 바뀌지 않습니다**. 띄어쓰기가 있는 이름은 큰따옴표로 감쌉니다
```cmd
:: ① 사진 한 장 → 단톡방공지.txt (처음 한 번은 모델을 받느라 더 걸림)
py 글자꺼내기.py 단톡방공지.png

:: ② 폴더째 + 읽은 글을 한 파일에도 모으기 (글자모음_날짜시각.txt)
py 글자꺼내기.py "강의 캡처" --모아보기

:: ③ 결과 폴더 열기
explorer .
```
같은 이름 `.txt`가 있으면 `(2)`를 붙여 새로 만들고 덮어쓰지 않습니다. 읽는 그림은 png·jpg·jpeg·bmp·webp·tif이고, 아이폰 HEIC 사진은 jpg로 바꾼 뒤 넣습니다.

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
`글자꺼내기.bat`과 `글자꺼내기.py`를 **같은 폴더에** 받아 두고, **캡처·사진 파일(여러 개 가능)이나 폴더를 마우스로 끌어 .bat 파일 위에 놓습니다.** 끝나면 사진이 있는 폴더가 열리고, **사진을 한 장만 넣었으면 읽은 글이 클립보드에도 복사**되어 `Ctrl+V`로 바로 붙여 넣을 수 있습니다. 파이썬이나 EasyOCR이 없으면 무엇을 설치할지 안내하고 멈춥니다. (`.py`는 리눅스에서 같은 옵션으로 확인했고, `.bat` 자체는 Windows에서 실행해 보지 않았습니다.)

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 미설치, 또는 예전 명령 창</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 새로 열기 → 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>EasyOCR이 설치되어 있지 않습니다.</code> (예제 파일 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">EasyOCR 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install easyocr</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Neither CUDA nor MPS are available - defaulting to CPU.</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그래픽카드 가속이 없다는 안내 (오류 아님)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그대로 두면 됨</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Downloading detection model …</code>에서 한참 멈춤</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">처음 실행 때 모델 약 99MB를 받는 중</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷 연결 확인 후 기다리기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>OSError: Could not find a backend to open …</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그림이 아닌 파일을 넣음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">png·jpg 그림 넣기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">엉뚱한 글자만 나옴</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진이 옆으로 누움</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진 앱에서 바로 세워 저장</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">틀린 글자가 많음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">글자가 너무 작음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면을 키워 다시 캡처</td></tr>
</tbody>
</table>

한글 폴더·파일 이름은 EasyOCR이 쓰는 OpenCV가 Windows에서 열지 못하는 경우가 알려져 있어[추정 — 시연에서 확인하지 못함], 예제 파일은 사진을 직접 읽어 넘기도록 만들었습니다.

### 6. 지우는 법
```cmd
:: EasyOCR 지우기
py -m pip uninstall easyocr

:: 받아 둔 글자 읽기 모델(약 99MB) 지우기
rmdir /s /q "%USERPROFILE%\.EasyOCR"

:: 파이썬까지 지우기 (winget 으로 설치했을 때)
winget uninstall Python.Python.3.13
```

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">예제 파일 <code>글자꺼내기.py</code></th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>사진1 사진2 폴더</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">장마다 <code>사진이름.txt</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--모아보기</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">읽은 글을 한 파일에도 모음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--문단</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가까운 줄을 문단으로 묶음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--영어만</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">영어 모델만 씀</td></tr>
</tbody>
</table>

## 5. 이럴 때 쓰고, 이럴 땐 필요 없습니다
**이럴 때 쓰시기 바랍니다**
- 단톡방 공지·문자 캡처 속 날짜·주소·계좌번호를 자주 옮겨 적을 때
- 온라인 강의·회의 캡처를 여러 장 모아 글로 정리할 때
- 사진을 웹사이트에 올리지 않고 내 PC 안에서 처리하고 싶을 때

**이럴 땐 필요 없습니다**
- 캡처 한두 장이면 윈도우 캡처 도구 '텍스트 작업'으로 충분합니다
- 스캔한 PDF에서 글자를 찾고 복사하려면 저희가 앞서 다룬 ocrmypdf 편이 맞습니다

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. Apache-2.0 라이선스의 무료 오픈소스입니다.

**Q. 사진이 인터넷으로 나갑니까?**
A. 처음 실행할 때 글자 읽기 모델 약 99MB를 GitHub에서 받을 뿐, 사진은 내 PC 안에서 읽습니다(EasyOCR 소스 기준).

**Q. 그래픽카드가 필요합니까?**
A. 아닙니다. 시연은 그래픽카드 없이 CPU로 실행했고, 캡처 한 장에 약 6~10초가 걸렸습니다(모델 불러오기 포함).

**Q. 틀린 글자는 없습니까?**
A. 있습니다. 시연에서 강의 캡처 10장 353자 중 16자가 틀렸습니다. 계좌번호·금액은 꼭 원본과 대조하시기 바랍니다.

**Q. 표도 그대로 나옵니까?**
A. 글자는 나오지만 줄 순서가 바뀔 수 있습니다. 시연의 관리비 표는 금액이 항목 이름보다 먼저 나왔습니다.

## 마무리
캡처 한두 장은 윈도우 캡처 도구로, 여러 장을 한 번에 글 파일로 만들 때는 EasyOCR을 쓰시기 바랍니다. 받아 적은 글은 원본과 한 번 더 맞춰 보는 것이 좋습니다. 다음에 해결해 드릴 고민을 댓글로 남겨 주시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-10에 클라우드 작업 공간(리눅스)에서 자동으로 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·파이썬 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 저희는 EasyOCR 제작자(JaidedAI)와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(Apache-2.0)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 꺼낸 글은 틀린 글자가 섞일 수 있으므로 원본과 대조해 확인하시기 바랍니다. 계좌번호·금액은 특히 한 글자씩 확인하시기 바랍니다.

**태그**: EasyOCR, 이지오씨알, 사진 글자 추출, 이미지 텍스트 추출, 캡처 글자 복사, OCR, 글자 인식, 한글 OCR, 무료 프로그램, 파이썬, 오픈소스, 오늘의 오픈소스
