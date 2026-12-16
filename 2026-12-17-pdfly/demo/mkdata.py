"""results.json + 시연 결과 파일(work/) → render/data.js (RES) + render/img/ (PDF 쪽을 그림으로 줄인 것 — 영상·썸네일용)
쪽 그림은 pdfly가 만든 결과 PDF(work/)를 pypdfium2로 그려 폭 360으로 줄임 (사진은 원본 JPG를 줄임)
사용: python3 demo/mkdata.py (bench.py 다음, pypdfium2 필요)"""
import json, os
import pypdfium2 as pdfium
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(HERE, "work"); IMG = os.path.join(HERE, "render", "img")
os.makedirs(IMG, exist_ok=True)
R = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))

def pages(src, prefix, width=360):
    doc = pdfium.PdfDocument(os.path.join(W, src)); out = []
    for i in range(len(doc)):
        im = doc[i].render(scale=width / doc[i].get_width()).to_pil().convert("RGB")
        fn = f"{prefix}{i + 1}.png"; im.save(os.path.join(IMG, fn), optimize=True); out.append("img/" + fn)
    return out

IM = {"merge": pages("연말정산_제출서류.pdf", "m"), "notice": pages("아파트 관리비 안내문 12월.pdf", "a"), "card": pages("카드명세서_12월_풀림.pdf", "c")}
IM["photo"] = []
for i in range(1, 4):
    im = Image.open(os.path.join(W, f"영수증 사진 {i}.jpg")); im.thumbnail((360, 480)); fn = f"p{i}.jpg"; im.save(os.path.join(IMG, fn), quality=85); IM["photo"].append("img/" + fn)
R.pop("env", None); R["install"].pop("dep_names", None)
with open(os.path.join(HERE, "render", "data.js"), "w", encoding="utf-8") as f:
    f.write("// mkdata.py 가 만듦 — RES = results.json(2026-12-17 시연 측정값), IM = 결과 PDF 쪽 그림(img/)\n")
    f.write("const RES = " + json.dumps(R, ensure_ascii=False) + ";\nconst IM = " + json.dumps(IM, ensure_ascii=False) + ";\n")
print(IM)
