# 시연용 가상 자료 만들기 → sample/ (커밋하지 않음). 정답 글은 sample/truth.json
import json, os, random, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "sample"); os.makedirs(OUT, exist_ok=True)
SANS = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
BOLD = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
def F(sz, b=False): return ImageFont.truetype(BOLD if b else SANS, sz, index=1)  # index 1 = KR
truth = {}

# 1) 가상 단톡방 공지 캡처 (휴대폰 화면 비율)
W, H = 720, 1280
im = Image.new("RGB", (W, H), "#B9CCDB"); d = ImageDraw.Draw(im)
d.rectangle([0, 0, W, 90], fill="#A3B8C9"); d.text((24, 26), "초등 동창 모임 (가상)", font=F(30, True), fill="#222")
lines = ["[공지] 연말 동창회 안내", "일시: 12월 27일(토) 오후 6시 30분", "장소: 가상동 한빛식당 2층",
         "회비: 30,000원 (당일 현장 납부 가능)", "계좌: 가상은행 123-456-789012", "예금주: 김가상 (총무)",
         "참석 여부는 12월 20일까지", "댓글로 알려 주세요"]
y = 150
d.rounded_rectangle([40, y - 20, W - 40, y + 46 * len(lines) + 20], 18, fill="#FFFFFF")
for t in lines:
    d.text((70, y), t, font=F(28, t.startswith("[공지]")), fill="#111"); y += 46
d.rounded_rectangle([300, y + 60, W - 40, y + 140], 18, fill="#FFF3A6"); d.text((330, y + 80), "다들 꼭 와 주세요!", font=F(28), fill="#111")
im.save(os.path.join(OUT, "가상_단톡방공지.png")); truth["가상_단톡방공지.png"] = ["초등 동창 모임 (가상)"] + lines + ["다들 꼭 와 주세요!"]

# 2) 가상 관리비 안내문을 휴대폰으로 찍은 사진 (기울어짐·그림자·JPG)
W, H = 1240, 1754
im = Image.new("RGB", (W, H), "#FFFFFF"); d = ImageDraw.Draw(im)
d.text((W // 2, 120), "2026년 11월분 관리비 안내", font=F(56, True), fill="#111", anchor="mm")
d.text((W // 2, 200), "가상아파트 관리사무소", font=F(34), fill="#333", anchor="mm")
rows = [("일반관리비", "48,200원"), ("청소비", "12,500원"), ("경비비", "31,000원"), ("승강기유지비", "6,800원"),
        ("난방비", "87,400원"), ("전기료(세대)", "52,300원"), ("수도료(세대)", "18,900원"), ("합계", "257,100원")]
y = 300
for k, v in rows:
    d.rectangle([140, y, W - 140, y + 90], outline="#444", width=2)
    d.line([620, y, 620, y + 90], fill="#444", width=2)
    d.text((170, y + 22), k, font=F(36, k == "합계"), fill="#111"); d.text((W - 170, y + 22), v, font=F(36, k == "합계"), fill="#111", anchor="ra")
    y += 90
notes = ["납부 기한: 12월 25일까지", "기한 후에는 연체료가 붙습니다", "문의: 관리사무소 000-0000-0000"]
y += 60
for t in notes: d.text((160, y), t, font=F(34), fill="#222"); y += 64
truth["가상_관리비안내문.jpg"] = ["2026년 11월분 관리비 안내", "가상아파트 관리사무소"] + [a + " " + b for a, b in rows] + notes
# 찍은 사진처럼: 바닥 위에 살짝 돌려 놓고 그림자 + 흐림 + JPG 압축
bg = Image.new("RGB", (1500, 2000), "#8A7A66")
doc = im.rotate(2.2, expand=True, fillcolor="#8A7A66", resample=Image.BICUBIC)
bg.paste(doc, (110, 90))
shade = Image.new("L", bg.size, 0); sd = ImageDraw.Draw(shade)
for i in range(bg.size[0]): sd.line([i, 0, i, bg.size[1]], fill=int(70 * (i / bg.size[0]) ** 1.5))
bg = Image.composite(Image.new("RGB", bg.size, "#000"), bg, shade).filter(ImageFilter.GaussianBlur(1.1))
bg.resize((1125, 1500)).save(os.path.join(OUT, "가상_관리비안내문.jpg"), quality=72)

# 3) 가상 강의 자료 캡처 10장
os.makedirs(os.path.join(OUT, "강의캡처"), exist_ok=True)
topics = [("1강 엑셀 시작하기", ["엑셀 화면 구성 알아보기", "셀과 행, 열의 차이", "파일 저장과 불러오기"]),
          ("2강 숫자 입력과 서식", ["숫자와 날짜 입력하기", "천 단위 쉼표 넣기", "소수점 자릿수 맞추기"]),
          ("3강 자동 채우기", ["채우기 핸들 끌어 놓기", "요일과 월 이어 쓰기", "같은 값 한 번에 넣기"]),
          ("4강 합계와 평균", ["SUM 함수로 합계 구하기", "AVERAGE 함수로 평균 구하기", "자동 합계 단추 쓰기"]),
          ("5강 정렬과 필터", ["오름차순과 내림차순", "원하는 값만 골라 보기", "필터 해제하기"]),
          ("6강 표 꾸미기", ["테두리 넣기", "셀 색 채우기", "표 서식 한 번에 바꾸기"]),
          ("7강 조건부 서식", ["기준보다 큰 값에 색칠", "데이터 막대 넣기", "규칙 지우기"]),
          ("8강 차트 만들기", ["막대 차트 넣기", "차트 제목 바꾸기", "범례 위치 옮기기"]),
          ("9강 인쇄 설정", ["인쇄 영역 정하기", "한 쪽에 맞춰 인쇄", "머리글과 바닥글"]),
          ("10강 복습과 과제", ["가계부 표 만들기", "월별 합계 구하기", "과제는 다음 주까지 제출"])]
for i, (t, bl) in enumerate(topics, 1):
    im = Image.new("RGB", (1280, 720), "#F7F7F2"); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1280, 130], fill="#2F5D50"); d.text((60, 36), t, font=F(52, True), fill="#FFFFFF")
    y = 200
    for b in bl: d.ellipse([70, y + 20, 86, y + 36], fill="#2F5D50"); d.text((110, y), b, font=F(40), fill="#222"); y += 110
    d.text((1220, 680), f"{i} / 10", font=F(24), fill="#777", anchor="rm")
    name = f"강의_{i:02d}.png"; im.save(os.path.join(OUT, "강의캡처", name)); truth["강의캡처/" + name] = [t] + bl + [f"{i} / 10"]

# 4) 안 되는 경우: 아주 작은 글씨(축소 캡처) · 옆으로 누운 사진
txt = ["택배 도착 예정: 12월 11일(목)", "보관 장소: 가상동 무인택배함 3번", "인증번호: 4827"]
im = Image.new("RGB", (900, 300), "#FFFFFF"); d = ImageDraw.Draw(im)
for k, t in enumerate(txt): d.text((40, 40 + k * 80), t, font=F(44), fill="#111")
im.resize((180, 60), Image.LANCZOS).save(os.path.join(OUT, "가상_작은글씨.png")); truth["가상_작은글씨.png"] = txt
im.rotate(90, expand=True).save(os.path.join(OUT, "가상_누운사진.png")); truth["가상_누운사진.png"] = txt
im.save(os.path.join(OUT, "가상_택배문자.png")); truth["가상_택배문자.png"] = txt
json.dump(truth, open(os.path.join(OUT, "truth.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(truth))
