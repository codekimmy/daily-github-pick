"""pdf2docx 시연 (2026-12-03, 클라우드 리눅스 · CPU 4개 · 그래픽카드 없음).
재료: sample/ 의 가상 PDF 3개 (mksample.py)
결과: out/*.docx · out/*.png (커밋하지 않음), results.json
워드 화면 대신 LibreOffice로 docx를 PDF로 다시 찍어 모양을 비교함 (Word에서 열어 본 것은 아님)
사용: python bench.py"""
import json, os, re, subprocess, sys, time, difflib, shutil
import fitz, docx

HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, "sample")
OUT = os.path.join(HERE, "out"); os.makedirs(OUT, exist_ok=True)
BIN = os.path.join(os.path.dirname(sys.executable), "pdf2docx")
R = {}

def run(args):
    t = time.perf_counter(); p = subprocess.run([BIN, *args], capture_output=True, text=True)
    return round(time.perf_counter() - t, 2), p.returncode, (p.stdout + p.stderr)

def pdf_text(path, pages=None):
    d = fitz.open(path); return "".join(d[i].get_text() for i in (pages if pages is not None else range(len(d))))

def docx_text(path):
    d = docx.Document(path); parts = [p.text for p in d.paragraphs]
    def cells(tbls):
        for t in tbls:
            for row in t.rows:
                for c in row.cells:
                    parts.append(c.text); cells(c.tables)
    cells(d.tables); return "\n".join(parts)

def norm(s): return re.sub(r"\s+", "", s)
def ratio(a, b):
    a, b = norm(a), norm(b)
    # 글자 몇 개가 순서대로 살아남았는지 (PDF 글자 수 기준)
    m = difflib.SequenceMatcher(None, a, b, autojunk=False)
    return round(sum(x.size for x in m.get_matching_blocks()) / max(1, len(a)) * 100, 1), len(a), len(b)

def stats(path):
    d = docx.Document(path)
    imgs = sum(1 for r in d.part.rels.values() if "image" in r.reltype)
    return {"paragraphs_nonempty": sum(1 for p in d.paragraphs if p.text.strip()),
            "tables": len(d.tables), "images": imgs,
            "table_shapes": [[len(t.rows), len(t.columns)] for t in d.tables], "kb": round(os.path.getsize(path) / 1024, 1)}

def lo_png(docx_path, stem, dpi=80):
    """LibreOffice로 docx → PDF → 쪽마다 PNG"""
    tmp = os.path.join(OUT, "lo"); os.makedirs(tmp, exist_ok=True)
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, docx_path], capture_output=True)
    pdf = os.path.join(tmp, os.path.splitext(os.path.basename(docx_path))[0] + ".pdf"); d = fitz.open(pdf)
    for i, p in enumerate(d): p.get_pixmap(dpi=dpi).save(os.path.join(OUT, f"{stem}_docx_{i}.png"))
    return len(d)

def pdf_png(pdf_path, stem, dpi=80):
    d = fitz.open(pdf_path)
    for i, p in enumerate(d): p.get_pixmap(dpi=dpi).save(os.path.join(OUT, f"{stem}_pdf_{i}.png"))

R["version"] = subprocess.run([sys.executable, "-m", "pip", "show", "pdf2docx"], capture_output=True, text=True).stdout.split("Version: ")[1].split()[0]
R["pymupdf"] = fitz.VersionBind

# 1) 관리비 안내문 (1쪽, 표 1개)
src = os.path.join(S, "관리비안내문.pdf"); dst = os.path.join(OUT, "관리비안내문.docx")
R["notice_first_s"], rc, log = run(["convert", src, dst])          # 첫 실행 (프로그램 불러오는 시간 포함)
R["notice_s"], rc, log = run(["convert", src, dst])
R["notice"] = stats(dst); R["notice"]["text_pct"], R["notice"]["pdf_chars"], R["notice"]["docx_chars"] = ratio(pdf_text(src), docx_text(dst))
t = docx.Document(dst).tables[0]
R["notice"]["table_rows"] = [[c.text.strip() for c in r.cells] for r in t.rows]
pdf_png(src, "notice"); R["notice"]["docx_pages"] = lo_png(dst, "notice")

# 2) 워드에서 고치기 흉내: 난방비 12월 58,700원 → 52,700원, 합계·증감도 고침 (python-docx로 표 칸 글자만 바꿈)
d = docx.Document(dst); t = d.tables[0]; changed = 0
def set_cell(cell, old, new):
    global changed
    for p in cell.paragraphs:
        for r in p.runs:
            if old in r.text: r.text = r.text.replace(old, new); changed += 1; return
for r in t.rows:
    c = [x.text.strip() for x in r.cells]
    if c[0] == "난방비": set_cell(r.cells[2], "58,700", "52,700"); set_cell(r.cells[3], "+27,500", "+21,500")
    if c[0] == "합계": set_cell(r.cells[2], "216,000", "210,000"); set_cell(r.cells[3], "+36,300", "+30,300")
edited = os.path.join(OUT, "관리비안내문_고침.docx"); d.save(edited); R["edit_cells_changed"] = changed
lo_png(edited, "notice_edit")

# 2-1) 글꼴 조각본 (같은 안내문, 글자마다 조각 글꼴): 띄어쓰기가 남는지
src = os.path.join(S, "글꼴조각본.pdf"); dst = os.path.join(OUT, "글꼴조각본.docx")
R["font_split_s"], rc, log = run(["convert", src, dst])
R["font_split"] = stats(dst); dt = docx_text(dst); pt = pdf_text(src)
R["font_split"]["pdf_spaces"] = pt.count(" "); R["font_split"]["docx_spaces"] = dt.count(" ")
R["font_split"]["title"] = next(p.text for p in docx.Document(dst).paragraphs if p.text.strip()).split("\n")[0]
pdf_png(src, "font_split"); lo_png(dst, "font_split")
R["notice"]["pdf_spaces"] = pdf_text(os.path.join(S, "관리비안내문.pdf")).count(" "); R["notice"]["docx_spaces"] = docx_text(os.path.join(OUT, "관리비안내문.docx")).count(" ")
R["notice"]["title"] = next(p.text for p in docx.Document(os.path.join(OUT, "관리비안내문.docx")).paragraphs if p.text.strip()).split("\n")[0]

# 3) 독서 모임 회의록 (2쪽, 두 단 칸·그림·표)
src = os.path.join(S, "독서모임회의록.pdf"); dst = os.path.join(OUT, "독서모임회의록.docx")
R["minutes_s"], rc, log = run(["convert", src, dst])
R["minutes"] = stats(dst); R["minutes"]["text_pct"], R["minutes"]["pdf_chars"], R["minutes"]["docx_chars"] = ratio(pdf_text(src), docx_text(dst))
pdf_png(src, "minutes"); R["minutes"]["docx_pages"] = lo_png(dst, "minutes")
R["minutes"]["log_tail"] = log.strip().splitlines()[-3:]

# 4) 쪽 고르기: 2쪽(회비 정산)만 → --pages=1 (첫 쪽이 0)
dst = os.path.join(OUT, "회의록_2쪽만.docx")
R["pages_s"], rc, log = run(["convert", src, dst, "--pages=1"])
R["pages_only"] = stats(dst); R["pages_only"]["first_line"] = next(p.text for p in docx.Document(dst).paragraphs if p.text.strip())

# 4-1) 사람 기준 쪽 번호(1부터): --zero_based_index=False --pages=2
dst = os.path.join(OUT, "회의록_2쪽만_1부터.docx")
_, rc, log = run(["convert", src, dst, "--pages=2", "--zero_based_index=False"])
R["pages_one_based_first_line"] = next(p.text for p in docx.Document(dst).paragraphs if p.text.strip())
# 4-2) 결과 이름을 안 적으면: PDF 옆에 같은 이름.docx
tmpd = os.path.join(OUT, "기본이름"); os.makedirs(tmpd, exist_ok=True); shutil.copy(src, tmpd)
run(["convert", os.path.join(tmpd, "독서모임회의록.pdf")]); R["default_name"] = sorted(os.listdir(tmpd))

# 5) 스캔본 (글자 정보 없는 그림 PDF)
src = os.path.join(S, "스캔본.pdf"); dst = os.path.join(OUT, "스캔본.docx")
R["scan_s"], rc, log = run(["convert", src, dst])
R["scan"] = stats(dst); R["scan"]["pdf_chars"] = len(norm(pdf_text(src))); R["scan"]["docx_chars"] = len(norm(docx_text(dst)))

# 6) 암호 걸린 PDF: 암호 1234
src = os.path.join(S, "관리비안내문.pdf"); enc = os.path.join(OUT, "암호안내문.pdf")
fitz.open(src).save(enc, encryption=fitz.PDF_ENCRYPT_AES_256, user_pw="1234", owner_pw="1234")
R["pw_none_s"], R["pw_none_rc"], log = run(["convert", enc, os.path.join(OUT, "암호_없이.docx")])
R["pw_none_msg"] = [l for l in log.splitlines() if l.startswith("[ERROR]")]
R["pw_none_docx_exists"] = os.path.exists(os.path.join(OUT, "암호_없이.docx"))
R["pw_s"], R["pw_rc"], log = run(["convert", enc, os.path.join(OUT, "암호_넣고.docx"), "--password=1234"])
R["pw_docx_exists"] = os.path.exists(os.path.join(OUT, "암호_넣고.docx"))
_, _, log = run(["convert", enc, os.path.join(OUT, "암호_틀림.docx"), "--password=9999"])
R["pw_wrong_msg"] = [l for l in log.splitlines() if l.startswith("[ERROR]")]
_, _, log = run(["convert", os.path.join(S, "없는파일.pdf"), os.path.join(OUT, "x.docx")])
R["missing_msg"] = log.strip().splitlines()[-1]

# 7) 긴 문서: 회의록을 10번 이어 붙인 20쪽
big = fitz.open()
for _ in range(10): big.insert_pdf(fitz.open(os.path.join(S, "독서모임회의록.pdf")))
bp = os.path.join(OUT, "회의록20쪽.pdf"); big.save(bp)
R["big_pages"] = len(big); R["big_s"], rc, log = run(["convert", bp, os.path.join(OUT, "회의록20쪽.docx")])
R["big_tables"] = stats(os.path.join(OUT, "회의록20쪽.docx"))["tables"]

# 8) 설치 (새 가상 환경, 캐시 없이 — 2026-12-03 측정, 손으로 적음): 6.0초 · 함께 설치되는 프로그램 19개 · 약 467MB
R["install"] = {"seconds": 6.0, "size_mb": 467, "extra_packages": 19}
json.dump(R, open(os.path.join(HERE, "results.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))
