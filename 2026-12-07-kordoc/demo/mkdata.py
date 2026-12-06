"""results.json + 실제 결과 파일(work/) → render/data.js (RES·TXT) + render/img/ (kordoc가 그린 쪽 그림을 잘라 줄인 것)
사용: python3 demo/mkdata.py (bench.py 다음)"""
import json, os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(HERE, "work"); IMG = os.path.join(HERE, "render", "img")
os.makedirs(IMG, exist_ok=True)
R = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))
# kordoc render 결과(1191×1684 A4)에서 글이 있는 위쪽만 잘라 폭 900으로
for src, dst, box in [("page_md/page_001.png", "notice.png", (60, 70, 1131, 800)), ("page_redact/page_001.png", "notice_redact.png", (60, 70, 1131, 800)),
                      ("page_hwp/page_001.png", "approval.png", (90, 210, 1060, 680))]:
    im = Image.open(os.path.join(W, src)).convert("RGB").crop(box)
    im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS); im.save(os.path.join(IMG, dst), optimize=True)
    print(dst, im.size)
TXT = {
  "md_src": open(os.path.join(W, "안내문.md"), encoding="utf-8").read(),
  "md_back": open(os.path.join(W, "되읽기.md"), encoding="utf-8").read(),
  "hwp_md": open(os.path.join(W, "결재표.md"), encoding="utf-8").read(),
  "pdf_md": R["pdf_md"]["text"],
}
keep = {k: v for k, v in R.items() if k not in ("roundtrip", "pdf_md")}
keep["roundtrip"] = {k: v for k, v in R["roundtrip"].items() if k != "text"}
keep["pdf_md"] = {k: v for k, v in R["pdf_md"].items() if k != "text"}
with open(os.path.join(HERE, "render", "data.js"), "w", encoding="utf-8") as f:
    f.write("// mkdata.py 가 만듦 — RES = results.json(2026-12-07 시연 측정값), TXT = kordoc 실제 입출력 글\n")
    f.write("const RES = " + json.dumps(keep, ensure_ascii=False) + ";\nconst TXT = " + json.dumps(TXT, ensure_ascii=False) + ";\n")
