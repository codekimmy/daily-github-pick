# -*- coding: utf-8 -*-
"""가상 강의 녹화 때 화면에 띄울 그림(가상 가계부 표)을 만든다: python3 mkslide.py"""
import os
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
FONT = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
W, H = 1920, 1080
img = Image.new("RGB", (W, H), "#F4EFE6")
d = ImageDraw.Draw(img)
f = lambda s: ImageFont.truetype(FONT, s)
d.text((120, 90), "가상 가계부 · 12월 지출 합계 구하기", font=f(64), fill="#141414")
d.text((120, 180), "시연용으로 만든 가상 자료입니다", font=f(32), fill="#6b6b6b")
rows = [("날짜", "항목", "금액"), ("12/01", "식비", "52,000"), ("12/03", "교통", "38,000"),
        ("12/07", "식비", "61,000"), ("12/10", "통신", "55,000"), ("12/15", "생활용품", "94,000"),
        ("12/20", "식비", "73,000"), ("12/24", "선물", "114,000"), ("합계", "", "=SUM(C2:C8)")]
x0, y0, cw, rh = 120, 270, [260, 360, 420], 82
for r, row in enumerate(rows):
    x = x0
    for c, val in enumerate(row):
        fill = "#FFE8A3" if r == 0 else ("#DDEFD9" if r == len(rows) - 1 else "#FFFFFF")
        d.rectangle([x, y0 + r * rh, x + cw[c], y0 + (r + 1) * rh], fill=fill, outline="#141414", width=3)
        d.text((x + 24, y0 + r * rh + 18), val, font=f(40), fill="#141414")
        x += cw[c]
d.text((1250, 330), "① 합계 칸 누르기", font=f(44), fill="#141414")
d.text((1250, 420), "② =SUM( 입력", font=f(44), fill="#141414")
d.text((1250, 510), "③ 금액 칸 끌어서 고르기", font=f(44), fill="#141414")
d.text((1250, 600), "④ ) 닫고 엔터", font=f(44), fill="#141414")
d.text((1250, 720), "→ 487,000원", font=f(56), fill="#C0392B")
d.text((1250, 830), "식비만: SUMIF", font=f(44), fill="#141414")
os.makedirs(os.path.join(HERE, "그림"), exist_ok=True)
img.save(os.path.join(HERE, "그림", "가상강의_가계부.png"))
print("그림/가상강의_가계부.png")
