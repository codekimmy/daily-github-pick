"""영상·썸네일용 그림과 숫자 → render/img/*.jpg, render/data.js (2026-12-03)
bench.py 를 먼저 돌려 out/*.docx 가 있어야 함. docx 모양은 LibreOffice로 PDF로 다시 찍은 것(워드 화면 아님)
사용: python mkdata.py"""
import json, os, subprocess
import fitz
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "out"); IMG = os.path.join(HERE, "render", "img")
os.makedirs(IMG, exist_ok=True); DPI = 110

def pdf_pages(pdf):
    return [Image.frombytes("RGB", (p.get_pixmap(dpi=DPI).width, p.get_pixmap(dpi=DPI).height), p.get_pixmap(dpi=DPI).samples) for p in fitz.open(pdf)]

def docx_pages(docx_path):
    tmp = os.path.join(OUT, "lo"); os.makedirs(tmp, exist_ok=True)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, docx_path], capture_output=True)
    return pdf_pages(os.path.join(tmp, os.path.splitext(os.path.basename(docx_path))[0] + ".pdf"))

def save(im, name, box=None):
    if box: W, H = im.size; im = im.crop((int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)))
    im.save(os.path.join(IMG, name + ".jpg"), quality=90); return im.size

S = os.path.join(HERE, "sample"); sizes = {}
n_pdf = pdf_pages(os.path.join(S, "관리비안내문.pdf"))[0]; n_doc = docx_pages(os.path.join(OUT, "관리비안내문.docx"))[0]
n_edit = docx_pages(os.path.join(OUT, "관리비안내문_고침.docx"))[0]
TOP = (0, 0, 1, .62)                     # 쪽 위 62% (제목·문단·표·알림)
sizes["notice_pdf"] = save(n_pdf, "notice_pdf", TOP); sizes["notice_docx"] = save(n_doc, "notice_docx", TOP); sizes["notice_edit"] = save(n_edit, "notice_edit", TOP)
save(n_pdf, "notice_pdf_full"); save(n_doc, "notice_docx_full")
TP, TD = (.04, .272, .96, .585), (.04, .292, .96, .605)   # 표 부분 (워드 쪽은 줄 간격이 조금 넓어 아래로 밀림)
sizes["table_pdf"] = save(n_pdf, "table_pdf", TP); sizes["table_docx"] = save(n_doc, "table_docx", TD); sizes["table_edit"] = save(n_edit, "table_edit", TD)
f_pdf = pdf_pages(os.path.join(S, "글꼴조각본.pdf"))[0]; f_doc = docx_pages(os.path.join(OUT, "글꼴조각본.docx"))[0]
HEAD = (.05, .04, .95, .2)
sizes["fs_pdf"] = save(f_pdf, "fs_pdf", HEAD); sizes["fs_docx"] = save(f_doc, "fs_docx", HEAD)
m_pdf = pdf_pages(os.path.join(S, "독서모임회의록.pdf")); m_doc = docx_pages(os.path.join(OUT, "독서모임회의록.docx"))
for i, im in enumerate(m_pdf): save(im, f"min_pdf_{i}")
for i, im in enumerate(m_doc): save(im, f"min_docx_{i}")
sizes["min_pdf_pages"], sizes["min_docx_pages"] = len(m_pdf), len(m_doc)
sizes["scan_pdf"] = save(pdf_pages(os.path.join(S, "스캔본.pdf"))[0], "scan_pdf", TOP)
R = json.load(open(os.path.join(HERE, "results.json")))
for k in ("pw_none_msg", "missing_msg", "default_name"): R.pop(k, None)
R["notice"].pop("table_rows", None); R["minutes"].pop("log_tail", None)
with open(os.path.join(HERE, "render", "data.js"), "w", encoding="utf-8") as f:
    f.write("// mkdata.py 가 만듦 — RES = demo/results.json (2026-12-03 시연 측정값), SIZES = img/*.jpg 크기(px)\n")
    f.write("const RES = " + json.dumps(R, ensure_ascii=False) + ";\nconst SIZES = " + json.dumps(sizes) + ";\n")
print(sizes)
