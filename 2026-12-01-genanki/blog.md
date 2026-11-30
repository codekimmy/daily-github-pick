<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → genanki 썸네일: 가상 영어 단어장 CSV 카드에서 화살표로 이어진 카드 더미 80장과 '사과'가 보이는 암기 카드 뒷면, 0.02초 도장, '엑셀 단어장 → 암기 카드' 글자
terminal.gif → genanki 터미널 시연: genanki 0.13.1 확인 → 가상 단어장 CSV 앞 4줄 → 예제 파일로 영어단어장.apkg 생성(단어 40개 → 카드 80장) → 파일 크기 56K → Anki 공식 파이썬 라이브러리로 불러온 결과 노트 40개·카드 80장 → 엑셀 저장 CSV(CP949)도 읽힘으로 이어지는 명령 창 화면
cards.png → genanki 두 방향 카드 그림: 가상 영어 단어 40개가 든 CSV 표에서 화살표로 이어진 카드 두 장(apple → 사과, 사과 → apple)과 노트 40개·카드 80장 확인 알약, 만들기 0.02초·파일 52.2KB
cloze.png → genanki 빈칸 카드 그림: 가릴 낱말을 중괄호로 표시한 가상 한국사 문장 10개 목록과, 세종대왕 자리가 빈칸 괄호로 가려진 앞면·답이 파란 글자로 보이는 뒷면 카드, 카드 17장
update.png → genanki 고쳐 다시 넣기 그림: 뜻 3개를 고치고 단어 5개를 더한 단어장을 다시 불러온 결과, genanki 기본 번호는 노트 48개(같은 단어 3쌍), 앞면 글자로 번호를 정하면 노트 45개로 비교한 그림
-->
# genanki란? 엑셀 단어장을 Anki 암기 카드로 바꿔 주는 무료 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 단어 목록을 넣으면 Anki(외운 카드를 잊을 때쯤 다시 보여 주는 무료 암기 카드 프로그램)가 바로 여는 카드 파일(.apkg)을 만들어 주는 무료 파이썬 도구입니다.
> ⭐ 2,832 (2026-12-01 확인) · 무료 오픈소스 · MIT 라이선스

> **일반인 쓸모 ★★★☆☆ (3)** — 가상 영어 단어 40개를 넣자 두 방향 카드 80장이 든 파일이 0.02초 만에 나왔고, 빈칸·그림·소리 카드도 됩니다. 다만 genanki 자체는 명령어도 화면도 없어 파이썬 예제 파일이 있어야 하고, 단순한 단어장은 Anki 자체의 '가져오기'로도 되므로 별 세 개입니다.
> **이걸로 할 수 있는 것**
> 1. 엑셀로 정리한 **영어 단어·자격증 용어**를 Anki 암기 카드로 바꾼다
> 2. 외울 문장에서 낱말을 가려 **빈칸 카드**를 만든다
> 3. **그림·소리를 넣은 낱말 카드**를 파일 하나로 만들어 가족과 나눈다

[이미지: thumbnail.jpg | 대체 텍스트: genanki 썸네일: 가상 영어 단어장 CSV 카드에서 화살표로 이어진 카드 더미 80장과 '사과'가 보이는 암기 카드 뒷면, 0.02초 도장, '엑셀 단어장 → 암기 카드' 글자]

## 목차
1. genanki란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. genanki란 무엇입니까?
genanki(젠 안키)는 단어 목록을 Anki 카드 파일로 만들어 주는 무료 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)입니다. 2017년에 Kerrick Staley가 GitHub 저장소를 만들었고, GitHub 별은 2,832개입니다. 최신 버전은 2023-11-12에 PyPI에 올라온 0.13.1입니다.

genanki는 다른 파이썬 코드가 불러 쓰는 도구라서 명령어도 화면도 없습니다. 그래서 CSV 단어장을 카드 파일로 바꾸는 **예제 파일(단어장만들기.py)과 끌어다 놓는 .bat 파일**을 이 채널 GitHub 저장소에 함께 올려 두었습니다.

## 2. 비유로 쉽게 이해하기
genanki는 **단어 카드 인쇄소**입니다.

- **원고**: 단어 목록(CSV)이 원고이고, 한 줄이 단어 하나입니다
- **카드 틀**: '앞면 영어, 뒷면 뜻' 틀을 정하면 단어 하나로 영→한·한→영 두 장을 찍습니다. 문장 속 낱말을 가리는 빈칸 틀도 있습니다
- **카드 묶음 상자**: 찍은 카드는 그림·소리와 함께 .apkg 상자 하나에 담기고, Anki에서 이 상자를 열어 공부합니다
- **카드 번호**: 원고를 고쳐 다시 찍을 때 카드 번호가 같아야 Anki가 '고친 카드'로 알아봅니다

## 3. 실제 화면으로 보기
아래는 2026-12-01에 클라우드(리눅스, 그래픽카드 없음, CPU 4개, 파이썬 3.13)에서 genanki 0.13.1을 자동 실행한 결과입니다. 단어장·한국사 문장·과일 그림·알림 소리는 시연용으로 직접 만든 **가상 자료**입니다. 작업 공간에 Anki 화면 프로그램이 없어서, 만든 파일은 **Anki 공식 파이썬 라이브러리(anki 26.09.4)로 불러와** 단어·카드 수와 카드 글자를 확인했습니다.

[이미지: terminal.gif | 대체 텍스트: genanki 터미널 시연: genanki 0.13.1 확인 → 가상 단어장 CSV 앞 4줄 → 예제 파일로 영어단어장.apkg 생성(단어 40개 → 카드 80장) → 파일 크기 56K → Anki 공식 파이썬 라이브러리로 불러온 결과 노트 40개·카드 80장 → 엑셀 저장 CSV(CP949)도 읽힘으로 이어지는 명령 창 화면]

**① 단어 40개 → 카드 80장** — 앞면·뒷면·예문 세 칸으로 된 가상 단어 40개를 예제 파일에 넣자, **0.02초** 만에 52.2KB짜리 `영어단어장.apkg`가 생겼습니다. 단어 하나로 영→한·한→영 두 장을 만들어 카드는 80장이고, Anki 라이브러리로 불러오자 단어 40개·카드 80장이 그대로 들어갔습니다.

[이미지: cards.png | 대체 텍스트: genanki 두 방향 카드 그림: 가상 영어 단어 40개가 든 CSV 표에서 화살표로 이어진 카드 두 장(apple → 사과, 사과 → apple)과 노트 40개·카드 80장 확인 알약, 만들기 0.02초·파일 52.2KB]

**② 빈칸 카드** — `{{c1::세종대왕}}은 {{c2::1443}}년에 …`처럼 가릴 낱말을 표시한 가상 한국사 문장 10개를 넣자, 빈칸마다 한 장씩 **카드 17장**이 나왔습니다. 세종대왕을 가린 카드의 앞면은 `[...]은 1443년에 훈민정음을 만들었다`로 보였습니다.

[이미지: cloze.png | 대체 텍스트: genanki 빈칸 카드 그림: 가릴 낱말을 중괄호로 표시한 가상 한국사 문장 10개 목록과, 세종대왕 자리가 빈칸 괄호로 가려진 앞면·답이 파란 글자로 보이는 뒷면 카드, 카드 17장]

**③ 그림·소리** — 직접 그린 과일 그림 5장과 알림 소리 1개를 넣은 카드 5장은 77KB 파일 하나에 담겼고, 불러온 뒤 Anki 그림 폴더에 6개 모두 들어갔습니다.

**④ 고쳐서 다시 넣기** — 뜻 3개를 고치고 단어 5개를 더해 다시 불러오자, **genanki 기본 번호로는 단어가 48개**가 되어 고친 3개가 새 단어로 한 번 더 생겼습니다. **카드 번호를 앞면 글자로 정하자 45개**가 되고 고친 뜻으로 바뀌었습니다. 예제 파일은 처음부터 이 방식입니다.

[이미지: update.png | 대체 텍스트: genanki 고쳐 다시 넣기 그림: 뜻 3개를 고치고 단어 5개를 더한 단어장을 다시 불러온 결과, genanki 기본 번호는 노트 48개(같은 단어 3쌍), 앞면 글자로 번호를 정하면 노트 45개로 비교한 그림]

**⑤ 엑셀 CSV·큰 단어장** — 한국어 Windows 엑셀의 'CSV(쉼표로 분리)'는 CP949 형식으로 저장될 때가 많은데, 이 형식을 UTF-8로 읽으면 `UnicodeDecodeError`가 났습니다. 예제 파일은 CP949로 다시 읽어 40개 모두 성공했습니다. 가상 단어 1만 개는 **0.24초** 만에 카드 2만 장(3.12MB)이 나왔고, 불러오기는 0.17초였습니다.

> **읽는 법** — '만들기' 시간은 파이썬 안에서 CSV를 읽어 .apkg를 다 쓸 때까지 걸린 시간(파이썬을 켜는 시간 제외)입니다. '단어(노트)'는 CSV 한 줄, '카드'는 Anki가 보여 주는 문제 한 장입니다. 내 PC에서는 시간이 다를 수 있습니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해 본 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">걸린 시간</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 단어 40개 · 두 방향</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카드 80장 · 52.2KB · 불러오기 40개/80장 그대로</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.02초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 단어장 · <code>--한쪽만</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카드 40장</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.01초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 한국사 문장 10개 · 빈칸</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카드 17장</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.01초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그림 5장 + 소리 1개</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카드 5장 · 77KB · 파일 6개 모두 들어감</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.02초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">고쳐서 다시 넣기 · 기본 번호 / 앞면 번호</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">48개(같은 단어 3쌍) / 45개(고친 뜻 반영)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">엑셀 CSV(CP949)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">UTF-8로는 오류 → 예제 파일은 40개 성공</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">—</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 단어 1만 개</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카드 2만 장 · 3.12MB · 불러오기 0.17초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.24초</td></tr>
</tbody>
</table>

**아쉬운 점** — genanki만으로는 명령어·화면이 없어 파이썬 예제 파일이 필요합니다. 단순한 단어장은 Anki의 `파일 → 가져오기`로도 CSV를 불러올 수 있습니다(Anki 공식 설명서). 카드 번호를 정하지 않고 다시 만들면 같은 단어가 또 생겼고, 마지막 버전은 2023년 11월에 나왔습니다. Anki 화면 프로그램에서 여는 것은 시연하지 못했습니다.

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 방법은 genanki 공식 README·PyPI 설치 파일 목록(모든 운영체제용 py3-none-any)·Anki 공식 설명서·winget 목록을 바탕으로 정리했습니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.**

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 3 (시연은 3.13) + genanki 0.13.1</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Anki (PC용 무료, https://apps.ankiweb.net)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">GitHub 저장소의 단어장만들기.py · 단어장만들기.bat (같은 폴더에)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치 크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 프로그램 4개 포함 약 3.6MB (시연 리눅스)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">genanki는 화면 없음 · .bat에 CSV 끌어다 놓기 · 공부는 Anki 화면에서</td></tr>
</tbody>
</table>

### 1. 파이썬과 Anki 설치 (한 번만)
명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: 파이썬 3.13 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install Python.Python.3.13
```
- winget이 없다는 말이 나오면 https://www.python.org/downloads/ 에서 받아 첫 화면의 **Add python.exe to PATH에 체크**한 뒤 Install Now를 누릅니다
- Anki는 https://apps.ankiweb.net 에서 Windows용 설치 파일을 받아 설치합니다 (휴대폰: 안드로이드 AnkiDroid 무료 · 아이폰 AnkiMobile 유료, Anki 공식 설명서 기준)

### 2. genanki 설치
**파이썬 설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: 파이썬 확인 → "Python 3.13.…"이 나오면 성공
py --version

:: genanki 설치 → 마지막 줄에 "Successfully installed … genanki-0.13.1 …"이 나오면 성공
py -m pip install genanki

:: 설치 확인 → 아무 글자 없이 다음 줄로 넘어가면 성공
py -c "import genanki"
```

### 3. 내 단어장으로 해 보기
1. 엑셀에서 A열 앞면, B열 뒷면, C열 예문(없어도 됨)으로 적고 **'CSV UTF-8(쉼표로 분리)' 또는 'CSV(쉼표로 분리)'**로 저장합니다
2. 받은 `단어장만들기.py`를 CSV와 같은 폴더에 둡니다
3. 탐색기 **주소창에 `cmd` 입력 → Enter**로 그 폴더에서 명령 창을 엽니다
```cmd
:: ① 두 방향 카드 → 영어단어장.apkg
py 단어장만들기.py 영어단어장.csv

:: ② 앞→뒤 카드만
py 단어장만들기.py 영어단어장.csv --한쪽만

:: ③ 띄어쓰기가 있는 이름은 큰따옴표
py 단어장만들기.py "토익 단어 1주차.csv"

:: ④ 결과 폴더 열기
explorer .
```
- 결과는 **CSV와 같은 폴더에 `CSV이름.apkg`**로 생기고 원본은 바뀌지 않습니다. 같은 이름 .apkg는 묻지 않고 덮어씁니다(시연)
- Anki를 켠 뒤 .apkg를 두 번 누르거나 `파일 → 가져오기`로 불러옵니다 (Anki 공식 설명서 기준)
- 고쳐 다시 만들어도 예제 파일은 카드 번호를 앞면 글자로 정해 고친 뜻으로 바뀝니다. 앞면 글자를 고치면 다른 단어로 봅니다

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
GitHub 저장소의 `단어장만들기.bat`과 `단어장만들기.py`를 같은 폴더에 두고, **.bat 위에 CSV를 끌어다 놓으면**(여러 개 가능) `1 = 두 방향, 2 = 앞→뒤만`을 묻고 CSV 옆에 .apkg를 만든 뒤 그 폴더를 엽니다. 같은 이름이 있으면 덮어쓸지 먼저 묻고, 파이썬·genanki가 없으면 설치 안내를 보여 줍니다. 안의 명령은 리눅스에서 같은 옵션으로 확인했고, .bat 자체는 Windows에서 실행해 보지 않았습니다.

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">'py'은(는) 내부 또는 외부 명령 … 아닙니다</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파이썬 미설치 또는 예전 명령 창</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 새로 열기 → 1단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">ModuleNotFoundError: No module named 'genanki'</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">genanki 미설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">py -m pip install genanki</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">can't open file '…단어장만들기.py'</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일이 그 폴더에 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일을 CSV와 같은 폴더에 두기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">FileNotFoundError: … No such file or directory</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">CSV 이름이 틀림·따옴표 빠짐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">dir로 확인, "내 단어장.csv"처럼 큰따옴표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">CSV 글자 형식을 읽지 못했습니다</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">UTF-8·CP949가 아닌 형식</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">엑셀에서 'CSV UTF-8'로 다시 저장</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Anki에 같은 단어가 두 번 생김</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">카드 번호를 정하지 않고 다시 만듦</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일처럼 앞면 글자로 번호 정하기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">고친 뜻이 반영되지 않음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">1초 안에 다시 만들어 더 새 것으로 안 봄</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">잠깐 뒤 다시 만들기</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: genanki 지우기
py -m pip uninstall genanki
```
- Anki는 `설정` → `앱` → `설치된 앱`에서 제거합니다. 만든 .apkg와 CSV는 남습니다

### 자주 쓰는 옵션 (예제 파일)
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">바꿀 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">방법</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">앞→뒤 카드만</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 끝에 --한쪽만</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Anki 속 단어장 이름</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">CSV 파일 이름을 바꾸기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">글자 크기·색</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">예제 파일의 css= 한 줄</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **엑셀로 정리한 영어 단어·자격증 용어** → CSV를 .bat에 끌어다 놓아 카드 파일로
- **외울 문장(한국사·법조문)** → 낱말을 가린 빈칸 카드 (파이썬 코드 필요)
- **그림·소리 낱말 카드** → .apkg 파일 하나로 가족과 나누기

## 6. 자주 묻는 질문
**Q. 무료입니까?**
**A.** genanki는 MIT 라이선스로 무료이고 상업적으로도 쓸 수 있습니다. Anki는 PC용이 무료이고, 아이폰 앱(AnkiMobile)은 유료입니다(Anki 공식 설명서).

**Q. Anki만으로는 안 됩니까?**
**A.** 단순한 단어장은 Anki의 `파일 → 가져오기`로도 CSV를 불러올 수 있습니다. genanki는 같은 단어장을 여러 번 고쳐 만들거나, 빈칸·그림·소리 카드를 한꺼번에 만들 때 쓸모가 큽니다.

**Q. 단어장을 고쳐 다시 넣으면 카드가 두 개씩 생깁니까?**
**A.** genanki 기본 방식으로는 고친 단어가 새 카드로 또 생겼습니다(시연: 48개). 예제 파일은 카드 번호를 앞면 글자로 정해 고친 뜻으로 바뀌었습니다(45개).

**Q. 공부 기록이 지워집니까?**
**A.** 시연은 공부 기록 없이 빈 모음집에 불러온 결과라 확인하지 못했습니다. 이미 공부 중인 모음집에 불러오기 전에는 Anki 백업을 먼저 해 두시기 바랍니다.

**Q. 휴대폰에서도 됩니까?**
**A.** 휴대폰 앱(AnkiDroid·AnkiMobile)으로 옮기는 것은 시연하지 않았습니다. PC의 Anki에서 불러온 뒤 휴대폰으로 옮기는 방법은 Anki 공식 설명서의 동기화 안내를 확인하시기 바랍니다.

## 마무리
genanki는 단어 목록을 Anki 카드 파일로 찍어 주는 '단어 카드 인쇄소'입니다. 시연에서 가상 단어 40개가 0.02초 만에 카드 80장이 되었고, 빈칸·그림·소리 카드도 만들어졌습니다. 다만 파이썬 예제 파일이 필요하고, 단어장을 고쳐 다시 만들 때는 카드 번호를 고정해야 같은 단어가 또 생기지 않습니다. 예제 파일과 시연 코드는 GitHub 저장소 https://github.com/codekimmy/daily-github-pick/tree/main/2026-12-01-genanki 에 있습니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-01에 클라우드 작업 공간(리눅스)에서 시연용 가상 단어장·가상 문장·직접 그린 그림으로 자동 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·파이썬·Anki 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 genanki·Anki 제작자와 관련이 없고, 광고·제휴가 아닙니다. genanki는 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·PyPI·Anki 공식 사이트에서만 받으시기 바랍니다.
- 만든 카드는 Anki에서 내용을 꼭 확인하시기 바랍니다. 공부 중인 모음집에 불러오기 전에는 Anki 백업을 먼저 해 두시고, 남이 만든 교재 내용을 카드로 나눌 때는 저작권을 확인하시기 바랍니다.

---
**태그**: genanki, 젠안키, 안키, Anki, 암기카드, 단어장만들기, 영어단어암기, 엑셀단어장, 빈칸카드, 파이썬프로그램, 무료프로그램, 오픈소스
