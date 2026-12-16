<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → pdfly 썸네일: PDF 꼬리표 4개가 화살표를 따라 5쪽 묶음으로 합쳐지고 스테이플러 심이 찍힌 카드, 0.62초 도장, 4개 → 5쪽짜리 1개·광고 쪽 빼기 8쪽 → 5쪽 알약, 'PDF 합치기 업로드 없이 무료' 글자
merge.png → pdfly 가상 연말정산 증빙 그림: PDF 4개(의료비 1쪽·교육비 2쪽·기부금 1쪽·안경 1쪽)가 0.62초 만에 5쪽짜리 연말정산_제출서류.pdf 122KB 하나로 합쳐진 결과, 쪽 순서 그대로·원본 그대로 알약
remove.png → pdfly 가상 관리비 안내문 그림: 8쪽 가운데 광고 2·7쪽과 빈 8쪽에 빨간 ✗, 0.58초 만에 남은 5쪽, 사람이 세는 2쪽·7~8쪽을 pdfly에는 1·6:8로 넣어야 하는 쪽 번호 표와 숫자 2만 넣으면 3쪽이 빠지는 주의 알약
photos.png → pdfly 가상 영수증 사진 그림: 휴대폰 사진 3장이 0.81초 만에 3쪽짜리 영수증_사진모음.pdf로 묶인 결과, 사진 879KB → PDF 881KB 알약과 쪽 크기 105.8×141.1cm라 인쇄는 용지에 맞춤 알약
fail.png → pdfly 안 되는 경우 그림: 비밀번호 걸린 가상 카드 명세서를 합치자 나온 FileNotDecryptedError 명령 창, decrypt로 0.63초 만에 잠금을 풀고 다시 합친 6쪽, 한/글 HWP 오류·덮어쓰기·없는 쪽 번호 경고 알약 네 개
terminal.gif → pdfly 터미널 시연: 설치 버전 확인 → 연말정산 증빙 PDF 4개를 5쪽 1개로 합침 → 관리비 안내문 8쪽에서 2·7·8쪽을 빼 5쪽 → 영수증 사진 3장을 3쪽 PDF로 → 비밀번호 걸린 명세서 잠금 풀기 순으로 바뀌는 명령 창 화면
-->
# PDF 합치기 무료 프로그램 pdfly — 업로드 없이 PDF 여러 개를 하나로, 필요 없는 쪽 빼는 법 (설치법 포함)

> **고민** — 연말정산·회사 제출 서류 PDF 여러 개를 하나로 합치고 광고 쪽은 빼고 싶은데, 의료비 영수증·카드 명세서를 합치기 사이트에 올리기는 꺼려집니다.
> **결과** — 무료 프로그램 pdfly에 가상 연말정산 증빙 PDF 4개를 넣자 0.62초 만에 5쪽짜리 파일 하나가 됐고, 가상 관리비 안내문 8쪽에서 광고·빈 쪽 3장을 빼자 0.58초 만에 5쪽이 됐습니다. 파일은 내 PC 밖으로 나가지 않습니다.
> ⭐ 579 (GitHub 페이지 표시, 2026-11-17 저장본) · 무료 오픈소스 · BSD-3-Clause 라이선스 · 0.7.1 (2026-12-06)

> **일반인 쓸모 ★★★½☆ (3.5)** — PDF를 끌어다 놓고 번호만 고르면 되지만, 파이썬을 먼저 설치해야 하고 쪽 번호를 0부터 세는 명령어 프로그램이라 별 세 개 반입니다.
> **이걸로 할 수 있는 것**
> 1. **연말정산·회사 제출 서류 PDF 여러 개**를 파일 하나로 묶어 낸다
> 2. **관리비 안내문·보험 안내 PDF**에서 광고·빈 쪽을 뺀 사본을 만든다
> 3. **휴대폰으로 찍은 영수증 사진 여러 장**을 PDF 하나로 묶어 메일에 한 번에 붙인다

[이미지: thumbnail.jpg | 대체 텍스트: pdfly 썸네일: PDF 꼬리표 4개가 화살표를 따라 5쪽 묶음으로 합쳐지고 스테이플러 심이 찍힌 카드, 0.62초 도장, 4개 → 5쪽짜리 1개·광고 쪽 빼기 8쪽 → 5쪽 알약, 'PDF 합치기 업로드 없이 무료' 글자]

## 목차
1. 보통은 이렇게 합니다
2. pdfly란 무엇입니까?
3. 실제 화면으로 보기
4. Windows에서 쓰는 법
5. 이럴 때 쓰고, 이럴 땐 필요 없습니다
6. 자주 묻는 질문

## 1. 보통은 이렇게 합니다
- **PDF 합치기 웹사이트**에 파일을 올립니다. Smallpdf 한국어 합치기 페이지는 파일을 업로드하는 클라우드 방식이고, 올린 파일은 1시간 뒤 자동으로 지운다고 안내합니다(2026-12-17 확인). 지운다고 해도 의료비 영수증·카드 명세서 같은 서류가 일단 밖으로 나갑니다.
- **윈도우 기본 기능**에는 2026-12-17 기준 PDF 합치기가 아직 없습니다. Microsoft 365 로드맵에 따르면 Edge PDF 보기에 PDF 합치기·쪽 정리가 2027년 1월 나올 예정(개발 중)입니다.

## 2. pdfly란 무엇입니까?
pdfly(피디에프 플라이)는 PDF를 합치고, 쪽을 빼고, 사진을 PDF로 묶는 **무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)** 명령어 프로그램입니다. PDF 읽기 도구 pypdf를 만드는 py-pdf 팀이 함께 만들고 있습니다.

쉽게 말해 **PDF 스테이플러**입니다. 종이 서류를 순서대로 모아 '탁' 찍듯 파일 여러 개를 하나로 묶고, 광고 전단이 끼어 있으면 그 장만 빼고 다시 찍습니다. 책상 위 스테이플러처럼 **내 PC 안에서만** 일합니다.

다만 이 스테이플러는 쪽을 **0쪽부터** 셉니다. 그래서 저희가 만든 끌어다 놓는 파일(`PDF정리.bat`)은 평소처럼 1쪽부터 세는 번호를 받아 알아서 바꿔 줍니다.

## 3. 실제 화면으로 보기
> **읽는 법** — 시간은 클라우드 작업 공간(리눅스, 그래픽카드 없음)에서 명령을 넣고 끝날 때까지 한 번 잰 값이라 내 PC에서는 다를 수 있습니다. 쪽 번호 `1 6:8`은 pdfly가 0부터 센 번호로, 사람이 세는 2쪽과 7~8쪽입니다(`6:8`은 8 앞까지 = 6, 7). PDF·사진은 모두 시연용으로 만든 가상 자료입니다.

### 상황 ① 가상 연말정산 증빙 PDF 4개 합치기
의료비 영수증(1쪽), 교육비 납입 증명서(2쪽), 기부금 영수증(1쪽), 안경 영수증(1쪽)을 `cat` 명령에 차례로 넣자 **0.62초 만에 5쪽짜리 `연말정산_제출서류.pdf`(122KB)**가 생겼습니다. 쪽은 넣은 순서 그대로 이어졌고, 한글 파일 이름도 문제없었습니다. 원본 4개는 바뀌지 않았습니다.

[이미지: merge.png | 대체 텍스트: pdfly 가상 연말정산 증빙 그림: PDF 4개(의료비 1쪽·교육비 2쪽·기부금 1쪽·안경 1쪽)가 0.62초 만에 5쪽짜리 연말정산_제출서류.pdf 122KB 하나로 합쳐진 결과, 쪽 순서 그대로·원본 그대로 알약]

### 상황 ② 가상 관리비 안내문에서 광고 쪽 빼기
8쪽짜리 안내문 가운데 2·7쪽은 광고, 8쪽은 빈 쪽입니다. `rm` 명령으로 세 쪽을 빼자 **0.58초 만에 5쪽짜리 사본**이 생겼습니다. 그런데 2쪽을 빼려고 숫자 `2`를 그대로 넣자, 광고가 아니라 **3쪽 난방비 안내가 빠졌습니다.** pdfly가 쪽을 0부터 세기 때문입니다.

[이미지: remove.png | 대체 텍스트: pdfly 가상 관리비 안내문 그림: 8쪽 가운데 광고 2·7쪽과 빈 8쪽에 빨간 ✗, 0.58초 만에 남은 5쪽, 사람이 세는 2쪽·7~8쪽을 pdfly에는 1·6:8로 넣어야 하는 쪽 번호 표와 숫자 2만 넣으면 3쪽이 빠지는 주의 알약]

### 상황 ③ 휴대폰으로 찍은 영수증 사진 3장 → PDF
`x2pdf` 명령에 사진 3장을 넣자 **0.81초 만에 3쪽짜리 PDF**가 됐습니다. 사진을 다시 압축하지 않아 크기는 사진 3장(879KB)과 거의 같은 881KB였습니다. 다만 쪽 크기가 사진 크기를 따라가 **한 쪽이 105.8×141.1cm**나 돼서, 인쇄할 때는 '용지에 맞춤'을 골라야 합니다.

[이미지: photos.png | 대체 텍스트: pdfly 가상 영수증 사진 그림: 휴대폰 사진 3장이 0.81초 만에 3쪽짜리 영수증_사진모음.pdf로 묶인 결과, 사진 879KB → PDF 881KB 알약과 쪽 크기 105.8×141.1cm라 인쇄는 용지에 맞춤 알약]

### 안 되는 경우
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">넣은 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">대신 쓸 방법</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">비밀번호 걸린 가상 카드 명세서 + 다른 PDF</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">❌ 빨간 오류(<code>FileNotDecryptedError</code>)로 멈춤</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>decrypt</code>에 비밀번호를 넣어 잠금 풀린 사본(0.63초) → 그 사본을 합치기 ✓ 6쪽</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한/글(HWP) 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">❌ <code>Error while reading</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한/글 문서는 먼저 PDF로 → 저희 kordoc 편</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">8쪽짜리에 없는 쪽 번호 <code>9</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">경고만 나오고 8쪽 그대로</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 수를 먼저 확인</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">이미 있는 이름으로 저장</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">묻지 않고 덮어씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">새 이름으로 저장 (저희 .bat는 <code>(2)</code>를 붙임)</td></tr>
</tbody>
</table>

[이미지: fail.png | 대체 텍스트: pdfly 안 되는 경우 그림: 비밀번호 걸린 가상 카드 명세서를 합치자 나온 FileNotDecryptedError 명령 창, decrypt로 0.63초 만에 잠금을 풀고 다시 합친 6쪽, 한/글 HWP 오류·덮어쓰기·없는 쪽 번호 경고 알약 네 개]

8쪽짜리 PDF 30개(240쪽)를 한 번에 합쳐도 0.74초였습니다.

[이미지: terminal.gif | 대체 텍스트: pdfly 터미널 시연: 설치 버전 확인 → 연말정산 증빙 PDF 4개를 5쪽 1개로 합침 → 관리비 안내문 8쪽에서 2·7·8쪽을 빼 5쪽 → 영수증 사진 3장을 3쪽 PDF로 → 비밀번호 걸린 명세서 잠금 풀기 순으로 바뀌는 명령 창 화면]

## 4. Windows에서 쓰는 법
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 공식 설명서·PyPI 설치 파일 목록(`pdfly-0.7.1-py3-none-any.whl`, 함께 설치되는 `cryptography`·`pillow`·`pydantic_core`·`lxml`·`pykcs11`·`python_bidi` 등 모두 `win_amd64` 설치 파일 있음, Python 3.11 이상)·winget 목록(`Python.Python.3.13`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.** 각 단계의 '성공 화면'과 다르게 나오면 아래 '자주 나는 오류'를 보시기 바랍니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 <b>3.11 이상</b> (3.13 권장, 무료)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치 크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">pdfly + 함께 설치되는 프로그램 36개, 약 126.5MB (리눅스 시연 측정값)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>없음 — 명령어 프로그램.</b> 저희가 만든 끌어다 놓는 <code>PDF정리.bat</code>를 쓰면 명령어를 치지 않아도 됨</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때만. 합치기·쪽 빼기는 인터넷 없이 내 PC 안에서 처리</td></tr>
</tbody>
</table>

### 1. 파이썬 설치 (한 번만)
1. `윈도우 키` → `cmd` 입력 → **명령 프롬프트**를 엽니다.
2. 아래 명령으로 설치합니다. winget이 없으면 https://www.python.org/downloads/ 에서 받아 설치하고, 첫 화면 아래 **"Add python.exe to PATH"를 꼭 체크**합니다.
```cmd
:: 파이썬 3.13 설치 (winget = Windows 기본 앱 설치 도구)
winget install Python.Python.3.13
```
3. 설치가 끝나면 **명령 프롬프트를 닫고 새로 엽니다** (새 창에서만 `py`가 인식됨).
```cmd
:: 확인 → "Python 3.13.x"처럼 나오면 성공 (3.11 이상이면 됨)
py --version
```

### 2. pdfly 설치
```cmd
:: pdfly와 함께 설치되는 프로그램 36개를 받음 → 마지막 줄에 "Successfully installed … pdfly-0.7.1 …"이 나오면 성공
py -m pip install pdfly

:: 확인 → "pdfly 0.7.1"과 "using pypdf==…" 두 줄이 나오면 성공
py -m pdfly --version
```
- 리눅스 시연에서는 설치에 5.4초가 걸렸습니다(인터넷 속도에 따라 다름).
- `pdfly`만 쳐도 되지만, Windows에서는 설치 폴더가 PATH에 없어 "내부 또는 외부 명령이 아닙니다"가 나올 수 있으므로 **`py -m pdfly`로 쓰는 것을 권합니다.**

### 3. 내 파일로 해 보기
1. 탐색기에서 PDF가 있는 폴더를 열고, **주소창을 눌러 `cmd`를 입력한 뒤 Enter** → 그 폴더에서 명령 프롬프트가 열립니다.
2. 파일 이름에 띄어쓰기가 있으면 **큰따옴표**로 감쌉니다.
```cmd
:: ① 합치기: 넣은 순서대로 하나로 → 같은 폴더에 연말정산_제출서류.pdf 생김 (원본 4개는 그대로)
py -m pdfly cat 01_의료비_영수증.pdf 02_교육비_납입증명서.pdf 03_기부금_영수증.pdf 04_안경구입_영수증.pdf -o 연말정산_제출서류.pdf

:: ② 쪽 빼기: 2쪽·7쪽·8쪽을 뺀 사본 → pdfly는 0부터 세므로 2쪽 = 1, 7~8쪽 = 6:8 로 넣음
py -m pdfly rm -o 관리비_광고뺌.pdf "아파트 관리비 안내문 12월.pdf" 1 6:8

:: ③ 필요한 쪽만 뽑기: 1~3쪽만 (0:3 = 0, 1, 2 → 사람 번호 1~3쪽)
py -m pdfly cat "아파트 관리비 안내문 12월.pdf" 0:3 -o 1-3쪽만.pdf

:: ④ 사진을 PDF로: 사진 한 장 = 한 쪽
py -m pdfly x2pdf "영수증 사진 1.jpg" "영수증 사진 2.jpg" "영수증 사진 3.jpg" -o 영수증_사진모음.pdf

:: ⑤ 비밀번호 걸린 PDF는 먼저 잠금 풀린 사본을 만든 뒤 합치기 (비밀번호를 아는 내 서류만)
py -m pdfly decrypt -p 비밀번호 "카드명세서_12월.pdf" 카드명세서_풀림.pdf

:: ⑥ 결과 폴더 열기
explorer .
```
- 결과 파일은 `-o` 뒤에 쓴 이름으로 **명령 프롬프트를 연 폴더**에 생깁니다. 원본은 바뀌지 않습니다.
- ⚠️ **`rm`에 `-o`를 빼면 원본 파일 자체를 고칩니다**(공식 도움말 예시). 꼭 `-o 새이름.pdf`를 붙이시기 바랍니다.
- ⚠️ **같은 이름의 결과 파일이 있으면 묻지 않고 덮어씁니다**(시연에서 확인).
- 사진으로 만든 PDF는 쪽 크기가 사진 크기를 따라가서(시연: 105.8×141.1cm) 인쇄할 때 **'용지에 맞춤'**을 골라야 합니다.

### 4. 명령어 없이 쓰기 — 끌어다 놓는 `PDF정리.bat`
저희 GitHub 저장소의 `PDF정리.bat`(https://github.com/codekimmy/daily-github-pick/tree/main/2026-12-17-pdfly/demo/tools_win)를 받아 바탕화면 등에 두고, **PDF·사진 파일(여러 개 가능)이나 폴더를 그 위에 끌어다 놓은 뒤 번호를 고르면** 원본과 같은 폴더에 결과가 생깁니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">번호</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과 이름</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">1</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PDF 합치기 — 화면에 보이는 순서대로 하나로 (폴더를 놓으면 그 안 PDF를 <b>이름 순서</b>로). 합치기 전에 순서를 보여 주고 Y/N을 물음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>합친파일.pdf</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">2</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 빼기 — <b>1쪽부터 세는 번호</b>를 넣음 (예: <code>2</code> 또는 <code>2,7-8</code>). .bat가 pdfly 번호(<code>1 6:8</code>)로 바꿔 줌</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>원래이름_쪽뺌.pdf</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">3</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진을 PDF로 — JPG·PNG를 한 장에 한 쪽씩</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>사진모음.pdf</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">4</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">비밀번호 풀기 — 비밀번호를 넣으면 잠금 풀린 사본</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>원래이름_비밀번호풀림.pdf</code></td></tr>
</tbody>
</table>

- 같은 이름이 이미 있으면 `(2)`, `(3)`을 붙여 **덮어쓰지 않습니다.** 끝나면 결과 폴더가 열립니다.
- 순서가 중요하면 파일 이름 앞에 `01_`, `02_`처럼 번호를 붙이고 **폴더째** 놓으시기 바랍니다 (`10_`이 `2_`보다 앞에 오는 일을 막으려면 두 자리로).
- 파이썬이나 pdfly가 없으면 무엇을 설치할지 화면에 안내합니다. 파일 이름에 느낌표(`!`)가 있으면 제대로 처리되지 않을 수 있습니다[추정: 배치 파일 특성].
- .bat 안 명령(`cat`·`rm 1 6:8`·`x2pdf`·`decrypt -p`)은 리눅스에서 같은 옵션으로 확인했고, **.bat 자체는 Windows 실행 확인 전**입니다.

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'python'은(는) 내부 또는 외부 명령 … 아닙니다</code> / <code>'pip'은(는) …</code> / <code>'pdfly'은(는) …</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PATH에 등록 안 됨</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py</code>, <code>py -m pip</code>, <code>py -m pdfly</code>로 씀. 안 되면 파이썬을 다시 설치하며 "Add python.exe to PATH" 체크</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>FileNotDecryptedError: File has not been decrypted</code> → <code>RuntimeError: Error while reading …</code> (빨간 상자 여러 개)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">비밀번호가 걸린 PDF를 넣음 (시연에서 확인)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>py -m pdfly decrypt -p 비밀번호 원본.pdf 풀림.pdf</code>로 사본을 만든 뒤 그 사본을 합침 (<code>PDF정리.bat</code> 4번)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Error: Invalid password.</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">비밀번호가 틀림 (시연에서 확인)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명세서 안내 메일의 비밀번호 규칙(생년월일 등)을 다시 확인</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>RuntimeError: Error while reading 결재표.hwp</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PDF가 아닌 파일(HWP 등)을 넣음 (시연에서 확인)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한/글 문서는 먼저 PDF로 바꿈 (kordoc 편 · 한/글 '다른 이름으로 저장 → PDF')</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>WARNING: Page range 9 is out of bounds</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없는 쪽 번호 (시연에서 확인)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 수를 확인 (<code>py -m pdfly meta 파일.pdf</code>의 Pages) — 0부터 세는 것을 잊지 않기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">엉뚱한 쪽이 빠짐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사람 번호(1부터)를 그대로 넣음 (시연: <code>2</code> → 3쪽이 빠짐)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사람 번호에서 1을 뺀 숫자를 넣거나 <code>PDF정리.bat</code> 2번 사용</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: pdfly 지우기
py -m pip uninstall pdfly
:: 함께 설치된 프로그램(pypdf·fpdf2·cryptography 등 36개)은 남음 — 다른 파이썬 프로그램이 쓸 수 있어 그대로 두어도 됨
```

### 자주 쓰는 명령
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">명령</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">예</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>cat 파일… -o 결과.pdf</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">합치기 · 쪽 뽑기 (파일 뒤에 쪽 범위)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>cat a.pdf b.pdf :3 -o 결과.pdf</code> (a 전부 + b 1~3쪽)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>rm -o 결과.pdf 파일 범위…</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 빼기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>rm -o 결과.pdf 안내문.pdf 1 6:8</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>rotate -o 결과.pdf 파일 90 [범위]</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 돌리기(시계 방향)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>rotate -o 바로.pdf 스캔.pdf 90 :3</code> (1~3쪽)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>x2pdf 사진… -o 결과.pdf</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">사진 → PDF (한 장 = 한 쪽)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>x2pdf 1.jpg 2.jpg -o 사진.pdf</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>decrypt -p 비밀번호 원본 결과</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">비밀번호 풀린 사본</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>decrypt -p 960101 명세서.pdf 풀림.pdf</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>meta 파일</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 수(Pages)·암호 여부 보기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>meta 안내문.pdf</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 범위 읽는 법</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><b>0부터 셈</b>, <code>시작:끝</code>은 끝 번호 앞까지</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>1</code> = 2쪽 · <code>6:8</code> = 7~8쪽 · <code>0:3</code> = 1~3쪽 · <code>-1</code> = 마지막 쪽(앞에 <code>--</code> 필요)</td></tr>
</tbody>
</table>

## 5. 이럴 때 쓰고, 이럴 땐 필요 없습니다
**이럴 때 쓰시기 바랍니다**
- 연말정산·회사·학교에 낼 서류 PDF를 여러 개 묶어 하나로 내야 할 때
- 관리비·보험·카드 안내 PDF에서 광고·빈 쪽을 빼고 보관하고 싶을 때
- 의료비·카드 명세서처럼 합치기 사이트에 올리기 꺼려지는 서류를 다룰 때

**이럴 땐 필요 없습니다**
- PDF 한두 개를 가끔 합치는 정도라면, Edge에 PDF 합치기가 나온 뒤(2027년 1월 예정) Edge로 충분할 수 있습니다
- 명령어·파이썬 설치가 부담스럽다면 화면 프로그램 Filee 편(Day 1)을 보시기 바랍니다
- 스캔한 PDF에서 글자를 찾으려면 ocrmypdf 편, PDF를 워드로 고치려면 pdf2docx 편이 맞습니다

## 6. 자주 묻는 질문
**Q. 무료입니까? 회사에서도 써도 됩니까?**
A. 무료입니다. BSD-3-Clause 라이선스라 회사에서도 쓸 수 있습니다(라이선스 문구는 GitHub 저장소에서 확인하시기 바랍니다).

**Q. 파일이 인터넷으로 나갑니까?**
A. 합치기·쪽 빼기는 내 PC 안에서 처리합니다. 인터넷은 설치할 때만 씁니다.

**Q. 합치는 순서는 어떻게 정합니까?**
A. 명령에 넣은 순서대로입니다. `PDF정리.bat`에 폴더째 놓으면 파일 이름 순서이므로, 이름 앞에 `01_`, `02_`를 붙이시기 바랍니다.

**Q. 2쪽을 빼려고 2를 넣었는데 다른 쪽이 빠졌습니다.**
A. pdfly는 0부터 셉니다. 사람 번호에서 1을 뺀 숫자(2쪽 → `1`)를 넣거나, 1쪽부터 세는 번호를 받는 `PDF정리.bat` 2번을 쓰시기 바랍니다.

**Q. 비밀번호 걸린 카드 명세서도 합쳐집니까?**
A. 바로는 안 됩니다. 비밀번호를 아는 본인 서류라면 `decrypt`로 잠금 풀린 사본을 만든 뒤 합치시기 바랍니다.

## 마무리
PDF 여러 개를 업로드 없이 하나로 묶고 광고 쪽을 빼는 일은 pdfly 명령 한 줄, 또는 저희 `PDF정리.bat`에 끌어다 놓기로 끝납니다. 결과 PDF는 쪽 순서를 한 번 넘겨 보며 확인하시기 바랍니다. 다음에 해결해 드릴 고민이 있으면 댓글로 남겨 주시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-17에 클라우드 작업 공간(리눅스)에서 자동으로 실행한 시연 결과**입니다. 운영자가 직접 검증한 것이 아니며, 버전이나 내 PC 환경(Windows·파이썬 버전)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 저희는 pdfly 제작자(py-pdf)와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(BSD-3-Clause)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI에서만 받으시기 바랍니다.
- 원본 PDF는 보관하고, 결과 PDF의 쪽 순서와 빠진 쪽을 직접 확인하시기 바랍니다. 비밀번호 풀기는 비밀번호를 아는 본인 서류에만 쓰시기 바랍니다.

**태그**: pdfly, PDF 합치기, PDF 병합, PDF 쪽 삭제, PDF 페이지 빼기, 사진 PDF 변환, 연말정산 서류 합치기, 무료 PDF 프로그램, 파이썬, 오픈소스, 오늘의 오픈소스
