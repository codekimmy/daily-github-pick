<!-- 티스토리: 마크다운 모드로 붙여넣기. 이미지는 media/ 폴더 파일 업로드 -->
<!-- 표: 마크다운으로 쓴 뒤 커밋 전에 python3 tools/blog_tables.py 날짜폴더/blog.md → 테두리 있는 HTML 표로 바뀜 (GUIDE 4장) -->
<!-- ✍️ PC 직접 녹화 편 초안 (GUIDE 9장): [녹화 후 채움] 자리는 운영자 PC 녹화 뒤 숫자 표로 채운다. 결과 그림·썸네일도 녹화 뒤에 만든다 -->
<!-- 🖼️ 이미지 대체 텍스트 (티스토리에서 이미지 클릭 → '대체 텍스트' 칸에 붙여넣기, GUIDE 5-2장)
가상강의_가계부.png → Buzz 시연용 가상 강의 화면: 12월 날짜·항목·금액 7줄과 합계 칸 =SUM(C2:C8)이 있는 가상 가계부 표, 오른쪽에 합계 구하는 순서 4단계와 487,000원
-->
# 녹음 텍스트 변환 무료 프로그램 Buzz — 회의·강의 녹음을 인터넷 없이 내 PC에서 글로 받아 적는 법 (설치법 포함)

> **고민** — 회의·강의 녹음을 글로 받아 적고 싶은데, 받아쓰기 서비스는 녹음 파일을 서버에 올려야 하고 무료로 쓸 수 있는 시간도 정해져 있습니다.
> **결과** — 무료 프로그램 Buzz에 가상 회의 녹음(약 1분)을 넣자 `[녹화 후 채움]`초 만에 회의록 글이 나왔고, 날짜·시간·금액 같은 핵심 정보 9개 중 `[녹화 후 채움]`개가 그대로 나왔습니다. 인터넷을 끈 상태에서도 `[녹화 후 채움]`.
> ⭐ 약 2.19만 (GitHub 페이지 표시) · 무료 오픈소스 · MIT 라이선스 · 1.4.5 (2026-08-23)

> **일반인 쓸모 ★★★★☆ (4, 녹화 후 확정)** — 설치 파일로 설치하고 화면에서 파일을 넣어 '실행'만 누르면 되지만, 설치 파일이 2.7GB로 크고 서명이 없어 경고 창이 뜹니다.
> **이걸로 할 수 있는 것**
> 1. **휴대폰으로 녹음한 회의**를 넣어 회의록 초안(.txt)을 만든다
> 2. **강의·설명 영상**을 넣어 자막 파일(.srt)을 만든다
> 3. **전화로 불러 주는 주소·메모**를 마이크로 들으며 실시간으로 받아 적는다

## 목차
1. 보통은 이렇게 합니다
2. Buzz란 무엇입니까?
3. 실제 화면으로 보기 (상황 3가지 + 안 되는 경우)
4. Windows에서 쓰는 법 (설치·실행·오류 해결)
5. 이럴 때 쓰고, 이럴 땐 필요 없습니다
6. 자주 묻는 질문

## 1. 보통은 이렇게 합니다
- **받아쓰기 서비스(네이버 클로바노트 등)** — 녹음 파일을 서비스의 서버로 올려 받아 적습니다. 무료로 쓸 수 있는 시간이 정해져 있습니다(네이버 정식 출시 보도자료 2023-11-13 기준 '프로모션 기간 월 최대 600분 무료'. 지금 한도는 공식 앱에서 확인하시기 바랍니다)
- **Windows 기본 음성 입력(`Windows 키 + H`)** — 마이크에 대고 말한 것을 받아 적습니다. 한국어를 지원하고 인터넷이 필요합니다. 마이크로소프트 안내에는 마이크로 받아쓰는 방법만 나와 있고, 이미 녹음한 파일을 넣는 방법은 없습니다(Microsoft 지원 페이지, 2026-12-14 확인)

Buzz는 **녹음 파일·영상 파일을 넣을 수 있고**, 받아쓰기 모델을 처음 한 번 받은 뒤에는 **녹음을 밖으로 보내지 않고 내 PC 안에서** 받아 적으며, 쓸 수 있는 시간 제한이 없습니다.

## 2. Buzz란 무엇입니까?
Buzz(버즈)는 녹음·영상 파일을 넣거나 마이크로 말하면, 그 말을 글(.txt)이나 자막(.srt·.vtt)으로 받아 적어 주는 무료 화면 프로그램입니다. 오픈소스(누구나 무료로 쓰고 고칠 수 있게 공개된 프로그램)이고, OpenAI가 공개한 받아쓰기 모델 Whisper(위스퍼)를 씁니다. 명령어 없이 마우스로 씁니다.

쉽게 말해 **내 책상 옆에 앉은 받아쓰기 비서**입니다. 녹음기를 건네면 처음부터 끝까지 듣고 공책에 받아 적어 줍니다. 비서가 녹음을 들고 밖으로 나가지 않으므로 녹음 내용이 내 PC 밖으로 나가지 않습니다. 다만 비서도 잘못 들을 때가 있으므로, 날짜·금액·전화번호는 사람이 녹음과 맞춰 봐야 합니다.

## 3. 실제 화면으로 보기
운영자 PC(`[녹화 후 채움: Windows 버전 · CPU · 메모리]`)에서 Buzz `[녹화 후 채움: 버전]`과 Whisper.cpp `small` 모델로 실행한 화면입니다. 녹음은 모두 시연용으로 만든 가상 대본을 소리 내어 읽은 것입니다.

> **읽는 법** — '그대로 나온 글자'는 띄어쓰기·문장부호를 뺀 대본 글자 가운데 받아쓴 글에도 그대로 나온 글자 수입니다. '핵심 정보'는 날짜·시간·금액처럼 틀리면 곤란한 말을 하나씩 찾아본 결과입니다.

### 상황 ① 휴대폰으로 녹음한 가상 주간 회의 (약 1분)
가상 회의 녹음 파일을 넣자 `[녹화 후 채움]`초 만에 회의록 글이 나왔습니다. 대본 289자 중 `[녹화 후 채움]`자가 그대로 나왔고, 핵심 정보 9개(12월 26일, 오후 3시, 40명, 120만 원 등) 중 `[녹화 후 채움]`개가 그대로 나왔습니다. Wi-Fi를 끈 상태에서 같은 파일을 넣어도 `[녹화 후 채움]`.

### 상황 ② 가상 엑셀 강의 영상 → 자막 파일
아래 가상 가계부 화면을 띄우고 설명하는 강의 영상(약 50초)을 넣고 SRT로 내보내자, 영상과 함께 띄울 자막 파일이 `[녹화 후 채움]`초 만에 만들어졌습니다. SUM·SUMIF·487,000원 3개 중 `[녹화 후 채움]`개가 그대로 나왔습니다.

[이미지: 가상강의_가계부.png | 대체 텍스트: Buzz 시연용 가상 강의 화면: 12월 날짜·항목·금액 7줄과 합계 칸 =SUM(C2:C8)이 있는 가상 가계부 표, 오른쪽에 합계 구하는 순서 4단계와 487,000원]

### 상황 ③ 전화로 불러 주는 가상 택배 주소를 실시간으로
'실시간 녹음'을 켜고 가상 택배 주소를 불러 주자, 말한 뒤 약 `[녹화 후 채움]`초 만에 글이 화면에 이어서 나타났습니다. 주소·연락처 등 핵심 정보 5개 중 `[녹화 후 채움]`개가 그대로 나왔습니다.

### 안 되는 경우
음악을 스피커로 크게 틀어 놓고 같은 회의 대본을 녹음하자, 289자 중 `[녹화 후 채움]`자만 그대로 나왔습니다. 녹음할 때 주변 소리를 줄이고, 이미 녹음한 파일이라면 Buzz의 `음성만 추출` 설정을 켜거나 저희가 앞서 다룬 잡음 줄이기 편(noisereduce)으로 잡음을 먼저 줄여 보시기 바랍니다.

## 4. Windows에서 쓰는 법
> 아래 순서는 Buzz 공식 README·문서·한국어 번역 파일을 바탕으로 정리했습니다. **운영자 PC 녹화 전 초안이므로 아직 Windows에서 실행해 확인한 것은 아닙니다.** 버튼 이름은 한국어 화면 기준이며 버전에 따라 다를 수 있습니다.

### 0. 준비물
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">항목</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">내용</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">운영체제</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows 10·11 (64비트)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">필요한 프로그램</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (파이썬 설치 필요 없음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">따로 설치할 것</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없음 (컴퓨터 소리를 받아 적을 때만 VB CABLE 같은 가상 오디오 장치)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">받을 파일</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Buzz-1.4.5-Windows-X64.zip</code> 2.7GB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">받아쓰기 모델</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Whisper.cpp <code>small</code> 466 MiB (처음 한 번, 인터넷 필요)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">그래픽카드</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">없어도 됨 (Whisper.cpp로 CPU 실행)</td></tr>
</tbody>
</table>

### 1. 받기
1. 공식 README가 안내하는 SourceForge 주소 `https://sourceforge.net/projects/buzz-captions/files/`를 엽니다
2. `Buzz-1.4.5-Windows-X64.zip`을 받고, 마우스 오른쪽 단추 → `모두 압축 풀기`를 누릅니다

### 2. 설치
1. 압축을 푼 폴더의 설치 파일을 마우스로 두 번 누릅니다
2. 파란 경고 창 'Windows의 PC 보호'가 뜨면 `추가 정보` → `실행`을 누릅니다. Buzz 설치 파일은 서명되지 않아 이 경고가 뜹니다(공식 README). 공식 주소에서 받은 파일일 때만 실행하시기 바랍니다
3. 설치 창에서 `Next`를 눌러 설치하고, 시작 메뉴에서 `Buzz`를 엽니다 → Buzz 창이 뜨면 성공입니다

### 3. 받아쓰기 모델 받기 (처음 한 번)
`도움말` → `환경설정` → `모델` 탭 → 종류 **Whisper.cpp**, 크기 **small** → `다운로드`

### 4. 내 녹음 파일로 해 보기
1. `파일` → `파일 가져오기...`(또는 `Ctrl + O`)로 녹음(m4a·mp3·wav)이나 영상(mp4)을 고릅니다
2. 작업 **받아쓰기**, 언어 **한국어**(자동 감지보다 직접 고르기를 공식 문서가 권함), 모델 **Whisper.cpp · small**
3. `실행` → 상태가 `완료`가 되면 그 줄을 두 번 눌러 받아쓴 글을 엽니다
4. `내보내기` → **텍스트 파일(.txt)**(회의록) 또는 **SRT**(자막) → 저장할 곳 고르기

결과 파일은 내보내기에서 고른 폴더에 생기고, 원본 녹음은 바뀌지 않습니다. 여러 개는 `파일` → `폴더 가져오기...`로 폴더째 넣습니다.

### 5. 마이크로 바로 받아 적기
`실시간 녹음` → 마이크 고르기 → 언어 **한국어** → `녹음`. 말하는 대로 화면에 글이 이어서 나타납니다.

### 6. 자주 나는 오류와 해결
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">화면·증상</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">원인</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">해결</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">'Windows의 PC 보호' 파란 창</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">설치 파일에 서명이 없음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">공식 주소에서 받은 파일이면 <code>추가 정보</code> → <code>실행</code></td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">받아쓰기가 너무 느림</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모델이 PC에 비해 큼</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>base</code>·<code>small</code> 같은 작은 모델, Whisper.cpp로 바꾸기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>Unanticipated host error[PaErrorCode-9999]</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Windows가 마이크 사용을 막음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>설정</code> → <code>개인 정보</code> → <code>마이크</code>에서 허용</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Buzz가 갑자기 꺼짐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모델 파일이 덜 받아짐</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>환경설정</code> → <code>모델</code>에서 지우고 다시 받기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">유튜브 소리를 못 받아 적음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">Buzz는 마이크 소리만 들음</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">가상 오디오 장치(VB CABLE)를 마이크로 고르기</td></tr>
</tbody>
</table>

(위 표는 Buzz 공식 FAQ에 적힌 문제입니다. 녹화에서 실제로 본 오류는 녹화 뒤에 더합니다.)

### 7. 지우는 법
`설정` → `앱` → `설치된 앱` → `Buzz` → `제거`. 받아쓰기 모델은 따로 남으므로 아래 폴더의 파일도 지웁니다.
```cmd
:: 모델 폴더 열기 (Buzz 공식 FAQ의 저장 위치)
explorer "%USERPROFILE%\AppData\Local\Buzz\Buzz\Cache"
```

### 자주 쓰는 설정
<table style="border-collapse: collapse; width: 100%; border: 1px solid #bbbbbb;" border="1" data-ke-align="alignLeft">
<thead>
<tr><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">설정</th><th style="border: 1px solid #bbbbbb; padding: 6px 10px; background-color: #f3f3f3; text-align: left;">하는 일</th></tr>
</thead>
<tbody>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">모델 크기</td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">작을수록 빠르고 틀린 글자가 많음. tiny 75 MiB · base 142 MiB · small 466 MiB · medium 1.5 GiB · large-v3 2.9 GiB</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>고급...</code> → <code>초기 프롬프트</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">자주 틀리는 이름·낱말을 미리 적어 두기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>음성만 추출</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">목소리만 뽑아 받아 적기 (잡음 섞인 녹음)</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>화자 구분</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">받아쓴 글에 말한 사람마다 이름표 붙이기</td></tr>
<tr><td style="border: 1px solid #bbbbbb; padding: 6px 10px;"><code>영어로 번역</code></td><td style="border: 1px solid #bbbbbb; padding: 6px 10px;">받아 적으면서 영어로 옮기기</td></tr>
</tbody>
</table>

## 5. 이럴 때 쓰고, 이럴 땐 필요 없습니다
**이럴 때 쓰시기 바랍니다**
- 회의·강의·인터뷰 녹음 파일을 글로 정리할 때
- 녹음을 남의 서버에 올리고 싶지 않을 때
- 받아쓰기 서비스의 무료 시간이 모자랄 때

**이럴 땐 필요 없습니다**
- 짧은 메모를 그때그때 말로 입력할 때는 `Windows 키 + H` 음성 입력으로 충분합니다
- 지금 쓰는 받아쓰기 서비스의 무료 시간 안에서 충분하고, 녹음을 서버에 올려도 괜찮을 때

## 6. 자주 묻는 질문
**Q. 무료입니까?**
A. 네. MIT 라이선스의 무료 오픈소스입니다.

**Q. 녹음이 인터넷으로 나갑니까?**
A. 처음 한 번 받아쓰기 모델을 받을 때만 인터넷을 씁니다. 그 뒤로는 인터넷 없이 받아 적는다고 공식 FAQ에 적혀 있습니다. 다만 환경설정에서 'OpenAI API' 방식을 직접 고르면 녹음이 OpenAI 서버로 갑니다.

**Q. 그래픽카드가 필요합니까?**
A. 아닙니다. 공식 FAQ는 그래픽카드가 없으면 Whisper.cpp를 고르라고 안내합니다. 시연도 그래픽카드 없이 실행합니다.

**Q. 한국어를 정확히 받아 적습니까?**
A. 시연에서는 대본 289자 중 `[녹화 후 채움]`자가 그대로 나왔습니다. 날짜·금액·전화번호는 꼭 녹음과 대조하시기 바랍니다.

**Q. 말한 사람을 구분합니까?**
A. 받아쓴 글을 열고 `화자 구분`을 누르면 말한 사람마다 이름표를 붙입니다(공식 문서). 목소리가 겹치면 틀릴 수 있다고 공식 문서에 적혀 있습니다.

## 마무리
녹음 파일을 서버에 올리지 않고 글로 받아 적고 싶다면 Buzz가 한 가지 방법이 됩니다. 받아 적은 글은 날짜·금액만큼은 녹음과 한 번 더 맞춰 보는 것이 좋습니다. 다음에 해결해 드릴 고민을 댓글로 남겨 주시기 바랍니다.

## ⚠️ 유의사항
※ 이 글은 오픈소스 프로젝트를 소개하는 정보 제공용이며, 특정 프로그램 사용을 권하거나 결과를 보장하지 않습니다.

- 글에 나온 실행 결과는 `[녹화 후 채움: 날짜]` 운영자 PC(`[녹화 후 채움: Windows 버전]`, `[녹화 후 채움: CPU·메모리·그래픽카드]`)에서 실행한 화면이며, PC 사양·버전에 따라 다를 수 있습니다.
- 별 수·버전·기능은 작성 시점 기준이며 바뀔 수 있습니다. 설치 전에 공식 GitHub 저장소를 꼭 확인하시기 바랍니다.
- 저희는 Buzz 제작자와 관련이 없고, 광고·제휴가 아닙니다. 프로그램은 제작자의 라이선스(MIT)를 따릅니다.
- 프로그램 설치·사용으로 생기는 문제(파일 손상, 데이터 손실, 보안 문제 등)의 책임은 사용자에게 있습니다. 중요한 파일은 먼저 백업하고, 공식 GitHub 저장소·공식 다운로드 주소에서만 받으시기 바랍니다.
- Buzz 설치 파일은 서명되지 않아 Windows 경고 창이 뜹니다. 공식 주소에서 받은 파일인지 확인한 뒤 실행하시기 바랍니다.
- 받아 적은 글에는 틀린 내용이 있을 수 있습니다. 날짜·금액·전화번호는 녹음과 대조하시기 바랍니다.

**태그**: Buzz, 버즈, 녹음 텍스트 변환, 음성 텍스트 변환 무료, 회의록 자동 작성, 받아쓰기 프로그램, 자막 만들기, Whisper, 위스퍼, 무료 프로그램, 오픈소스, 오늘의 오픈소스
