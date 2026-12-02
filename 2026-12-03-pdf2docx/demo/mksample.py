"""시연용 가상 PDF 4개를 만든다 (2026-12-03).
- 관리비안내문.pdf : 가상 아파트 12월 관리비 안내 1쪽 (제목·문단·표 10줄·안내 상자)
- 독서모임회의록.pdf : 가상 동네 독서 모임 회의록 2쪽 (제목·글머리표·두 칸 배치·막대그래프 그림·회비 표)
- 글꼴조각본.pdf : 관리비안내문과 같은 내용을 다른 글꼴(Noto Sans CJK, Chromium이 글자마다 조각 글꼴로 넣음)로 만든 것
                   → 띄어쓰기가 글자와 다른 조각으로 들어가 pdf2docx가 띄어쓰기를 버리는지 확인용
- 스캔본.pdf : 관리비안내문 1쪽을 그림(150dpi)으로만 바꾼 PDF (글자 정보 없음 = 스캔한 종이)
모든 이름·숫자는 지어낸 가상 자료. 웹 브라우저(Chromium)의 'PDF로 저장'과 같은 방식으로 만든다.
글꼴: 나눔고딕(Google Fonts, OFL) — ~/.fonts 에 설치. 사용: python mksample.py"""
import os, base64, tempfile, shutil
import fitz
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, "sample"); os.makedirs(S, exist_ok=True)
FONTDIR = os.path.expanduser("~/.fonts")

def css(font):
    return f"""
@page {{ size: A4; margin: 18mm 18mm; }}
body {{ font-family: '{font}'; font-size: 11pt; color:#222; line-height:1.6 }}
h1 {{ font-size: 20pt; margin: 0 0 4mm; color:#1d3b6a }}
h2 {{ font-size: 13.5pt; margin: 7mm 0 2mm; color:#1d3b6a }}
table {{ border-collapse: collapse; width: 100%; margin: 3mm 0 }}
th, td {{ border: 1px solid #888; padding: 2mm 3mm; font-size: 10.5pt }}
th {{ background: #dfe7f3 }}
td.n {{ text-align: right }}
tr.sum td {{ font-weight: 700; background:#f4f1e6 }}
.box {{ border: 1.5px solid #c0392b; padding: 3mm 4mm; margin-top: 5mm; color:#7b1d14 }}
.meta {{ color:#666; font-size: 10pt }}
.cols {{ display:flex; gap: 8mm }} .cols > div {{ flex:1 }}
"""
ROWS = [("일반관리비", 38500, 38500), ("청소비", 12000, 12000), ("경비비", 21400, 21400),
        ("승강기 유지비", 4800, 4800), ("난방비", 31200, 58700), ("급탕비", 9800, 13600),
        ("세대 전기료", 46300, 51900), ("세대 수도료", 15700, 15100)]

def won(v): return f"{v:,}원"
def diff(a, b):
    d = b - a; return "변동 없음" if d == 0 else (f"+{d:,}원" if d > 0 else f"-{-d:,}원")

def notice_html(font):
    rows = "".join(f"<tr><td>{n}</td><td class=n>{won(a)}</td><td class=n>{won(b)}</td><td class=n>{diff(a,b)}</td></tr>" for n, a, b in ROWS)
    ta, tb = sum(r[1] for r in ROWS), sum(r[2] for r in ROWS)
    rows += f"<tr class=sum><td>합계</td><td class=n>{won(ta)}</td><td class=n>{won(tb)}</td><td class=n>{diff(ta,tb)}</td></tr>"
    return f"""<html><head><style>{css(font)}</style></head><body>
<h1>2026년 12월 관리비 안내문</h1>
<p class=meta>가상 행복아파트 관리사무소 · 101동 1203호 (시연용 가상 자료)</p>
<p>입주민 여러분, 12월 관리비를 아래와 같이 안내합니다. 기온이 내려가면서 <b>난방비와 급탕비가 11월보다 늘었습니다.</b>
납부 마감일은 <b>2026년 12월 26일(토)</b>이며, 자동이체를 신청하신 세대는 같은 날 빠져나갑니다.</p>
<h2>항목별 금액</h2>
<table><tr><th>구분</th><th>11월</th><th>12월</th><th>증감</th></tr>{rows}</table>
<h2>이번 달 알림</h2>
<p>12월 14일(월) 오전 10시부터 12시까지 승강기 정기 점검이 있습니다. 점검 시간에는 계단을 이용해 주시기 바랍니다.
분리배출 요일은 매주 수요일과 토요일로 바뀌지 않습니다.</p>
<div class=box>문의: 관리사무소 내선 100 (평일 오전 9시 ~ 오후 6시). 위 금액은 시연을 위해 지어낸 숫자입니다.</div>
</body></html>"""

def chart_png(path):
    W, H = 900, 420; im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(os.path.join(FONTDIR, "NanumGothic-Bold.ttf"), 28)
    fs = ImageFont.truetype(os.path.join(FONTDIR, "NanumGothic-Regular.ttf"), 24)
    data = [("9월", 6), ("10월", 9), ("11월", 8), ("12월", 12)]
    d.text((30, 18), "월별 참석 인원 (가상)", font=f, fill="#1d3b6a")
    base = 360
    for i, (m, v) in enumerate(data):
        x = 120 + i * 190; h = v * 22
        d.rectangle([x, base - h, x + 110, base], fill="#e9a23b")
        d.text((x + 35, base + 10), m, font=fs, fill="#333"); d.text((x + 35, base - h - 34), f"{v}명", font=fs, fill="#333")
    d.line([90, base, W - 40, base], fill="#555", width=2)
    im.save(path)

def minutes_html(font, chart_b64):
    return f"""<html><head><style>{css(font)}</style></head><body>
<h1>가상 동네 독서 모임 12월 회의록</h1>
<p class=meta>2026년 12월 2일(수) 저녁 7시 · 동네 작은도서관 2층 · 참석 12명 (시연용 가상 자료)</p>
<h2>1. 지난달 책 이야기</h2>
<ul><li>11월 책 『겨울 정원 가꾸기』는 참석자 12명 가운데 9명이 끝까지 읽었습니다.</li>
<li>가장 많이 나온 이야기는 베란다에서 키우기 쉬운 허브 세 가지였습니다.</li>
<li>다음 모임부터 읽은 쪽수를 단톡방에 미리 남기기로 했습니다.</li></ul>
<h2>2. 이번 달 책과 다음 달 후보</h2>
<div class=cols><div><b>이번 달 책</b><br>『골목 빵집의 사계절』<br>함께 읽을 범위: 1장 ~ 5장<br>발제: 김하늘 님</div>
<div><b>다음 달 후보 (투표)</b><br>1. 『바다로 가는 기차』 5표<br>2. 『우리 동네 새 이름』 4표<br>3. 『작은 부엌 일기』 3표</div></div>
<h2>3. 참석 인원 변화</h2>
<p>가을부터 참석 인원이 조금씩 늘었습니다. 아래 그림은 9월부터 12월까지 모임에 온 사람 수입니다.</p>
<img src="data:image/png;base64,{chart_b64}" style="width:150mm">
<h2 style="page-break-before:always">4. 회비 정산</h2>
<table><tr><th>날짜</th><th>내용</th><th>들어온 돈</th><th>나간 돈</th><th>남은 돈</th></tr>
<tr><td>12월 1일</td><td>지난달에서 넘어온 돈</td><td class=n>-</td><td class=n>-</td><td class=n>84,000원</td></tr>
<tr><td>12월 2일</td><td>12월 회비 12명 × 5,000원</td><td class=n>60,000원</td><td class=n>-</td><td class=n>144,000원</td></tr>
<tr><td>12월 2일</td><td>다과(귤·떡)</td><td class=n>-</td><td class=n>23,500원</td><td class=n>120,500원</td></tr>
<tr><td>12월 2일</td><td>이번 달 책 2권 구입</td><td class=n>-</td><td class=n>31,000원</td><td class=n>89,500원</td></tr>
<tr class=sum><td colspan=4>12월 말 남은 돈</td><td class=n>89,500원</td></tr></table>
<h2>5. 다음 모임</h2>
<p>2027년 1월 6일(수) 저녁 7시, 같은 장소에서 모입니다. 간식 당번은 박민수 님과 이소라 님입니다.</p>
</body></html>"""

def to_pdf(page, html, out):
    page.set_content(html, wait_until="networkidle"); page.pdf(path=out, format="A4", print_background=True)

if __name__ == "__main__":
    tmp = tempfile.mkdtemp(); cp = os.path.join(tmp, "chart.png"); chart_png(cp)
    b64 = base64.b64encode(open(cp, "rb").read()).decode(); shutil.rmtree(tmp)
    exe = "/opt/pw-browsers/chromium"
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=exe if os.path.exists(exe) else None); pg = b.new_page()
        to_pdf(pg, notice_html("NanumGothic"), os.path.join(S, "관리비안내문.pdf"))
        to_pdf(pg, minutes_html("NanumGothic", b64), os.path.join(S, "독서모임회의록.pdf"))
        to_pdf(pg, notice_html("Noto Sans CJK KR"), os.path.join(S, "글꼴조각본.pdf"))
        b.close()
    # 스캔본: 안내문 1쪽을 150dpi 그림으로만
    src = fitz.open(os.path.join(S, "관리비안내문.pdf")); pix = src[0].get_pixmap(dpi=150)
    out = fitz.open(); pg = out.new_page(width=src[0].rect.width, height=src[0].rect.height)
    pg.insert_image(pg.rect, stream=pix.tobytes("png")); out.save(os.path.join(S, "스캔본.pdf"), deflate=True)
    for n in sorted(os.listdir(S)):
        d = fitz.open(os.path.join(S, n))
        print(n, os.path.getsize(os.path.join(S, n)), "bytes", len(d), "쪽", sorted({f[2] for f in d[0].get_fonts()}))
