<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → pdf2docx 썸네일: 가상 관리비 안내문 PDF에서 화살표로 이어진 워드 문서(.docx), 0.54초 도장, 'PDF를 워드로 고쳐 쓰기' 글자와 표 10줄 × 4칸 그대로 안내
compare.png → pdf2docx 결과 비교 그림: 가상 관리비 안내문 PDF 원본과 pdf2docx가 0.54초에 만든 워드 문서를 나란히 놓고, 표 10줄 × 4칸·글자 497자·띄어쓰기 79곳이 그대로라는 초록 알약 3개를 단 그림
edit.png → pdf2docx 고치기 그림: 바꾼 직후 워드 표(난방비 58,700원)와 표 칸 4곳 글자만 바꾼 뒤의 표(난방비 52,700원, 합계 210,000원)를 나란히 놓고 바뀐 칸에 빨간 동그라미를 친 그림
limits.png → pdf2docx 한계 그림: 스캔본 PDF를 바꾼 워드 문서에 '글자 0자'가 표시되고, 글꼴 조각본은 띄어쓰기가 79곳에서 25곳으로 줄어 제목이 '관리비안내문'처럼 붙은 결과를 보여 주는 그림
terminal.gif → pdf2docx 터미널 시연: pdf2docx 0.5.13 확인 → 가상 관리비 안내문 PDF를 워드 문서로(0.25초) → 회의록 2쪽만 사람이 세는 쪽 번호로 → 예제 파일로 안내문과 스캔본을 한꺼번에 바꾸고 스캔본 알림 → 결과 docx 목록으로 이어지는 명령 창 화면
-->
# pdf2docx란? PDF를 고칠 수 있는 워드 문서로 바꾸는 무료 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — PDF 속 글자·표 칸·그림 자리를 읽어 워드 문서(.docx)로 다시 짜 주는 무료 파이썬 도구입니다. 표가 있는 안내문 1쪽이 0.54초 만에 표 모양 그대로 바뀌었습니다.
> ⭐ 3,549 (2026-12-03 확인) · 무료 오픈소스 · MIT 라이선스 (함께 설치되는 PyMuPDF는 AGPL-3.0 또는 상용)

> **일반인 쓸모 ★★★½☆ (3.5)** — 가상 관리비 안내문 PDF를 넣자 0.54초 만에 표 10줄 × 4칸과 글자 497자가 그대로인 워드 문서가 나와 표 칸 숫자를 바로 고칠 수 있었습니다. 'PDF를 워드로'는 자주 생기는 일입니다. 다만 명령어로 쓰는 도구이고, 스캔본은 글자를 꺼내지 못했으며, PDF에 따라 띄어쓰기가 사라지거나 두 칸 배치가 흐트러져 결과를 꼭 확인해야 하므로 별 세 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. PDF로 받은 **신청서·안내문 양식을 워드로 바꿔 빈칸·숫자를 고친다**
> 2. 원본 파일을 잃어버린 **옛 PDF 문서를 다시 고쳐 쓸 수 있게 되살린다**
> 3. PDF 속 **표를 워드 표로 꺼내** 가계부·회비 정산에 옮겨 쓴다

[이미지: thumbnail.jpg | 대체 텍스트: pdf2docx 썸네일: 가상 관리비 안내문 PDF에서 화살표로 이어진 워드 문서(.docx), 0.54초 도장, 'PDF를 워드로 고쳐 쓰기' 글자와 표 10줄 × 4칸 그대로 안내]

## 목차
1. pdf2docx란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. pdf2docx란 무엇입니까?
pdf2docx(피디에프 투 독스)는 PDF를 워드 문서(.docx)로 바꿔 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. 2019년에 GitHub 저장소가 만들어졌고, 지금은 PDF 프로그램 회사 Artifex의 GitHub 저장소(ArtifexSoftware/pdf2docx)에서 관리됩니다. GitHub 별은 3,549개, 최신 버전은 2026-05-01에 PyPI에 올라온 0.5.13입니다.

PDF는 어디서 열어도 모양이 같아 주고받기에 좋지만, 글자 하나 고치기가 어렵습니다. pdf2docx는 PDF 쪽마다 글자·표 테두리·그림이 어디에 있는지 읽고, 워드의 문단·표·그림으로 다시 만들어 줍니다. 명령어로 쓰는 도구라서, 명령어 없이 PDF를 끌어다 놓아 쓰는 **.bat 파일과 예제 파일(PDF워드로.py)**을 이 채널 GitHub 저장소에 함께 올려 두었습니다.

## 2. 비유로 쉽게 이해하기
pdf2docx는 **문서 코팅 벗기개**입니다.

- **코팅한 종이**: PDF는 코팅한 안내문처럼 어느 PC·휴대폰에서 열어도 모양이 똑같지만, 위에 글자를 고쳐 쓰기 어렵습니다
- **코팅 벗기기**: pdf2docx는 코팅 아래의 글자·표 칸·그림 자리를 하나하나 읽어, 워드에서 다시 고칠 수 있는 종이(.docx)로 돌려놓습니다
- **다시 쓰기**: 코팅을 벗긴 종이는 워드에서 숫자만 고쳐 다시 인쇄할 수 있습니다
- **사진으로 찍은 종이**: 스캔본은 코팅한 종이가 아니라 종이를 찍은 사진이라 벗길 글자가 없습니다
- **잘 안 벗겨지는 코팅**: 글자를 조각조각 붙여 만든 PDF는 벗기다 띄어쓰기가 떨어져 나갈 수 있습니다

## 3. 실제 화면으로 보기
아래는 2026-12-03에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 pdf2docx 0.5.13을 자동 실행한 결과입니다. PDF는 모두 시연용으로 만든 **가상 문서**(관리비 안내문 1쪽, 독서 모임 회의록 2쪽 등)입니다.

> **읽는 법** — 시간은 명령을 넣고 끝날 때까지 걸린 시간입니다. '글자 수'는 띄어쓰기를 뺀 글자 개수, '띄어쓰기'는 빈칸 개수입니다. 워드 문서 그림은 Microsoft Word가 아니라 **LibreOffice로 연 모습**이라 Word에서는 조금 다르게 보일 수 있습니다. 내 PC에서는 시간이 다를 수 있습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">시연</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>pip install pdf2docx</code> 6.0초 · 함께 설치되는 프로그램 19개 · 약 467MB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">① 관리비 안내문 (1쪽, 표 10줄)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">워드 문서 <b>0.54초</b> · 표 <b>10줄 × 4칸</b> 그대로 · 글자 497자 → 497자 · 띄어쓰기 79곳 → 79곳 · 굵은 글씨·표 색 그대로</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">② 워드에서 고치기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">표 칸 4곳(난방비·합계의 12월·증감) 글자만 바꿈 → 표 모양 그대로, 숫자만 바뀐 안내문</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">③ 쪽 고르기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">회의록 2쪽 중 2쪽만 0.50초 · <b>첫 쪽 번호가 0</b>이라 <code>--zero_based_index=False</code>를 붙여야 사람이 세는 대로 됨</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">③ 암호 PDF</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">암호 없이 → 오류 · <code>--password=1234</code> → <b>0.68초</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">③ 긴 문서</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">20쪽 → <b>2.05초</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">④ 스캔본</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">워드 문서는 나오지만 <b>글자 0자 · 그림 1장</b></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑤ 글꼴 조각본</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 안내문인데 띄어쓰기 <b>79곳 → 25곳</b> ('관리비안내문'처럼 붙음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">⑤ 두 칸 배치 회의록</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">표·그림은 남았지만 두 칸 부분이 흐트러져 <b>2쪽 → 3쪽</b></td></tr>
</tbody>
</table>

[이미지: compare.png | 대체 텍스트: pdf2docx 결과 비교 그림: 가상 관리비 안내문 PDF 원본과 pdf2docx가 0.54초에 만든 워드 문서를 나란히 놓고, 표 10줄 × 4칸·글자 497자·띄어쓰기 79곳이 그대로라는 초록 알약 3개를 단 그림]

바뀐 워드 문서에서 표 칸 네 곳의 글자만 바꿔 보았습니다. 난방비 58,700원을 52,700원으로, 합계와 증감도 그에 맞게 고치자 표 모양과 머리줄 색은 그대로인 안내문이 나왔습니다. (워드에서 손으로 고치는 대신 python-docx로 칸 글자만 바꿔 흉내 냈습니다.)

[이미지: edit.png | 대체 텍스트: pdf2docx 고치기 그림: 바꾼 직후 워드 표(난방비 58,700원)와 표 칸 4곳 글자만 바꾼 뒤의 표(난방비 52,700원, 합계 210,000원)를 나란히 놓고 바뀐 칸에 빨간 동그라미를 친 그림]

안 되는 경우도 있었습니다. 스캔본은 글자 정보가 없어 쪽 전체가 그림 한 장으로 들어갔고, 같은 안내문을 다른 글꼴 방식으로 만든 PDF는 띄어쓰기 79곳 가운데 25곳만 남았습니다.

[이미지: limits.png | 대체 텍스트: pdf2docx 한계 그림: 스캔본 PDF를 바꾼 워드 문서에 '글자 0자'가 표시되고, 글꼴 조각본은 띄어쓰기가 79곳에서 25곳으로 줄어 제목이 '관리비안내문'처럼 붙은 결과를 보여 주는 그림]

[이미지: terminal.gif | 대체 텍스트: pdf2docx 터미널 시연: pdf2docx 0.5.13 확인 → 가상 관리비 안내문 PDF를 워드 문서로(0.25초) → 회의록 2쪽만 사람이 세는 쪽 번호로 → 예제 파일로 안내문과 스캔본을 한꺼번에 바꾸고 스캔본 알림 → 결과 docx 목록으로 이어지는 명령 창 화면]

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 방법은 pdf2docx 공식 README·명령 도움말·PyPI 설치 파일 목록(함께 설치되는 PyMuPDF·numpy·opencv·onnxruntime 모두 Windows 64비트 설치 파일이 있음, 2026-12-03 확인)·winget 목록을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.**

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3.12 이상 (시연 3.13) + pdf2docx 0.5.13</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (결과를 열 워드 프로그램: Word·한컴오피스·LibreOffice 등)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">이 채널 GitHub 저장소의 <code>PDF워드로.py</code>·<code>PDF워드로.bat</code> (같은 폴더에)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PyMuPDF·python-docx·opencv·numpy 등 19개, 약 467MB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령어 도구 · .bat에 PDF를 끌어다 놓아 쓸 수 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만 필요 (PDF는 PC 밖으로 나가지 않음)</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
`윈도우 키` → `cmd` 입력 → Enter로 명령 프롬프트를 엽니다.
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
winget이 없다는 말이 나오면 https://www.python.org/downloads/ 에서 받아, 설치 첫 화면 아래 **`Add python.exe to PATH`에 체크**하고 **Install Now**를 누릅니다.

### 2. pdf2docx 설치
**파이썬 설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 버전 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: pdf2docx 설치 → "Successfully installed … pdf2docx-0.5.13 …"이 나오면 성공
py -m pip install pdf2docx

:: 설치 확인 → 아무 글자 없이 다음 줄로 넘어가면 성공 (FutureWarning 경고는 나와도 됨)
py -c "import pdf2docx"
```

### 3. 내 PDF로 해 보기
탐색기에서 PDF가 있는 폴더를 열고 **주소창에 `cmd` 입력 → Enter**로 그 폴더에서 명령 창을 엽니다.
```cmd
:: ① 안내문.pdf → 안내문.docx
pdf2docx convert 안내문.pdf 안내문.docx

:: ② 'pdf2docx'가 명령이 아니라고 나오면 예제 파일로 (결과: 안내문_워드.docx)
py PDF워드로.py 안내문.pdf

:: ③ 2~3쪽만 (사람이 세는 쪽 번호로)
pdf2docx convert 회의록.pdf 앞쪽.docx --pages=2,3 --zero_based_index=False

:: ④ 암호 걸린 PDF
pdf2docx convert 잠긴문서.pdf 결과.docx --password=1234

:: ⑤ 띄어쓰기 이름은 큰따옴표 · 결과 폴더 열기
pdf2docx convert "12월 안내문.pdf" "12월 안내문.docx"
explorer .
```
- 결과는 **PDF와 같은 폴더**에 생기고 원본 PDF는 바뀌지 않습니다. `pdf2docx convert`는 같은 이름의 워드 문서를 **묻지 않고 덮어씁니다**(예제 파일은 `_워드(2).docx`로 새로 만듦)
- 결과 문서의 띄어쓰기·표·쪽 수를 원본과 꼭 비교하시기 바랍니다

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
`PDF워드로.bat`과 `PDF워드로.py`를 같은 폴더에 두고, **.bat 파일 위에 PDF를 끌어다 놓으면**(여러 개·폴더 가능) PDF 옆에 `이름_워드.docx`가 생깁니다. 암호 걸린 PDF는 창에서 암호를 묻고, 스캔본이나 띄어쓰기가 크게 줄어든 경우는 알려 줍니다. 파이썬이나 pdf2docx가 없으면 무엇을 설치할지 안내합니다. 예제 파일은 리눅스에서 같은 파일로 확인했고, .bat 파일 자체는 Windows에서 실행해 보지 않았습니다.

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'py'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 미설치 또는 예전 명령 창</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 새로 열기 → 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'pdf2docx'은(는) 내부 또는 외부 명령 … 아닙니다</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 파일 폴더가 PATH에 없음[추정]</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일 <code>py PDF워드로.py 파일.pdf</code> 쓰기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>ModuleNotFoundError: No module named 'pdf2docx'</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pdf2docx 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pip install pdf2docx</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>FutureWarning: The fitz API is deprecated …</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치된 PyMuPDF의 알림</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">무시해도 됨</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>pymupdf.FileNotFoundError: no such file: '…'</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">이름이 틀렸거나 띄어쓰기 이름을 따옴표 없이 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>dir</code>로 확인, 큰따옴표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>[ERROR] Require password for ….pdf.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">암호를 주지 않음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--password=암호</code> 추가</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>[ERROR] Incorrect password.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">암호가 틀림</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">암호 확인</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">워드 문서가 그림 한 장뿐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">스캔본(글자 정보 없음)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">글자 인식(OCR) 먼저</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">띄어쓰기가 사라져 글이 붙음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PDF가 빈칸을 다른 글꼴 조각으로 넣음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원본과 비교해 고치기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">원하던 다음 쪽이 나옴</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--pages</code>는 첫 쪽이 0</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--zero_based_index=False</code> 추가</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: pdf2docx 지우기
py -m pip uninstall pdf2docx

:: 함께 설치된 프로그램까지 (다른 프로그램이 안 쓸 때만)
py -m pip uninstall pymupdf pymupdf4llm pymupdf_layout python-docx opencv-python-headless onnxruntime fonttools fire
```

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">바꿀 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">옵션</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">결과 이름</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">두 번째 칸에 적음 · 빼면 PDF 옆에 같은 이름.docx</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 고르기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--pages=1,3</code> (첫 쪽이 0) · <code>--start=0 --end=2</code> (첫째·둘째 쪽, 끝 번호 쪽은 빠짐)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사람이 세는 쪽 번호</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--zero_based_index=False</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">암호</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--password=암호</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py PDF워드로.py 파일·폴더 … --쪽 2-3 --암호 1234</code></td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **양식 채우기**: 학교·관공서·회사에서 PDF로 받은 신청서를 워드로 바꿔 빈칸을 채울 수 있습니다
- **옛 문서 되살리기**: 원본 파일을 잃어버린 안내문·견적서를 날짜·숫자만 고쳐 다시 쓸 수 있습니다
- **표 꺼내기**: PDF 보고서 속 표를 워드 표로 옮겨 정리할 수 있습니다

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. pdf2docx는 MIT 라이선스라 무료입니다. 다만 함께 설치되는 PyMuPDF는 AGPL-3.0 또는 유료 상용 라이선스라서, 회사 서비스나 프로그램에 넣어 쓰려면 라이선스 조건을 먼저 확인하시기 바랍니다.

**Q. 스캔한 PDF도 됩니까?**
A. 아닙니다. 시연에서 스캔본은 글자 0자, 쪽 전체가 그림 한 장으로 들어갔습니다. 글자를 마우스로 끌어 선택할 수 있는 PDF만 됩니다. 스캔본은 글자 인식(OCR)을 먼저 하시기 바랍니다.

**Q. 한글 문서도 됩니까?**
A. 시연의 한글 안내문은 글자·띄어쓰기가 모두 남았습니다. 다만 같은 내용이라도 글꼴을 조각조각 넣은 PDF는 띄어쓰기가 79곳에서 25곳으로 줄었습니다. 결과를 꼭 읽어 보시기 바랍니다. 한글(HWP)에서 내보낸 PDF는 시연하지 않았습니다.

**Q. 문서가 인터넷으로 나갑니까?**
A. pdf2docx는 내 PC 안에서 바꿉니다. 인터넷은 설치할 때만 필요합니다.

## 마무리
pdf2docx는 'PDF밖에 없는데 숫자 하나만 고치고 싶을 때' 문서를 처음부터 다시 만들지 않아도 되게 해 주는 무료 도구입니다. 표와 글 위주의 PDF라면 끌어다 놓는 .bat으로 바꿔 보시고, 바뀐 문서의 띄어쓰기와 쪽 수를 원본과 비교해 보시기 바랍니다. 예제 파일과 시연 코드는 이 채널 GitHub 저장소(codekimmy/daily-github-pick)의 `2026-12-03-pdf2docx` 폴더에 있습니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-03에 클라우드 작업 공간(리눅스)에서 시연용 가상 PDF로 자동 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·PDF를 만든 프로그램·워드 프로그램 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 pdf2docx 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(pdf2docx MIT, 함께 설치되는 PyMuPDF AGPL-3.0 또는 상용)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 원본 PDF는 따로 보관하고, 바뀐 워드 문서의 띄어쓰기·표·쪽 수를 원본과 꼭 비교하시기 바랍니다. 다른 사람이 만든 문서를 고쳐 원본처럼 쓰거나 공문서·증명서를 고치면 문제 될 수 있으니 고친 문서임을 밝히시기 바랍니다.

---
**태그**: pdf2docx, PDF 워드 변환, PDF docx 변환, PDF 수정, 무료 PDF 변환, 파이썬, 오픈소스, 문서 변환, PDF 표 추출, 오늘의 오픈소스
