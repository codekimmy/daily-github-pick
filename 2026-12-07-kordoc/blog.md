<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
thumbnail.jpg → kordoc 썸네일: 한/글 HWP 파일 꼬리표에서 화살표로 이어진 결재표 글 카드(표 13개), 0.34초 도장, '한컴오피스 없이 HWP를 글로' 글자와 kordoc 이름
hwp2md.png → kordoc HWP → 글 그림: 한/글로 저장한 결재표 HWP를 kordoc가 그린 쪽 그림과, 0.34초 만에 바꾼 글(결재표.md, 919자)에 표 13개와 글상자·결재 구분·검토자 서명 등 글 10곳이 모두 들어간 결과
generate.png → kordoc 공문서 만들기 그림: 메모장 글 21줄(안내문.md)을 0.37초 만에 공문서 HWPX로 만든 결과 쪽 그림, 가·나·다 번호와 표 테두리와 끝 표시가 자동으로 붙고 물결표 표기법 경고 1건
redact.png → kordoc 개인정보 가리기 그림: 가상 가정통신문 원본과 가린 사본을 나란히 놓은 쪽 그림, 전화번호·이메일 6곳(본문 3곳·미리보기 3곳)이 동그라미로 가려졌고 이름 김하늘은 기본으로 그대로 남은 결과
compare-pdf.png → kordoc 대조·PDF 그림: 두 문서 대조 결과 변경 2곳(40명 → 45명, 표는 [표] 표시만)과, 같은 안내문 PDF를 글로 바꾸자 표는 그대로지만 두 곳에서 두 줄이 한 줄로 합쳐진 결과
terminal.gif → kordoc 터미널 시연: 버전 4.25.51 확인 → 한/글 결재표 HWP를 글로 바꿔 표 13개 → 메모장 글을 공문서 HWPX로 만들며 물결표 표기법 경고 → 전화번호·이메일 6곳 가리기 → 두 문서 대조 변경 2곳 순으로 바뀌는 명령 창 화면
-->
# kordoc이란? 한컴오피스 없이 한/글(HWP) 문서를 글로 바꾸고 공문서를 만드는 무료 프로그램 사용법 총정리 (설치법 포함)

> **한 줄 요약** — 한/글(HWP·HWPX)·PDF·워드·엑셀 문서를 글로 풀어 주고, 메모장 글로 공문서 HWPX를 만들고, 전화번호·이메일을 가린 사본을 만드는 무료 명령어 프로그램입니다. 한/글로 저장한 결재표는 0.34초 만에 표 13개가 든 글이 됐고, 메모장 글 21줄은 0.37초 만에 공문서가 됐습니다.
> ⭐ 3,249 (2026-12-07 확인) · 무료 오픈소스 · MIT 라이선스 · 만든 곳 개인 개발자 chrisryugj

> **일반인 쓸모 ★★★½☆ (3.5)** — 학교·관공서 한/글 문서를 자주 받는 한국 사용자에게 쓸 곳이 많고 변환도 1초 안에 끝났지만, 화면 없는 명령어 프로그램이고 기본 설치가 약 700MB라 반 개를 뺐습니다.
> **이걸로 할 수 있는 것**
> 1. **학교·관공서 한/글 문서**를 한컴오피스 없이 글로 바꿔 AI 대화창에 붙여 넣는다
> 2. **메모장으로 쓴 초안**을 번호·표가 붙은 공문서 파일(HWPX)로 만든다
> 3. **게시판에 올리기 전에** 문서 속 전화번호·이메일을 한 번에 가린다

[이미지: thumbnail.jpg | 대체 텍스트: kordoc 썸네일: 한/글 HWP 파일 꼬리표에서 화살표로 이어진 결재표 글 카드(표 13개), 0.34초 도장, '한컴오피스 없이 HWP를 글로' 글자와 kordoc 이름]

## 목차
1. kordoc이란 무엇입니까?
2. 비유로 쉽게 이해하기
3. 실제 화면으로 보기
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 어디에 쓰면 좋을까
6. 자주 묻는 질문

## 1. kordoc이란 무엇입니까?
kordoc(코르독)은 한국에서 많이 쓰는 한/글 문서(HWP·HWPX)를 읽고 쓰는 무료 프로그램입니다. 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)이고, 한컴오피스 없이 한/글 파일을 직접 읽습니다. PDF·워드(DOCX)·엑셀(XLSX)도 읽어서 글(Markdown, 메모장으로 열리는 간단한 서식 글)로 바꿉니다.

거꾸로 메모장으로 쓴 글을 공문서 양식의 HWPX 파일로 만들고, 문서 속 전화번호·이메일을 가리고, 두 문서에서 바뀐 곳을 찾는 기능도 있습니다. 화면은 없고 명령 창에 명령을 넣어 쓰는 프로그램이라, 이 채널이 문서를 끌어다 놓는 `한글문서변환.bat`을 만들었습니다.

## 2. 비유로 쉽게 이해하기
kordoc은 **한글 문서 민원 창구**입니다. 창구 하나에 서류를 내밀면, 일의 종류에 따라 번호 창구가 처리해 줍니다.

- **① 풀어 읽기 창구**: 한/글·PDF·워드·엑셀 서류를 누구나 읽을 수 있는 글로 풀어 줍니다
- **② 양식 꾸미기 창구**: 메모장 글에 '가. 나. 다.' 번호와 표 테두리, '끝.'을 붙여 공문서 양식으로 꾸며 줍니다
- **③ 가림 도장 창구**: 전화번호·이메일 같은 곳에 ●●● 도장을 찍은 사본을 내줍니다
- **④ 대조 창구**: 옛 서류와 새 서류를 나란히 놓고 바뀐 곳을 짚어 줍니다
- 모든 창구는 원본 서류를 바꾸지 않고 새 파일을 내줍니다

## 3. 실제 화면으로 보기
아래는 2026-12-07에 클라우드(리눅스, 그래픽카드 없음, Node.js 22)에서 kordoc 4.25.51을 자동 실행한 결과입니다. 문서는 모두 시연용 가상·합성 자료입니다(결재표는 kordoc GitHub 저장소의 시험용 합성 문서, 안내문은 이 채널이 만든 가상 가정통신문).

> **읽는 법** — 시간은 명령 하나가 시작해서 끝날 때까지 잰 값입니다. '글 10곳'은 결재표 쪽 그림에 보이는 글 10곳이 바꾼 글에 모두 들어 있는지 찾은 결과입니다. 표가 보기 좋은지는 숫자로 잴 수 없으므로 결과를 직접 열어 보고 판단하시기 바랍니다.

<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해 본 것</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">걸린 시간</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">결과</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한/글 결재표(HWP) → 글</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.34초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">표 13개(칸 속 작은 표 포함) · 글 10곳 모두</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">옛 HWP → 새 HWPX</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.52초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">서식 그대로 · 21,138바이트</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">메모장 글 21줄 → 공문서 HWPX</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.37초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가. 나. 다. 번호 · 표 테두리 · '끝.' 자동 · 표기법 경고 1건</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">개인정보 가리기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.57초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">전화번호·이메일 6곳(본문 3 + 숨은 미리보기 3) · 이름은 기본으로 그대로</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">두 문서 대조</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.38초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">변경 2곳 · '40명 → 45명' 보임 · 표는 '[표] → [표]' 표시만</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 안내문 PDF → 글</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">0.57초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">표 칸 그대로 · 2곳에서 두 줄이 한 줄로 합쳐짐</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 보고서 100개 절·표 100개</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">만들기 0.41초 · 읽기 0.50초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">표 100개 모두 · 쪽 그림 21쪽 1.97초</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">18.77초</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">함께 설치되는 프로그램 145개 · 695.2MB (글자 인식용 592.7MB)</td></tr>
</tbody>
</table>

### 한/글 결재표 → 글
한/글로 저장한 결재표(HWP)를 넣자, 0.34초 만에 글 파일이 나왔습니다. 칸 안에 든 작은 표까지 표 13개가 HTML 표로 적혔고, 쪽에 보이는 글 10곳이 모두 들어 있었습니다.

[이미지: hwp2md.png | 대체 텍스트: kordoc HWP → 글 그림: 한/글로 저장한 결재표 HWP를 kordoc가 그린 쪽 그림과, 0.34초 만에 바꾼 글(결재표.md, 919자)에 표 13개와 글상자·결재 구분·검토자 서명 등 글 10곳이 모두 들어간 결과]

### 메모장 글 → 공문서
메모장에 쓴 가상 가정통신문 21줄을 `generate` 명령에 넣자, 0.37초 만에 공문서 HWPX가 만들어졌습니다. 목록에는 '가. 나. 다.' 번호가, 표에는 테두리가, 맨 끝에는 '끝.'이 붙었습니다. 공문서 표기법 검사도 함께 돌아 물결표(~) 띄어쓰기 1곳을 알려 줬습니다.

[이미지: generate.png | 대체 텍스트: kordoc 공문서 만들기 그림: 메모장 글 21줄(안내문.md)을 0.37초 만에 공문서 HWPX로 만든 결과 쪽 그림, 가·나·다 번호와 표 테두리와 끝 표시가 자동으로 붙고 물결표 표기법 경고 1건]

### 전화번호·이메일 가리기
공문서 파일을 `redact` 명령에 넣자, 0.57초 만에 전화번호와 이메일 6곳이 ●로 가려진 사본이 나왔습니다. 본문 3곳에 더해 파일 안에 숨어 있는 미리보기 글 3곳까지 가렸습니다. 다만 사람 이름(김하늘)은 기본으로 가리지 않아서, 이름까지 가리려면 `--rules`로 켜야 합니다.

[이미지: redact.png | 대체 텍스트: kordoc 개인정보 가리기 그림: 가상 가정통신문 원본과 가린 사본을 나란히 놓은 쪽 그림, 전화번호·이메일 6곳(본문 3곳·미리보기 3곳)이 동그라미로 가려졌고 이름 김하늘은 기본으로 그대로 남은 결과]

### 두 문서 대조 · PDF
인원을 40명에서 45명으로 고친 문서와 원래 문서를 대조하자, 0.38초 만에 바뀐 곳 2군데가 나왔습니다. 바뀐 줄은 그대로 보였지만, 표는 '[표] → [표]'로 바뀌었다는 표시만 나왔습니다. 같은 안내문을 PDF로 넣었을 때는 표 칸은 그대로였지만 두 곳에서 두 줄이 한 줄로 합쳐졌습니다.

[이미지: compare-pdf.png | 대체 텍스트: kordoc 대조·PDF 그림: 두 문서 대조 결과 변경 2곳(40명 → 45명, 표는 [표] 표시만)과, 같은 안내문 PDF를 글로 바꾸자 표는 그대로지만 두 곳에서 두 줄이 한 줄로 합쳐진 결과]

### 명령 창 화면
[이미지: terminal.gif | 대체 텍스트: kordoc 터미널 시연: 버전 4.25.51 확인 → 한/글 결재표 HWP를 글로 바꿔 표 13개 → 메모장 글을 공문서 HWPX로 만들며 물결표 표기법 경고 → 전화번호·이메일 6곳 가리기 → 두 문서 대조 변경 2곳 순으로 바뀌는 명령 창 화면]

## 4. Windows에서 쓰는 법 (설치·실행·오류 해결)
> 시연은 클라우드(리눅스)에서 했고, 아래 Windows 방법은 공식 README(지원 운영체제 macOS·Linux·Windows, Node.js 20 이상)·공식 사용법 문서(`docs/usage.md`의 Windows 문제 해결)·npm 패키지 정보·winget 목록(`OpenJS.NodeJS.LTS`)을 바탕으로 정리한 것입니다. **Windows에서 직접 실행해 확인한 것은 아닙니다.** 각 단계의 '성공 화면'과 다르게 나오면 아래 '자주 나는 오류'를 보시기 바랍니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Node.js 20 이상 (LTS 버전 권장, 무료) — npm(Node.js용 설치 도구)이 함께 설치됨</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (한컴오피스 필요 없음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치 크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">기본 약 <b>695MB</b>(함께 설치되는 프로그램 145개, 글자 인식용 프로그램이 약 593MB) · 가볍게 설치하면 약 56MB지만 쪽 그림(PNG)·글자 인식이 안 됨(시연)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">화면이 없는 <b>명령어 프로그램</b> · GitHub 저장소의 <code>한글문서변환.bat</code>에 문서를 끌어다 놓고 번호만 골라 쓸 수 있음</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치할 때 필요. 스캔 문서 글자 인식(<code>--ocr</code>)은 처음 쓸 때 인식 모델(약 18MB)을 내려받는다고 공식 도움말에 적혀 있음(시연 환경에서는 막혀 확인 못 함)</td></tr>
</tbody>
</table>

### 1. Node.js 설치 (한 번만)
1. 명령 프롬프트 열기: `윈도우 키` → `cmd` 입력 → Enter
```cmd
:: Node.js LTS 설치 → "설치 성공" 또는 "Successfully installed"가 나오면 성공
winget install OpenJS.NodeJS.LTS
```
- winget이 없다는 말이 나오면: https://nodejs.org 에서 **LTS** 버전 설치 파일(Windows Installer, .msi)을 받아 실행하고 '다음'을 눌러 설치합니다

### 2. kordoc 설치
**Node.js 설치가 끝나면 명령 프롬프트 창을 닫고 새로 엽니다.**
```cmd
:: Node.js 버전 확인 → "v20." 이상(예: v22.…)이 나오면 성공
node --version

:: kordoc 설치 (-g = 어느 폴더에서나 kordoc 명령을 쓸 수 있게) → "added 145 packages"처럼 나오면 성공
npm install -g kordoc

:: 설치 확인 → "4.25.51"처럼 버전 번호가 나오면 성공
kordoc --version
```
- 설치 없이 한 번만 써 보려면 `npx kordoc 문서.hwp -o 문서.md`처럼 앞에 `npx`를 붙입니다(처음 실행할 때 내려받느라 오래 걸림)
- 디스크가 부족하면 `npm install -g kordoc --omit=optional`(시연 56.3MB). 다만 쪽 그림(PNG)과 스캔 문서 글자 인식은 안 됩니다

### 3. 내 문서로 해 보기
1. 탐색기에서 문서가 있는 폴더(예: `다운로드`)를 열고 **주소창에 `cmd` 입력 → Enter** → 그 폴더에서 명령 창이 열립니다
2. 아래 명령을 붙여 넣습니다. **결과는 같은 폴더에 `-o` 뒤에 쓴 이름으로** 생기고, **원본 문서는 바뀌지 않습니다**. 파일 이름에 띄어쓰기가 있으면 `"가정 통신문.hwp"`처럼 큰따옴표로 감쌉니다
```cmd
:: ① 한/글 문서를 글로 → 통신문.md (메모장으로 열림, PDF·DOCX·XLSX도 같은 방법)
kordoc 통신문.hwp -o 통신문.md

:: ② 옛 HWP를 새 형식 HWPX로 → 통신문_변환.hwpx (서식 그대로)
kordoc to-hwpx 통신문.hwp -o 통신문_변환.hwpx

:: ③ 메모장 글을 공문서로 → 보고서.hwpx (표기법 경고도 함께 나옴)
kordoc generate 보고서.md -o 보고서.hwpx

:: ④ 전화번호·이메일 가린 사본 → 통신문_가림.hwpx (HWP는 .hwp로, PDF는 가린 글 .md로)
kordoc redact 통신문.hwpx -o 통신문_가림.hwpx

:: ⑤ 두 문서 대조 (바뀐 곳만)
kordoc compare 옛안내문.hwpx 새안내문.hwpx

:: ⑥ 쪽마다 그림(PNG)으로 → 쪽그림 폴더에 page_001.png …
kordoc render 통신문.hwpx --format png -d 쪽그림

:: ⑦ 결과 폴더 열기
explorer .
```
- **`-o`로 쓴 이름의 파일이 이미 있으면 묻지 않고 덮어씁니다(시연).** 다른 이름을 쓰거나, 아래 `.bat`을 쓰면 `(2)`를 붙여 덮어쓰지 않습니다
- 가리기는 **자동 검출 보조 도구**입니다(공식 도움말). 이름·주소는 기본으로 가리지 않으므로 `--rules phone,email,name,address`처럼 켜고, 결과는 꼭 사람이 다시 확인하시기 바랍니다. 그림 속 글자는 찾지 못한다고 도움말에 적혀 있습니다
- 메모장으로 글을 쓸 때 제목은 `# 제목`, 큰 항목은 `## 1. 항목`, 목록은 `- 내용`, 표는 `| 칸 | 칸 |` 줄로 씁니다(GitHub 저장소 `2026-12-07-kordoc/demo/sample/안내문.md` 참고)

### 4. 명령어 없이 쓰기 — 끌어다 놓는 실행 파일
- GitHub 저장소의 [`demo/tools_win/한글문서변환.bat`](https://github.com/codekimmy/daily-github-pick/blob/main/2026-12-07-kordoc/demo/tools_win/한글문서변환.bat)을 받아 두고, **문서 파일을 마우스로 끌어 .bat 파일 위에 놓으면** 번호 목록이 나옵니다: 1 글로 읽기(.md) · 2 HWPX로 바꾸기(HWP만) · 3 쪽 그림(PNG) · 4 개인정보 가린 사본
  - 번호를 넣고 Enter → **문서가 있던 폴더**에 `이름.md`·`이름_변환.hwpx`·`이름_쪽그림` 폴더·`이름_가림.hwpx`가 생기고 그 폴더가 열립니다. 같은 이름이 있으면 `(2)`를 붙여 **덮어쓰지 않습니다**
- kordoc이 없으면 무엇을 설치할지 안내하고 멈춥니다
- `.bat` 안 명령(글로 읽기·to-hwpx·render·redact, HWP·HWPX·PDF)은 리눅스에서 같은 옵션으로 확인했고, `.bat` 파일 자체는 Windows에서 실행해 보지 않았습니다

### 5. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면에 나온 말</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>'node'은(는) 내부 또는 외부 명령 … 아닙니다</code> · <code>'kordoc'은(는) …</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Node.js·kordoc이 설치 안 됨, 또는 예전 명령 창을 그대로 씀</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 창을 닫고 새로 열기 → 그래도 안 되면 1·2단계 다시</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>[kordoc] ERROR: 통신문.hwp — 파일 또는 디렉토리를 찾을 수 없습니다</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">파일 이름 오타, 또는 다른 폴더에서 명령 창을 엶</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">탐색기 주소창에 <code>cmd</code>로 그 폴더에서 열기 · 띄어쓰기 있는 이름은 큰따옴표</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>지원하지 않는 파일 형식입니다.</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">확장자만 .hwp이고 실제 한/글 문서가 아님</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">한/글에서 다시 저장하거나 원본 파일 받기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>오류: … 이(가) 이미 있습니다 — 덮어쓰려면 -o 로 경로를 직접 지정하세요</code> (시연 문구, to-hwpx)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">같은 이름 .hwpx가 이미 있음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-o 새이름.hwpx</code> 붙이기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>오류: PNG 래스터에는 sharp가 필요합니다</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>--omit=optional</code>로 가볍게 설치함</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>npm install -g kordoc</code>(기본 설치)로 다시 설치</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>오류: 렌더 미지원 형식(pdf) — 레이아웃 렌더는 HWPX·HWP 만 지원합니다</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PDF는 쪽 그림 만들기를 지원하지 않음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PDF는 글로 읽기(<code>kordoc 파일.pdf -o 파일.md</code>)만</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>OCR 모델 준비 실패</code> (시연 문구)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">스캔 문서 글자 인식 모델을 내려받지 못함(인터넷 차단 등)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">인터넷 연결 확인 · 회사 보안망이면 공식 문서의 '폐쇄망 설치' 안내</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PowerShell에서 <code>npx.ps1 … PSSecurityException</code> (공식 문서)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">PowerShell 기본 보안 정책</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">명령 프롬프트(cmd)에서 실행</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">백신이 kordoc 파일을 격리해 <code>EPERM</code>·<code>ERR_MODULE_NOT_FOUND</code> (공식 문서에 Kaspersky 사례)</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">수식 변환 표가 든 파일을 백신이 잘못 잡음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 문서 안내대로 백신 예외에 설치 폴더 추가 후 다시 설치</td></tr>
</tbody>
</table>

### 6. 지우는 법
```cmd
:: kordoc 지우기
npm uninstall -g kordoc

:: Node.js까지 지우기 (winget 으로 설치했을 때)
winget uninstall OpenJS.NodeJS.LTS
```
- 설치 파일로 Node.js를 설치했다면 `설정` → `앱` → `설치된 앱`에서 Node.js를 찾아 제거합니다. 만든 결과 파일은 지워지지 않습니다
- 글자 인식 모델을 내려받았다면 사용자 폴더의 `.cache\kordoc` 폴더에 남을 수 있습니다[추정: 리눅스 시연에서 모델 저장 위치가 `~/.cache/kordoc/models`]

### 자주 쓰는 옵션
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">명령</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc 문서 -o 결과.md</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">HWP·HWPX·PDF·DOCX·XLSX 등 → 글 (여러 파일은 <code>kordoc *.hwp -d 결과폴더</code> — 공식 README 예시, Windows cmd에서 <code>*</code>가 처리되는지는 확인 필요)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc to-hwpx 문서.hwp -o 새.hwpx</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">옛 HWP → HWPX (서식 그대로, 폴더를 주면 안의 .hwp 모두)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc generate 글.md -o 문서.hwpx</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">글 → 공문서 HWPX (<code>--preset 보고서</code> 등 양식 선택, 공식 도움말)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc redact 문서 -o 가림.hwpx</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">개인정보 가리기 · <code>--rules phone,email,name</code> 고르기 · <code>--dry-run</code> 찾기만</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc compare 옛 새</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">두 문서 대조 (HWP ↔ HWPX처럼 형식이 달라도 됨, 공식 도움말)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc render 문서 --format png -d 폴더</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">HWP·HWPX 쪽 그림 (<code>--format svg</code>·<code>html</code>도 됨, <code>pdf</code>는 puppeteer-core 따로)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>kordoc lint 문서</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공문서 표기법 검사 (날짜·시간·금액·물결표 등)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>-p 1-3</code> · <code>--password 암호</code> · <code>--ocr</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">쪽 범위 · 암호 걸린 문서 · 스캔 문서 글자 인식 (공식 도움말, 시연에서 <code>--ocr</code>은 모델을 받지 못해 확인 못 함)</td></tr>
</tbody>
</table>

## 5. 어디에 쓰면 좋을까
- **가정통신문·공문 읽기**: 한/글 파일을 글로 바꿔 메모장으로 보거나, AI 대화창에 붙여 넣어 요약·번역을 부탁할 수 있습니다(시연 0.34초)
- **초안을 공문서로**: 메모장으로 빠르게 쓴 글을 번호·표가 붙은 HWPX로 만들 수 있습니다(시연 21줄 0.37초)
- **올리기 전 가리기**: 게시판·단톡방에 문서를 올리기 전에 전화번호·이메일을 가린 사본을 만들 수 있습니다(시연 6곳, 사람 확인 필수)
- **고친 곳 찾기**: 옛 문서와 새 문서를 대조해 바뀐 줄을 찾을 수 있습니다(표는 바뀌었다는 표시만)

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. kordoc은 MIT 라이선스라 무료이고 상업적으로도 쓸 수 있습니다(저작권 표시 유지). 함께 내려받는 글자 인식 모델 등은 각자 라이선스가 따로 있습니다.

**Q. 한컴오피스가 있어야 합니까?**
A. 아닙니다. 시연은 한컴오피스가 없는 리눅스에서 했고, 한/글로 저장한 HWP 파일을 바로 읽었습니다.

**Q. 스캔한 문서(그림으로 된 PDF)도 읽습니까?**
A. 공식 도움말에는 `--ocr` 옵션으로 글자를 인식한다고 적혀 있지만, 시연 환경에서는 인식 모델을 내려받지 못해 확인하지 못했습니다.

**Q. 문서가 인터넷으로 나갑니까?**
A. 시연에서 한/글·PDF 변환·가리기·대조는 내 컴퓨터 안에서 처리됐습니다. 글자 인식 모델은 처음 쓸 때 내려받는다고 도움말에 적혀 있고, 공식 문서에는 `KORDOC_OFFLINE=1`로 외부 통신을 모두 막는 방법이 안내돼 있습니다.

**Q. 개인정보 가리기를 믿고 바로 올려도 됩니까?**
A. 아닙니다. 공식 도움말도 자동 검출 보조 도구이니 사람이 최종 확인하라고 안내합니다. 시연에서도 이름은 기본으로 가리지 않았습니다.

## 마무리
kordoc은 한/글 문서를 읽고, 만들고, 가리고, 대조하는 무료 '한글 문서 민원 창구'입니다. 명령 하나가 1초 안에 끝났지만 명령어 프로그램이고 설치가 큰 편이므로, GitHub 저장소의 `.bat`으로 시작해 보고 결과는 꼭 원본과 비교하시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 **2026-12-07에 클라우드 작업 공간(리눅스)에서 자동으로 실행한 시연 결과**입니다. 운영자가 모든 기능을 직접 검증한 것은 아니며, 버전이나 내 PC 환경(Windows·Node.js 버전 등)에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 이 채널은 kordoc 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 공식 GitHub 저장소·npm에서만 받으시기 바랍니다.
- 원본 문서는 따로 보관하고, 변환·가리기 결과는 반드시 원본과 비교해 사람이 확인하시기 바랍니다. 개인정보가 든 문서는 가린 사본을 확인한 뒤에만 공유하시기 바랍니다.

---
**태그**: kordoc, 코르독, 한글 문서 변환, HWP 변환, HWPX, 한컴오피스 없이, 공문서 만들기, 개인정보 가리기, 무료 프로그램, 오픈소스, 오늘의 오픈소스
