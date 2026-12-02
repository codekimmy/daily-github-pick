# -*- coding: utf-8 -*-
"""PDF를 워드 문서(.docx)로 바꾸는 예제 파일 (pdf2docx 0.5.13 사용, 2026-12-03 daily-github-pick).

사용 (명령 프롬프트):
  py PDF워드로.py 안내문.pdf                      → 같은 폴더에 안내문_워드.docx
  py PDF워드로.py 가.pdf 나.pdf 서류폴더           → 여러 개·폴더 안 PDF 모두
  py PDF워드로.py 회의록.pdf --쪽 2-3               → 2~3쪽만 (사람이 세는 대로 1부터)
  py PDF워드로.py 잠긴문서.pdf --암호 1234          → 암호 걸린 PDF

pdf2docx 명령(pdf2docx convert)과 다른 점:
  - 결과 이름에 _워드를 붙이고, 같은 이름이 있으면 (2)(3)…을 붙여 덮어쓰지 않습니다
  - 쪽 번호를 1부터 셉니다 (pdf2docx 명령은 기본이 0부터)
  - 글자가 없는 스캔본·암호·띄어쓰기 사라짐을 미리 알려 줍니다
원본 PDF는 바꾸지 않습니다. 결과는 꼭 열어서 확인하시기 바랍니다.
"""
import os, sys, time, glob, logging, warnings

warnings.filterwarnings("ignore")
logging.disable(logging.CRITICAL)   # pdf2docx 진행 글(영어)은 숨기고 한국어로 알림

try:
    import fitz  # PyMuPDF (pdf2docx와 함께 설치됨)
    from pdf2docx import Converter
except ImportError:
    print("pdf2docx가 설치되어 있지 않습니다.")
    print("명령 프롬프트에서  py -m pip install pdf2docx  를 먼저 실행하시기 바랍니다.")
    sys.exit(1)


def parse_args(argv):
    files, pw, pages = [], None, None
    i = 0
    while i < len(argv):
        a = argv[i]
        if a in ("--암호", "--password") and i + 1 < len(argv):
            pw = argv[i + 1]; i += 2; continue
        if a in ("--쪽", "--pages") and i + 1 < len(argv):
            pages = argv[i + 1]; i += 2; continue
        if os.path.isdir(a):
            files += sorted(glob.glob(os.path.join(a, "*.pdf")) + glob.glob(os.path.join(a, "*.PDF")))
        else:
            files.append(a)
        i += 1
    return files, pw, pages


def page_list(spec, n):
    """'2-3' 또는 '1,3,5' → 0부터 세는 번호 목록"""
    if not spec:
        return None
    out = []
    for part in spec.replace(" ", "").split(","):
        if "-" in part:
            a, b = part.split("-"); out += list(range(int(a), int(b) + 1))
        else:
            out.append(int(part))
    bad = [p for p in out if p < 1 or p > n]
    if bad:
        raise ValueError(f"이 PDF는 {n}쪽까지 있습니다. 없는 쪽 번호: {bad}")
    return [p - 1 for p in out]


def out_name(pdf):
    base = os.path.splitext(pdf)[0] + "_워드"
    name, k = base + ".docx", 2
    while os.path.exists(name):
        name = f"{base}({k}).docx"; k += 1
    return name


def convert_one(pdf, pw, pages_spec):
    print(f"\n▶ {os.path.basename(pdf)}")
    if not os.path.exists(pdf):
        print("  ✗ 파일을 찾지 못했습니다. 이름에 띄어쓰기가 있으면 큰따옴표로 감싸시기 바랍니다.")
        return False
    doc = fitz.open(pdf)
    if doc.needs_pass:
        if pw is None:
            pw = input("  이 PDF는 암호가 걸려 있습니다. 암호를 입력하시기 바랍니다: ").strip()
        if not doc.authenticate(pw):
            print("  ✗ 암호가 맞지 않습니다.")
            return False
    n = len(doc)
    try:
        pages = page_list(pages_spec, n)
    except ValueError as e:
        print("  ✗", e); return False
    idx = pages if pages is not None else range(n)
    text = "".join(doc[i].get_text() for i in idx)
    doc.close()
    if not text.strip():
        print("  ! 이 PDF에는 글자 정보가 없습니다 (스캔본·사진으로 만든 PDF).")
        print("    워드로 바꿔도 쪽 전체가 그림 한 장으로 들어가 글자를 고칠 수 없습니다.")
        print("    먼저 글자 인식(OCR) 프로그램으로 글자를 입힌 뒤 바꾸시기 바랍니다.")
    out = out_name(pdf)
    t = time.perf_counter()
    cv = Converter(pdf, pw)
    try:
        cv.convert(out, pages=pages)
    except Exception as e:
        print("  ✗ 바꾸지 못했습니다:", e); return False
    finally:
        cv.close()
    sec = time.perf_counter() - t
    # 띄어쓰기 점검: 결과 문서의 띄어쓰기가 PDF보다 크게 적으면 알림
    try:
        import docx
        d = docx.Document(out)
        parts = [p.text for p in d.paragraphs] + [c.text for tb in d.tables for r in tb.rows for c in r.cells]
        sp_pdf, sp_doc = text.count(" "), "\n".join(parts).count(" ")
        if sp_pdf >= 20 and sp_doc < sp_pdf * 0.6:
            print(f"  ! 띄어쓰기가 줄었습니다 (PDF {sp_pdf}곳 → 워드 {sp_doc}곳). 글이 붙어 보이면 원본과 비교해 고치시기 바랍니다.")
        tables = len(d.tables)
    except Exception:
        tables = "?"
    print(f"  ✓ {n if pages is None else len(pages)}쪽 · 표 {tables}개 · {sec:.1f}초 → {out}")
    return True


def main():
    files, pw, pages = parse_args(sys.argv[1:])
    if not files:
        print(__doc__); return 1
    ok = sum(convert_one(f, pw, pages) for f in files)
    print(f"\n완료: {ok}/{len(files)}개. 결과 워드 파일은 PDF와 같은 폴더에 있습니다. 원본 PDF는 그대로입니다.")
    return 0 if ok == len(files) else 2


if __name__ == "__main__":
    sys.exit(main())
