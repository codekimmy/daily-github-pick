"""시연용 가상 PDF·사진 만들기 → demo/sample/ (모두 가상 자료: 이름·금액·주소는 지어낸 것, 쪽마다 '시연용 가상 자료' 표시)
글꼴: 나눔고딕(OFL, google/fonts) — FONT 환경 변수 폴더 또는 /tmp/fonts
사용: python3 demo/mksample.py   (fpdf2·Pillow·pikepdf 필요, pdfly 설치 때 함께 설치됨 — pikepdf만 따로)"""
import os, random
from fpdf import FPDF
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "sample"); os.makedirs(OUT, exist_ok=True)
FD = os.environ.get("FONT", "/tmp/fonts"); FR, FB = os.path.join(FD, "NanumGothic-Regular.ttf"), os.path.join(FD, "NanumGothic-Bold.ttf")
random.seed(7)

class Doc(FPDF):
    def __init__(s):
        super().__init__("P", "mm", "A4"); s.add_font("N", "", FR); s.add_font("N", "B", FB); s.set_auto_page_break(False)
    def footer(s):
        s.set_y(-14); s.set_font("N", "", 8); s.set_text_color(150); s.cell(0, 6, f"시연용 가상 자료 · {s.page_no()}쪽", align="C"); s.set_text_color(0)

def head(p, title, sub, col=(30, 90, 160)):
    p.set_fill_color(*col); p.rect(0, 0, 210, 34, "F"); p.set_text_color(255); p.set_font("N", "B", 22); p.set_xy(16, 9); p.cell(0, 10, title)
    p.set_font("N", "", 10); p.set_xy(16, 21); p.cell(0, 6, sub); p.set_text_color(0); p.set_y(46)

def table(p, rows, widths, x=16, h=9, bold_last=False):
    for i, r in enumerate(rows):
        p.set_x(x)
        for j, (c, w) in enumerate(zip(r, widths)):
            p.set_font("N", "B" if i == 0 or (bold_last and i == len(rows) - 1) else "", 11)
            p.set_fill_color(235, 240, 248) if i == 0 else p.set_fill_color(255)
            p.cell(w, h, str(c), border=1, fill=True, align="C" if i == 0 or j else "L")
        p.ln(h)

def receipt(fn, title, sub, rows, col, note, pages=1):
    p = Doc()
    for k in range(pages):
        p.add_page(); head(p, title + (f" ({k + 1}/{pages})" if pages > 1 else ""), sub, col)
        p.set_font("N", "", 11); p.multi_cell(178, 7, note); p.ln(4)
        table(p, rows[k] if pages > 1 else rows, [70, 50, 58], bold_last=True)
        p.ln(8); p.set_font("N", "", 10); p.multi_cell(178, 6, "위 금액을 정히 영수합니다.\n발행일 2026년 12월 15일 · 발행처 가상상점 (가상 사업자번호 000-00-00000)")
    p.output(os.path.join(OUT, fn))

# 상황 ① 연말정산 증빙 4개 (가상)
receipt("01_의료비_영수증.pdf", "의료비 납입 영수증", "가상 한빛의원 · 납입자 김하늘(가상)", [["진료일", "항목", "금액"], ["2026-03-04", "진료비", "18,400원"], ["2026-07-21", "검사비", "42,000원"], ["2026-11-02", "진료비", "15,900원"], ["합계", "", "76,300원"]], (24, 140, 90), "연말정산 의료비 공제용 영수증입니다. 이 문서는 시연을 위해 만든 가상 자료입니다.")
receipt("02_교육비_납입증명서.pdf", "교육비 납입 증명서", "가상 새싹어린이집 · 원아 김다온(가상)", [[[ "월", "항목", "금액"], ["1월", "보육료", "120,000원"], ["2월", "보육료", "120,000원"], ["3월", "특별활동비", "35,000원"], ["1~3월 합계", "", "275,000원"]], [["월", "항목", "금액"], ["4월", "보육료", "120,000원"], ["5월", "보육료", "120,000원"], ["6월", "특별활동비", "35,000원"], ["4~6월 합계", "", "275,000원"]]], (120, 70, 170), "교육비 공제용 납입 증명서입니다. 이 문서는 시연을 위해 만든 가상 자료입니다.", pages=2)
receipt("03_기부금_영수증.pdf", "기부금 영수증", "가상 나눔재단 · 기부자 김하늘(가상)", [["기부일", "구분", "금액"], ["2026-05-05", "정기 기부", "30,000원"], ["2026-12-01", "연말 기부", "50,000원"], ["", "", ""], ["합계", "", "80,000원"]], (200, 110, 30), "기부금 공제용 영수증입니다. 이 문서는 시연을 위해 만든 가상 자료입니다.")
receipt("04_안경구입_영수증.pdf", "안경 구입 영수증", "가상 밝은안경원 · 구입자 김하늘(가상)", [["구입일", "품목", "금액"], ["2026-09-14", "안경테", "80,000원"], ["2026-09-14", "안경알", "70,000원"], ["", "", ""], ["합계", "", "150,000원"]], (200, 60, 80), "시력 교정용 안경 구입 영수증입니다. 이 문서는 시연을 위해 만든 가상 자료입니다.")

# 상황 ② 가상 아파트 관리비 안내문 8쪽 — 2·7·8쪽은 광고·빈 쪽 (뺄 쪽)
p = Doc()
pages = [("12월 관리비 안내", "가상 햇살아파트 관리사무소", [["항목", "11월", "12월"], ["일반관리비", "52,300원", "52,300원"], ["난방비", "61,200원", "98,700원"], ["전기료", "48,900원", "51,400원"], ["합계", "162,400원", "202,400원"]]),
         ("광고", "제휴 업체 광고", None),
         ("난방비 안내", "12월 난방비가 늘어난 까닭", [["구분", "사용량", "금액"], ["11월", "128", "61,200원"], ["12월", "207", "98,700원"], ["", "", ""], ["차이", "+79", "+37,500원"]]),
         ("주차 안내", "방문 차량 등록 방법", [["구분", "시간", "요금"], ["방문 등록", "1일", "무료"], ["추가 등록", "1일", "3,000원"], ["", "", ""], ["문의", "관리사무소", "(가상)"]]),
         ("공사 안내", "엘리베이터 점검 일정", [["동", "날짜", "시간"], ["101동", "12/22", "10~12시"], ["102동", "12/23", "10~12시"], ["103동", "12/24", "10~12시"], ["비고", "계단 이용", ""]]),
         ("분리수거 안내", "요일별 배출 품목", [["요일", "품목", "장소"], ["월", "플라스틱", "지하 1층"], ["수", "종이·캔", "지하 1층"], ["금", "비닐·유리", "지하 1층"], ["비고", "음식물 매일", ""]]),
         ("광고", "제휴 업체 광고", None),
         ("", "", "blank")]
for title, sub, rows in pages:
    p.add_page()
    if rows is None:
        p.set_fill_color(255, 220, 60); p.rect(0, 0, 210, 297, "F"); p.set_font("N", "B", 54); p.set_xy(0, 100); p.cell(210, 30, "광고", align="C")
        p.set_font("N", "B", 24); p.set_xy(0, 140); p.cell(210, 14, "가상 이사·청소 업체 할인!", align="C"); p.set_font("N", "", 12); p.set_xy(0, 165); p.cell(210, 8, "(시연용 가상 광고 쪽)", align="C")
    elif rows == "blank":
        p.set_font("N", "", 12); p.set_text_color(170); p.set_xy(0, 140); p.cell(210, 8, "(이 쪽은 비워 두었습니다)", align="C"); p.set_text_color(0)
    else:
        head(p, title, sub, (30, 110, 150)); p.set_font("N", "", 11); p.multi_cell(178, 7, f"{title} 쪽입니다. 이 안내문은 시연을 위해 만든 가상 자료입니다."); p.ln(4); table(p, rows, [70, 54, 54], bold_last=True)
p.output(os.path.join(OUT, "아파트 관리비 안내문 12월.pdf"))

# 상황 ③ 휴대폰으로 찍은 영수증 사진 3장 (가상, JPG 4032×3024 축소 → 3000×4000 세로)
fb = ImageFont.truetype(FB, 120); fr = ImageFont.truetype(FR, 90)
for i, (shop, items) in enumerate([("가상 동네약국", [("감기약", "8,500"), ("파스", "6,000")]), ("가상 문구점", [("공책 5권", "7,500"), ("볼펜", "3,000")]), ("가상 빵집", [("식빵", "4,800"), ("우유", "2,900")])], 1):
    W, H = 3000, 4000
    im = Image.new("RGB", (W, H), (120 + i * 10, 110, 100)); d = ImageDraw.Draw(im)
    paper = Image.new("RGB", (1900, 3000), (250, 248, 240)); pd = ImageDraw.Draw(paper)
    pd.text((950, 220), shop, font=fb, fill=(20, 20, 20), anchor="mm"); pd.text((950, 400), "영 수 증", font=fr, fill=(40, 40, 40), anchor="mm")
    y = 700
    for name, price in items:
        pd.text((160, y), name, font=fr, fill=(30, 30, 30)); pd.text((1740, y), price + "원", font=fr, fill=(30, 30, 30), anchor="ra"); y += 220
    tot = sum(int(pr.replace(",", "")) for _, pr in items)
    pd.line((160, y + 40, 1740, y + 40), fill=(30, 30, 30), width=8); pd.text((160, y + 120), "합계", font=fb, fill=(10, 10, 10)); pd.text((1740, y + 120), f"{tot:,}원", font=fb, fill=(10, 10, 10), anchor="ra")
    pd.text((950, 2750), "시연용 가상 영수증", font=fr, fill=(150, 150, 150), anchor="mm")
    for _ in range(4000):
        x, yy = random.randrange(1900), random.randrange(3000); pd.point((x, yy), fill=(200, 196, 188))
    paper = paper.rotate(random.choice([-3, 2, -2]), expand=True, fillcolor=(120 + i * 10, 110, 100))
    im.paste(paper, ((W - paper.width) // 2, (H - paper.height) // 2)); im = im.filter(ImageFilter.GaussianBlur(1.2))
    im.save(os.path.join(OUT, f"영수증 사진 {i}.jpg"), quality=88)

# 안 되는 경우: 비밀번호가 걸린 가상 카드 명세서 (비밀번호 960101 — 가상)
receipt("_카드명세서_원본.pdf", "카드 이용 명세서", "가상 하늘카드 · 12월 청구분", [["이용일", "가맹점", "금액"], ["12-02", "가상 마트", "54,200원"], ["12-09", "가상 주유소", "70,000원"], ["12-11", "가상 서점", "18,000원"], ["합계", "", "142,200원"]], (60, 60, 60), "이메일로 받은 카드 명세서처럼 비밀번호가 걸린 가상 PDF입니다. 비밀번호는 시연용 960101입니다.")
import pikepdf
with pikepdf.open(os.path.join(OUT, "_카드명세서_원본.pdf")) as pdf:
    pdf.save(os.path.join(OUT, "카드명세서_12월(비밀번호).pdf"), encryption=pikepdf.Encryption(owner="owner-960101", user="960101", R=6))
os.remove(os.path.join(OUT, "_카드명세서_원본.pdf"))
for f in sorted(os.listdir(OUT)): print(f, os.path.getsize(os.path.join(OUT, f)))
